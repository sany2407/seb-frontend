"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { billsApi, paymentsApi, attachmentsApi, uploadToCloudinary, num, BillDTO, SplitDTO, PaymentDTO, AttachmentDTO } from "@/lib/api";
import { inr, r2, sharePct } from "@/lib/format";
import { periodLabel } from "@/lib/billing";
import { Badge, Btn, Card, Field, inputCls, Loading, ApiErrorCard } from "@/components/ui";
import { Pencil } from "lucide-react";

type BillEditRow = { id: string; homeName: string; units: string; percent: string; amount: string };
type BillEditForm = {
  billNo: string; billDate: string; dueDate: string; amount: string;
  mainPrev: string; mainCurr: string; method: "usage" | "equal" | "percentage";
  periodStart: string; periodEnd: string; unitPrice: string; notes: string; splits: BillEditRow[];
};

export default function BillDetail() {
  const { id } = useParams() as { id: string };
  const [bill, setBill] = useState<BillDTO | null>(null);
  const [splits, setSplits] = useState<SplitDTO[]>([]);
  const [payments, setPayments] = useState<PaymentDTO[]>([]);
  const [attachments, setAttachments] = useState<AttachmentDTO[]>([]);
  const [error, setError] = useState<unknown>(null);
  const [paying, setPaying] = useState(false);
  const [pay, setPay] = useState({ amount: "", method: "UPI", ref: "" });
  const [payErr, setPayErr] = useState("");
  const [uploading, setUploading] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState<BillEditForm | null>(null);
  const [editErr, setEditErr] = useState("");
  const [saving, setSaving] = useState(false);
  const [editingPayment, setEditingPayment] = useState<PaymentDTO | null>(null);
  const [paymentForm, setPaymentForm] = useState({ amount: "", paidAt: "", method: "", ref: "" });
  const [paymentErr, setPaymentErr] = useState("");
  const [paymentSaving, setPaymentSaving] = useState(false);

  async function load() {
    setError(null);
    try {
      const d = await billsApi.get(id);
      setBill(d.bill); setSplits(d.splits); setPayments(d.payments); setAttachments(d.attachments);
    } catch (e) { setError(e); }
  }
  useEffect(() => { load(); }, [id]);

  async function recordPayment() {
    if (!bill) return;
    setPayErr(""); setPaying(true);
    try {
      await paymentsApi.create({ billId: bill.id, amount: Number(pay.amount), method: pay.method, ref: pay.ref || undefined });
      setPay({ amount: "", method: "UPI", ref: "" });
      await load();
    } catch (e) { setPayErr(e instanceof Error ? e.message : "Failed"); }
    finally { setPaying(false); }
  }

  function startEditing() {
    if (!bill) return;
    setEditErr("");
    setEditForm({
      billNo: bill.bill_no,
      billDate: bill.bill_date ?? "",
      dueDate: bill.due_date ?? "",
      amount: String(num(bill.amount)),
      mainPrev: String(num(bill.main_prev)),
      mainCurr: String(num(bill.main_curr)),
      method: (bill.method as BillEditForm["method"]) ?? "usage",
      periodStart: bill.period_start ?? "",
      periodEnd: bill.period_end ?? "",
      unitPrice: String(num(bill.unit_price)),
      notes: bill.notes ?? "",
      splits: splits.map((row) => ({
        id: row.id, homeName: row.home_name, units: String(num(row.units)),
        percent: String(num(row.percent)), amount: String(num(row.amount)),
      })),
    });
    setEditing(true);
  }

  async function saveBillEdits() {
    if (!bill || !editForm) return;
    setEditErr("");
    const amountToSave = Number(editForm.amount);
    const splitRows = editForm.splits.map((row) => ({
      id: row.id, homeName: row.homeName.trim(), units: Number(row.units),
      percent: Number(row.percent), amount: Number(row.amount),
    }));
    if (!editForm.billNo.trim()) { setEditErr("Enter a bill number."); return; }
    if (!Number.isFinite(amountToSave) || amountToSave <= 0) { setEditErr("Enter a valid bill total."); return; }
    if (splitRows.some((row) => !row.homeName || ![row.units, row.percent, row.amount].every(Number.isFinite) || row.units < 0 || row.percent < 0 || row.amount < 0)) {
      setEditErr("Check each split name, unit count, percentage, and amount."); return;
    }
    const splitTotal = splitRows.reduce((sum, row) => sum + row.amount, 0);
    if (Math.abs(splitTotal - amountToSave) > 0.02) {
      setEditErr(`Split amounts must total ${inr(amountToSave)}. Current split total: ${inr(splitTotal)}.`); return;
    }
    setSaving(true);
    try {
      await billsApi.update(bill.id, {
        billNo: editForm.billNo.trim(), billDate: editForm.billDate || null, dueDate: editForm.dueDate || null,
        amount: amountToSave, mainPrev: Number(editForm.mainPrev), mainCurr: Number(editForm.mainCurr),
        method: editForm.method, periodStart: editForm.periodStart || null, periodEnd: editForm.periodEnd || null,
        unitPrice: Number(editForm.unitPrice), notes: editForm.notes,
        splits: splitRows,
      });
      setEditing(false);
      setEditForm(null);
      await load();
    } catch (e) { setEditErr(e instanceof Error ? e.message : "Couldn’t save bill changes."); }
    finally { setSaving(false); }
  }

  function startPaymentEdit(payment: PaymentDTO) {
    setEditingPayment(payment);
    setPaymentErr("");
    setPaymentForm({ amount: String(num(payment.amount)), paidAt: payment.paid_at, method: payment.method ?? "", ref: payment.ref ?? "" });
  }

  async function savePaymentEdit() {
    if (!editingPayment) return;
    const amountToSave = Number(paymentForm.amount);
    if (!Number.isFinite(amountToSave) || amountToSave <= 0) { setPaymentErr("Enter a payment amount greater than zero."); return; }
    setPaymentErr(""); setPaymentSaving(true);
    try {
      await paymentsApi.update(editingPayment.id, {
        amount: amountToSave, paidAt: paymentForm.paidAt,
        method: paymentForm.method || null, ref: paymentForm.ref || null,
      });
      setEditingPayment(null);
      await load();
    } catch (e) { setPaymentErr(e instanceof Error ? e.message : "Couldn’t save payment changes."); }
    finally { setPaymentSaving(false); }
  }

  async function uploadReceipt(files: FileList | null) {
    if (!bill || !files?.length) return;
    setUploading(true);
    try {
      for (const f of Array.from(files)) {
        const url = await uploadToCloudinary(f, "receipts");
        await attachmentsApi.create({
          ownerType: "EB_BILL", ownerId: bill.id, fileName: f.name,
          fileUrl: url, fileType: f.type || "image", fileSize: f.size,
          attachmentType: "PAYMENT_RECEIPT",
        });
      }
      await load();
    } catch (e) { alert(e instanceof Error ? e.message : "Upload failed"); }
    finally { setUploading(false); }
  }

  if (error) return <div className="space-y-4"><ApiErrorCard error={error} onRetry={load} /></div>;
  if (!bill) return <div className="space-y-4"><Loading /></div>;

  const amount = num(bill.amount), paid = num(bill.paid);
  const outstanding = Math.max(0, amount - paid);
  const total = splits.reduce((s, x) => s + num(x.amount), 0);

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground"><Link href="/bills" className="font-semibold">← Bills</Link></p>
      <div className="flex items-start justify-between gap-3"><div><h1 className="text-2xl font-bold">{bill.month}</h1><p className="text-sm text-muted-foreground">{bill.bill_no} · due {bill.due_date ?? "—"}</p>{(bill.period_start || num(bill.unit_price) > 0) && <p className="mt-0.5 text-xs text-muted-foreground">Period {bill.period_start ? periodLabel(bill.period_start, bill.period_end ?? bill.period_start) : bill.month}{num(bill.unit_price) > 0 ? ` · ₹${num(bill.unit_price)}/unit` : ""} · amount entered directly</p>}</div><div className="flex shrink-0 items-center gap-2"><Badge tone={bill.status === "Paid" ? "green" : bill.status === "Partial" ? "blue" : "amber"}>{bill.status}</Badge><Btn variant="outline" className="!px-3 !py-2 text-xs" onClick={editing ? () => { setEditing(false); setEditForm(null); setEditErr(""); } : startEditing}><Pencil size={13}/>{editing ? "Cancel edit" : "Edit bill"}</Btn></div></div>
      {editing && editForm && <Card><div className="flex flex-wrap items-start justify-between gap-2"><div><h2 className="font-bold">Edit bill details</h2><p className="mt-1 text-xs text-muted-foreground">The split amounts must add up to the bill total. Payments already recorded are preserved.</p></div></div>{editErr && <p className="mt-3 rounded-xl bg-destructive/10 px-3 py-2 text-sm font-medium text-destructive">{editErr}</p>}<div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Field label="Bill number"><input className={inputCls} value={editForm.billNo} onChange={(e) => setEditForm({ ...editForm, billNo: e.target.value })}/></Field>
        <Field label="Bill date"><input type="date" className={inputCls} value={editForm.billDate} onChange={(e) => setEditForm({ ...editForm, billDate: e.target.value })}/></Field>
        <Field label="Due date"><input type="date" className={inputCls} value={editForm.dueDate} onChange={(e) => setEditForm({ ...editForm, dueDate: e.target.value })}/></Field>
        <Field label="Bill total (₹)"><input type="number" min="0.01" step="0.01" className={inputCls} value={editForm.amount} onChange={(e) => setEditForm({ ...editForm, amount: e.target.value })}/></Field>
        <Field label="Main meter previous"><input type="number" min="0" step="0.01" className={inputCls} value={editForm.mainPrev} onChange={(e) => setEditForm({ ...editForm, mainPrev: e.target.value })}/></Field>
        <Field label="Main meter current"><input type="number" min="0" step="0.01" className={inputCls} value={editForm.mainCurr} onChange={(e) => setEditForm({ ...editForm, mainCurr: e.target.value })}/></Field>
        <Field label="Split method"><select className={inputCls} value={editForm.method} onChange={(e) => setEditForm({ ...editForm, method: e.target.value as BillEditForm["method"] })}><option value="usage">Usage</option><option value="equal">Equal</option><option value="percentage">Percentage</option></select></Field>
        <Field label="Billing period from"><input type="month" className={inputCls} value={editForm.periodStart} onChange={(e) => setEditForm({ ...editForm, periodStart: e.target.value })}/></Field>
        <Field label="Billing period to"><input type="month" className={inputCls} value={editForm.periodEnd} onChange={(e) => setEditForm({ ...editForm, periodEnd: e.target.value })}/></Field>
        <Field label="Unit price (₹)"><input type="number" min="0" step="0.01" className={inputCls} value={editForm.unitPrice} onChange={(e) => setEditForm({ ...editForm, unitPrice: e.target.value })}/></Field>
        <div className="sm:col-span-2 lg:col-span-3"><Field label="Notes"><input className={inputCls} value={editForm.notes} onChange={(e) => setEditForm({ ...editForm, notes: e.target.value })}/></Field></div>
      </div><div className="mt-5"><h3 className="text-sm font-bold">Bill breakdown</h3><p className="mt-1 text-xs text-muted-foreground">Edit the home labels and split values. Keep the split amounts equal to the bill total.</p><div className="mt-2 space-y-2">{editForm.splits.map((row, index) => <div key={row.id} className="grid gap-2 rounded-xl border border-border p-3 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.7fr_0.7fr_0.8fr]"><Field label="Home / row name"><input className={inputCls} value={row.homeName} onChange={(e) => setEditForm({ ...editForm, splits: editForm.splits.map((r, i) => i === index ? { ...r, homeName: e.target.value } : r) })}/></Field><Field label="Units"><input type="number" min="0" step="0.01" className={inputCls} value={row.units} onChange={(e) => setEditForm({ ...editForm, splits: editForm.splits.map((r, i) => i === index ? { ...r, units: e.target.value } : r) })}/></Field><Field label="Share %"><input type="number" min="0" step="0.01" className={inputCls} value={row.percent} onChange={(e) => setEditForm({ ...editForm, splits: editForm.splits.map((r, i) => i === index ? { ...r, percent: e.target.value } : r) })}/></Field><Field label="Amount (₹)"><input type="number" min="0" step="0.01" className={inputCls} value={row.amount} onChange={(e) => setEditForm({ ...editForm, splits: editForm.splits.map((r, i) => i === index ? { ...r, amount: e.target.value } : r) })}/></Field></div>)}</div></div><div className="mt-4 flex gap-2"><Btn onClick={saveBillEdits} disabled={saving}>{saving ? "Saving…" : "Save bill changes"}</Btn><Btn variant="ghost" onClick={() => { setEditing(false); setEditForm(null); setEditErr(""); }}>Cancel</Btn></div></Card>}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Card><p className="text-xs uppercase text-muted-foreground">EB Bill</p><p className="text-2xl font-bold">{inr(amount)}</p></Card>
        <Card><p className="text-xs uppercase text-muted-foreground">Main meter</p><p className="text-2xl font-bold">{r2(num(bill.main_units))}u</p><p className="text-xs text-muted-foreground">{r2(num(bill.main_prev))}→{r2(num(bill.main_curr))}</p></Card>
        <Card><p className="text-xs uppercase text-muted-foreground">Sub total</p><p className="text-2xl font-bold">{r2(splits.filter((s) => s.home_id !== null).reduce((s, x) => s + num(x.units), 0))}u</p></Card>
        <Card><p className="text-xs uppercase text-muted-foreground">Common</p><p className="text-2xl font-bold text-amber-600">{r2(num(bill.common_units))}u</p><p className="text-xs">{inr(num(bill.common_amount))}</p></Card>
      </div>
      <Card>
        <h2 className="font-bold">Breakdown · {bill.method}</h2>
        <div className="mt-2 divide-y divide-border">
          {splits.map((s) => (
            <div key={s.id} className="flex items-center gap-3 py-2.5"><div className="flex-1"><p className="text-sm font-bold">{s.home_name}</p><p className="text-xs text-muted-foreground">{r2(num(s.units))} units · {sharePct(num(s.amount), amount)}%</p></div><p className="font-bold">{inr(num(s.amount))}</p></div>
          ))}
        </div>
        <div className="mt-2 flex justify-between border-t border-border pt-2 font-bold"><span>Total</span><span>{inr(total)}</span></div>
      </Card>
      <Card>
        <h2 className="font-bold">Payment</h2>
        <div className="mt-2 text-sm"><div className="flex justify-between"><span>Total</span><b>{inr(amount)}</b></div><div className="flex justify-between"><span>Paid</span><b className="text-green-700">{inr(paid)}</b></div><div className="flex justify-between"><span>Outstanding</span><b className="text-amber-700">{inr(outstanding)}</b></div></div>
        {payments.length > 0 && <div className="mt-2 space-y-2">{payments.map((p) => <div key={p.id} className="rounded-xl bg-muted/60 px-3 py-2"><div className="flex items-center justify-between gap-2"><p className="text-xs text-muted-foreground">{p.paid_at} · {inr(num(p.amount))}{p.method ? ` · ${p.method}` : ""}{p.ref ? ` · ${p.ref}` : ""}</p><Btn variant="ghost" className="!px-2 !py-1 text-xs" onClick={() => startPaymentEdit(p)}><Pencil size={12}/> Edit</Btn></div>{editingPayment?.id === p.id && <div className="mt-2 space-y-2 border-t border-border pt-2">{paymentErr && <p className="rounded-lg bg-destructive/10 px-2 py-1.5 text-xs text-destructive">{paymentErr}</p>}<div className="grid gap-2 sm:grid-cols-2"><Field label="Amount (₹)"><input type="number" min="0.01" step="0.01" className={inputCls} value={paymentForm.amount} onChange={(e) => setPaymentForm({ ...paymentForm, amount: e.target.value })}/></Field><Field label="Date"><input type="date" className={inputCls} value={paymentForm.paidAt} onChange={(e) => setPaymentForm({ ...paymentForm, paidAt: e.target.value })}/></Field><Field label="Method"><input className={inputCls} value={paymentForm.method} onChange={(e) => setPaymentForm({ ...paymentForm, method: e.target.value })}/></Field><Field label="Reference"><input className={inputCls} value={paymentForm.ref} onChange={(e) => setPaymentForm({ ...paymentForm, ref: e.target.value })}/></Field></div><div className="flex gap-2"><Btn onClick={savePaymentEdit} disabled={paymentSaving}>{paymentSaving ? "Saving…" : "Save payment"}</Btn><Btn variant="ghost" onClick={() => { setEditingPayment(null); setPaymentErr(""); }}>Cancel</Btn></div></div>}</div>)}</div>}
        {outstanding > 0 && (
          <div className="mt-3 space-y-2">
            {payErr && <p className="rounded-xl bg-destructive/10 px-3 py-2 text-sm font-medium text-destructive">{payErr}</p>}
            <div className="grid grid-cols-2 gap-2">
              <Field label="Amount ₹"><input type="number" className={inputCls} value={pay.amount} onChange={(e) => setPay({ ...pay, amount: e.target.value })} placeholder={String(outstanding)} /></Field>
              <Field label="Method"><select className={inputCls} value={pay.method} onChange={(e) => setPay({ ...pay, method: e.target.value })}><option>UPI</option><option>Cash</option><option>Bank transfer</option><option>Card</option></select></Field>
            </div>
            <Field label="Reference (optional)"><input className={inputCls} value={pay.ref} onChange={(e) => setPay({ ...pay, ref: e.target.value })} placeholder="Txn / ref no." /></Field>
            <Btn className="w-full" onClick={recordPayment} disabled={paying || !pay.amount}>{paying ? "Recording…" : "Record payment"}</Btn>
          </div>
        )}
      </Card>
      <Card>
        <h2 className="font-bold">Attachments</h2>
        {attachments.length === 0 ? <p className="mt-1 text-sm text-muted-foreground">None yet.</p> : (
          <div className="mt-2 flex flex-wrap gap-2">
            {attachments.map((a) => (
              <a key={a.id} href={a.file_url} target="_blank" rel="noreferrer" className="block w-24 truncate rounded-xl bg-muted p-2 text-center text-[11px]">
                {a.attachment_type === "EB_BILL" ? "🧾" : "📷"}<br />{a.file_name}
              </a>
            ))}
          </div>
        )}
        <label className="mt-3 block text-sm font-semibold text-primary">
          {uploading ? "Uploading…" : "+ Upload receipt / bill photo"}
          <input type="file" multiple accept="image/*,.pdf" className="hidden" disabled={uploading} onChange={(e) => uploadReceipt(e.target.files)} />
        </label>
      </Card>
    </div>
  );
}
