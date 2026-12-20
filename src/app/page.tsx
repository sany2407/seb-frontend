import Link from "next/link";
import { Zap, SplitSquareHorizontal, Gauge, ReceiptIndianRupee, ArrowRight, House } from "lucide-react";

const FEATURES = [
  {
    icon: Gauge,
    title: "Sub-meter readings",
    desc: "Record each home's meter reading every billing cycle. Resets and photo proofs supported.",
  },
  {
    icon: SplitSquareHorizontal,
    title: "Accurate bill split",
    desc: "Usage-based, equal, or percentage — with TANGEDCO slab tariff built in. No spreadsheets.",
  },
  {
    icon: ReceiptIndianRupee,
    title: "Per-home amounts",
    desc: "Every home sees exactly what they owe. Common-area units distributed proportionally.",
  },
  {
    icon: House,
    title: "Multi-home support",
    desc: "One main TANGEDCO meter shared across any number of sub-metered homes.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-dvh bg-background font-sans text-foreground">
      {/* nav */}
      <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground">
              <Zap size={18} />
            </div>
            <div>
              <p className="font-display text-sm font-bold leading-tight">Shared EB Bill</p>
              <p className="text-[11px] text-muted-foreground">Meter Management</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-semibold text-muted-foreground hover:text-foreground">Sign in</Link>
            <Link href="/signup" className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
              Get started <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </header>

      {/* hero */}
      <section className="relative overflow-hidden">
        {/* subtle grid background */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "3rem 3rem",
          }}
        />
        <div className="relative mx-auto max-w-3xl px-6 pb-20 pt-20 text-center md:pt-28">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-success" /> TANGEDCO slab tariff built in
          </div>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            One meter. Many homes.{" "}
            <span className="text-primary">Split fairly.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base text-muted-foreground">
            Track sub-meter readings, calculate each home&apos;s share using the actual TANGEDCO slab tariff, and settle bills — without touching a spreadsheet.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/signup" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 sm:w-auto">
              <Zap size={16} /> Start splitting bills
            </Link>
            <Link href="/dashboard" className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground hover:bg-muted sm:w-auto">
              View dashboard <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* features */}
      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="text-center font-display text-2xl font-bold">Everything for a shared meter</h2>
          <p className="mx-auto mt-2 max-w-md text-center text-sm text-muted-foreground">
            Built specifically for the TANGEDCO billing model — slab tariffs, bi-monthly cycles, common areas.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f) => (
              <div key={f.title} className="rounded-2xl border border-border bg-background p-5">
                <div className="mb-3 inline-grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                  <f.icon size={20} />
                </div>
                <h3 className="font-display text-sm font-bold">{f.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* tariff callout */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <div className="rounded-2xl bg-sidebar p-8 text-sidebar-foreground">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest opacity-70">TANGEDCO Domestic LT1a</p>
                <h3 className="mt-1 font-display text-xl font-bold">Slab tariff — baked in</h3>
                <p className="mt-2 max-w-sm text-sm opacity-80">
                  No more manual rate lookups. The calculator uses the correct stepped slab rates automatically.
                </p>
              </div>
              <div className="shrink-0 overflow-hidden rounded-xl border border-sidebar-border bg-sidebar-accent text-xs">
                <table className="w-full min-w-[220px]">
                  <thead>
                    <tr className="border-b border-sidebar-border">
                      <th className="px-4 py-2 text-left font-semibold text-sidebar-accent-foreground">Units</th>
                      <th className="px-4 py-2 text-right font-semibold text-sidebar-accent-foreground">Rate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sidebar-border">
                    {[
                      ["0 – 100", "Free"],
                      ["101 – 200", "₹1.50 / unit"],
                      ["201 – 500", "₹3.00 / unit"],
                      ["501+", "₹5.00 / unit"],
                    ].map(([range, rate]) => (
                      <tr key={range}>
                        <td className="px-4 py-2 opacity-80">{range}</td>
                        <td className="px-4 py-2 text-right font-semibold text-sidebar-primary">{rate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-xl px-6 py-16 text-center">
          <h2 className="font-display text-2xl font-bold">Ready to stop guessing?</h2>
          <p className="mt-2 text-sm text-muted-foreground">Create your account, add your homes, and generate your first split bill in under two minutes.</p>
          <Link href="/signup" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
            <Zap size={16} /> Get started free
          </Link>
        </div>
      </section>

      {/* footer */}
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5 text-xs text-muted-foreground">
          <span>Shared EB Bill · v1.0</span>
          <div className="flex gap-4">
            <Link href="/login" className="hover:text-foreground">Sign in</Link>
            <Link href="/dashboard" className="hover:text-foreground">Dashboard</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
