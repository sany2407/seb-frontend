import { ArrowRight, Check, Gauge, House, ReceiptIndianRupee, Zap } from "lucide-react";
import { Badge, Btn, Card, Field, Stat, inputCls } from "@/components/ui";

const swatches = [
  { name: "Background", className: "bg-background", token: "background" },
  { name: "Foreground", className: "bg-foreground", token: "foreground" },
  { name: "Primary · lime", className: "bg-primary", token: "primary" },
  { name: "Card", className: "bg-card", token: "card" },
  { name: "Muted", className: "bg-muted", token: "muted" },
  { name: "Accent", className: "bg-accent", token: "accent" },
  { name: "Success", className: "bg-success", token: "success" },
  { name: "Warning", className: "bg-warning", token: "warning" },
  { name: "Destructive", className: "bg-destructive", token: "destructive" },
  { name: "Border", className: "bg-border", token: "border" },
];

export default function DesignPage() {
  return (
    <div className="space-y-8 pb-8">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Shared EB Bill</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">Design system</h1>
        <p className="mt-1 max-w-2xl text-sm text-muted-foreground">A live reference for the colors, type, controls, and content patterns used across the application.</p>
      </header>

      <section className="space-y-3">
        <div><h2 className="text-lg font-bold">Color palette</h2><p className="text-xs text-muted-foreground">Shared theme tokens used by app pages and components.</p></div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {swatches.map((swatch) => <Card key={swatch.name} className="p-3"><div className={`h-14 rounded-xl border border-border ${swatch.className}`} /><p className="mt-2 text-xs font-semibold">{swatch.name}</p><p className="text-[10px] text-muted-foreground">--{swatch.token}</p></Card>)}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card className="space-y-4">
          <div><h2 className="text-lg font-bold">Typography</h2><p className="text-xs text-muted-foreground">Newsreader for display and body text.</p></div>
          <div className="space-y-3"><h1 className="text-4xl font-bold">Page heading</h1><h2 className="text-2xl font-bold">Section heading</h2><h3 className="text-lg font-bold">Card heading</h3><p className="text-sm">Body copy keeps account details, readings, and billing information easy to scan.</p><p className="text-xs text-muted-foreground">Helper text and secondary descriptions use muted foreground.</p></div>
        </Card>
        <Card className="space-y-4">
          <div><h2 className="text-lg font-bold">Buttons</h2><p className="text-xs text-muted-foreground">Primary actions, secondary actions, and destructive actions.</p></div>
          <div className="flex flex-wrap gap-2"><Btn><Zap size={15} /> Primary action</Btn><Btn variant="outline">Outline</Btn><Btn variant="ghost">Ghost</Btn><Btn variant="danger">Danger</Btn><Btn disabled>Disabled</Btn></div>
          <div className="rounded-xl bg-muted p-3"><p className="text-xs font-semibold">Common action</p><div className="mt-2 flex items-center justify-between"><span className="text-sm text-muted-foreground">Create a monthly bill</span><Btn><ArrowRight size={15} /> Continue</Btn></div></div>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card className="space-y-4">
          <div><h2 className="text-lg font-bold">Fields</h2><p className="text-xs text-muted-foreground">Input borders, labels, focus rings, and helper copy.</p></div>
          <div className="grid gap-3 sm:grid-cols-2"><Field label="Home name" hint="Shown on bills and readings."><input className={inputCls} defaultValue="North flat" /></Field><Field label="Meter reading"><input className={inputCls} inputMode="decimal" placeholder="e.g. 37496" /></Field></div>
          <Field label="Billing note"><textarea className={`${inputCls} min-h-20 resize-y`} placeholder="Add a note for this cycle" /></Field>
        </Card>
        <Card className="space-y-4">
          <div><h2 className="text-lg font-bold">Status badges</h2><p className="text-xs text-muted-foreground">Use a consistent tone for payment and feature states.</p></div>
          <div className="flex flex-wrap gap-2"><Badge tone="green">Paid</Badge><Badge tone="amber">Due</Badge><Badge tone="red">Overdue</Badge><Badge tone="blue">Partial</Badge><Badge tone="slate">Draft</Badge></div>
          <div className="rounded-xl border border-success/20 bg-success/10 p-3"><p className="flex items-center gap-2 text-sm font-semibold text-success"><Check size={16}/> Reading saved</p><p className="mt-1 text-xs text-muted-foreground">The latest meter reading is ready to use in the current bill.</p></div>
          <div className="rounded-xl border border-destructive/20 bg-destructive/10 p-3"><p className="text-sm font-semibold text-destructive">Couldn’t save changes</p><p className="mt-1 text-xs text-muted-foreground">Review the connection and try again.</p></div>
        </Card>
      </section>

      <section className="space-y-3">
        <div><h2 className="text-lg font-bold">Cards and data</h2><p className="text-xs text-muted-foreground">Examples of the reusable surfaces used in dashboards and lists.</p></div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"><Stat label="Main meter usage" value="1,284 units" sub="Current billing cycle" accent="text-success"/><Stat label="Monthly bill" value="₹4,812" sub="3 homes included"/><Stat label="Homes" value="3 active" sub="All meters up to date"/><Stat label="Payment status" value="2 of 3 paid" sub="One share remaining" accent="text-success"/></div>
        <div className="grid gap-3 md:grid-cols-2"><Card><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/15 text-primary"><House size={18}/></span><div><p className="font-bold">North flat</p><p className="text-xs text-muted-foreground">Sub-meter · EB-2041</p></div><span className="ml-auto"><Badge tone="green">Active</Badge></span></div></Card><Card><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/15 text-primary"><Gauge size={18}/></span><div><p className="font-bold">October reading</p><p className="text-xs text-muted-foreground">Previous 36906.5 · Current 37496</p></div><span className="ml-auto text-right"><p className="font-bold">589.5</p><p className="text-[10px] text-muted-foreground">units</p></span></div></Card></div>
        <Card className="p-0"><div className="flex items-center gap-3 border-b border-border px-4 py-3"><ReceiptIndianRupee size={18} className="text-primary"/><p className="font-bold">Oct–Nov 2026</p><span className="ml-auto text-right"><p className="font-bold">₹3,194</p><Badge tone="green">Paid</Badge></span></div><p className="px-4 py-3 text-xs text-muted-foreground">EB-2026-11 · 577.5 units · 37496 → 38073.5</p></Card>
      </section>
    </div>
  );
}
