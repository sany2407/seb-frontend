/** Pure bill-split logic — UI uses this now, API/server-actions will reuse later. */
export interface SplitInput { homeId: string; homeName: string; units: number; }
export interface SplitRow extends SplitInput { percent: number; amount: number; }

// ─── TANGEDCO domestic slab tariff ────────────────────────────────────────────
// Source: TNERC tariff order (domestic LT1a).
// Slabs (units per billing period):
//   0 – 100  : ₹0/unit  (free / fully subsidised for the first 100)
//   101–200  : ₹1.50/unit  (only the units above 100, up to 200)
//   201–500  : ₹3.00/unit
//   501+     : ₹5.00/unit
// Fixed charges (per 2-month bill):
//   0–100 units  : ₹0
//   101–200      : ₹30
//   201–500      : ₹30
//   501+         : ₹60
// NOTE: If units > 100 the ENTIRE first slab is also charged at the slab rate —
// i.e. there is no "free" band once consumption crosses 100 units.
// Adjust slabs/rates here when TNERC revises the tariff.

interface Slab { upto: number; rate: number; fixed: number; }
const TANGEDCO_SLABS: Slab[] = [
  { upto: 100,  rate: 0.00, fixed: 0  },
  { upto: 200,  rate: 1.50, fixed: 30 },
  { upto: 500,  rate: 3.00, fixed: 30 },
  { upto: Infinity, rate: 5.00, fixed: 60 },
];

/**
 * Calculate TANGEDCO domestic bill for a given number of units.
 * Returns the total amount (energy charge + fixed charge).
 */
export function tangedcoBill(units: number): number {
  if (units <= 0) return 0;
  const slab = TANGEDCO_SLABS.find((s) => units <= s.upto)!;
  if (units <= 100) return 0; // fully subsidised

  // Once over the free slab, charge all units at the applicable slab rate
  // (stepping slab model: each band is charged its own rate).
  let energy = 0;
  let prev = 0;
  for (const s of TANGEDCO_SLABS) {
    if (units <= prev) break;
    const band = Math.min(units, s.upto) - prev;
    energy += band * s.rate;
    prev = s.upto;
  }
  return +(energy + slab.fixed).toFixed(2);
}

/**
 * Effective per-unit rate implied by the slab bill.
 * Useful for showing "₹X avg/unit" in the hint.
 */
export function tangedcoAvgRate(units: number): number {
  if (units <= 0) return 0;
  const bill = tangedcoBill(units);
  return +(bill / units).toFixed(4);
}

/**
 * Human-readable slab breakdown string.
 * e.g. "0–100 free + 101–200 @₹1.50 + fixed ₹30 = ₹330"
 */
export function tangedcoBreakdown(units: number): string {
  if (units <= 0) return "0 units";
  if (units <= 100) return `${units} units — free (≤100 slab)`;
  const lines: string[] = [];
  let prev = 0;
  for (const s of TANGEDCO_SLABS) {
    if (units <= prev) break;
    const band = Math.min(units, s.upto) - prev;
    if (s.rate === 0) lines.push(`0–${s.upto} free`);
    else lines.push(`${prev + 1}–${Math.min(units, s.upto)} @₹${s.rate}`);
    prev = s.upto;
  }
  const slab = TANGEDCO_SLABS.find((s) => units <= s.upto)!;
  if (slab.fixed > 0) lines.push(`fixed ₹${slab.fixed}`);
  return lines.join(" + ") + ` = ₹${tangedcoBill(units).toLocaleString("en-IN")}`;
}
// ──────────────────────────────────────────────────────────────────────────────

export function splitUsageBased(totalBill: number, mainUnits: number, homes: SplitInput[]): { rows: SplitRow[]; commonUnits: number; commonAmount: number } {
  if (mainUnits <= 0) throw new Error("Main consumption must be > 0");
  const sub = homes.reduce((s, h) => s + h.units, 0);
  const commonUnits = mainUnits - sub;
  if (commonUnits < -0.001) throw new Error("Sub-meter total exceeds main meter. Check readings or allow override.");
  const all: SplitInput[] = [...homes, { homeId: "COMMON", homeName: "Common", units: Math.max(0, commonUnits) }];
  const raw = all.map((a) => ({ ...a, exact: (a.units / mainUnits) * totalBill }));
  const rounded: SplitRow[] = raw.map((r) => ({ homeId: r.homeId, homeName: r.homeName, units: r.units, percent: +(r.units / mainUnits * 100).toFixed(2), amount: Math.round(r.exact * 100) / 100 }));
  const diff = Math.round((totalBill - rounded.reduce((s, r) => s + r.amount, 0)) * 100) / 100;
  if (diff !== 0) {
    let idx = 0; let m = -1;
    rounded.forEach((r, i) => { if (r.units > m) { m = r.units; idx = i; } });
    rounded[idx].amount = Math.round((rounded[idx].amount + diff) * 100) / 100;
  }
  const common = rounded.find((r) => r.homeId === "COMMON")!;
  return { rows: rounded, commonUnits: Math.max(0, commonUnits), commonAmount: common.amount };
}

export function splitEqual(totalBill: number, homes: { homeId: string; homeName: string }[]): SplitRow[] {
  const n = homes.length;
  const each = Math.floor((totalBill / n) * 100) / 100;
  const rows = homes.map((h) => ({ ...h, units: 0, percent: +(100 / n).toFixed(2), amount: each }));
  const diff = Math.round((totalBill - each * n) * 100) / 100;
  if (diff !== 0) rows[rows.length - 1].amount = Math.round((rows[rows.length - 1].amount + diff) * 100) / 100;
  // fix percent rounding
  const pDiff = Math.round((100 - rows.reduce((s, r) => s + r.percent, 0)) * 100) / 100;
  if (pDiff !== 0) rows[rows.length - 1].percent = Math.round((rows[rows.length - 1].percent + pDiff) * 100) / 100;
  return rows;
}

export function splitPercentage(totalBill: number, homes: { homeId: string; homeName: string; percent: number }[]): SplitRow[] {
  const tot = homes.reduce((s, h) => s + h.percent, 0);
  if (Math.abs(tot - 100) > 0.01) throw new Error(`Percentages must total 100% (now ${tot}%)`);
  const rows: SplitRow[] = homes.map((h) => ({ homeId: h.homeId, homeName: h.homeName, units: 0, percent: h.percent, amount: Math.round(((h.percent / 100) * totalBill) * 100) / 100 }));
  const diff = Math.round((totalBill - rows.reduce((s, r) => s + r.amount, 0)) * 100) / 100;
  if (diff !== 0) rows[rows.length - 1].amount = Math.round((rows[rows.length - 1].amount + diff) * 100) / 100;
  return rows;
}
