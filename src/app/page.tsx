import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Gauge,
  House,
  ReceiptIndianRupee,
  ShieldCheck,
  SplitSquareHorizontal,
  Zap,
} from "lucide-react";

const features = [
  { icon: Gauge, title: "Readings, kept in sync", text: "Log every sub-meter reading in one place. Keep a clear record for each home and billing cycle." },
  { icon: SplitSquareHorizontal, title: "A split everyone can follow", text: "See how usage, common areas, and tariff slabs come together in each home's share." },
  { icon: ReceiptIndianRupee, title: "Bills without the busywork", text: "Create monthly bills from your readings and keep past statements close at hand." },
  { icon: ShieldCheck, title: "One calm place for the details", text: "Homes, readings, and bills stay together in a straightforward shared workspace." },
];

const bars = [34, 48, 39, 61, 53, 72, 56, 81, 68, 91, 73, 100];

export default function LandingPage() {
  return (
    <main className="min-h-dvh overflow-hidden bg-[#fbfaf6] font-sans text-[#182018]">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Shared EB Bill home">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#8df868] text-[#10120f]"><Zap size={18} fill="currentColor" /></span>
          <span className="text-sm font-bold tracking-tight">Shared EB Bill</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-[#596254] md:flex">
          <a href="#how-it-works" className="transition hover:text-[#182018]">How it works</a>
          <a href="#features" className="transition hover:text-[#182018]">Features</a>
          <a href="#why-shared-eb" className="transition hover:text-[#182018]">Why Shared EB</a>
        </nav>
        <div className="flex items-center gap-3 sm:gap-5">
          <Link href="/login" className="text-sm font-medium text-[#465044] transition hover:text-[#182018]">Sign in</Link>
          <Link href="/signup" className="inline-flex items-center gap-2 rounded-full bg-[#8df868] px-4 py-2.5 text-xs font-bold text-[#10120f] transition hover:bg-[#a4ff84] sm:px-5 sm:text-sm">
            Get started <ArrowUpRight size={15} />
          </Link>
        </div>
      </header>

      <section className="relative px-5 pb-16 pt-14 sm:px-8 sm:pt-20 lg:pb-24 lg:pt-24" id="how-it-works">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-[#8df868]/[0.13] blur-[130px]" />
        <div className="relative mx-auto max-w-5xl text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#e1e5dc] bg-white/70 px-3.5 py-2 text-[11px] font-semibold tracking-wide text-[#465044] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8df868]" /> MADE FOR SHARED METERS
          </div>
          <h1 className="mx-auto mt-7 max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-[88px]">
            One meter.<br />Many homes. <span className="text-[#4d8739]">Clear shares.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#626b5c] sm:text-base sm:leading-8">
            Take the guesswork out of a shared electricity bill. Track sub-meter readings, calculate each home’s share, and keep every bill in one place.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/signup" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#8df868] px-6 py-3.5 text-sm font-bold text-[#10120f] transition hover:bg-[#a4ff84] sm:w-auto">
              Start splitting bills <ArrowRight size={16} />
            </Link>
            <a href="#features" className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#cbd3c5] px-6 py-3.5 text-sm font-semibold text-[#303a2e] transition hover:border-[#9eaa98] hover:bg-white/70 sm:w-auto">
              Explore the features <ChevronRight size={16} />
            </a>
          </div>
          <p className="mt-4 text-[11px] text-[#858b80]">Free to set up · Built for households sharing one meter</p>

          <div className="mx-auto mt-14 max-w-5xl rounded-[26px] border border-[#dfe4d9] bg-[#e6ebdf] p-2.5 text-left shadow-[0_35px_100px_-40px_rgba(65,110,55,0.18)] sm:mt-20 sm:rounded-[32px] sm:p-4">
            <div className="overflow-hidden rounded-[19px] border border-[#e7e9e2] bg-[#f8f7f2] text-[#1b211b] sm:rounded-[24px]">
              <div className="flex items-center justify-between border-b border-[#e9e9e1] px-4 py-3 sm:px-7 sm:py-4">
                <div className="flex items-center gap-2.5"><span className="grid h-8 w-8 place-items-center rounded-xl bg-[#1c241c] text-[#4d8739]"><Zap size={15} fill="currentColor" /></span><span className="text-xs font-bold sm:text-sm">Meter overview</span></div>
                <span className="rounded-full bg-[#e8f5e3] px-3 py-1.5 text-[10px] font-semibold text-[#48723d] sm:text-xs">Current cycle · Oct 2026</span>
              </div>
              <div className="grid gap-4 p-4 sm:grid-cols-[1.35fr_0.85fr] sm:gap-5 sm:p-7">
                <div className="rounded-2xl border border-[#e9e9e1] bg-white p-4 sm:p-5">
                  <div className="flex items-start justify-between"><div><p className="text-[11px] font-medium text-[#777d74]">Total meter usage</p><p className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">1,284 <span className="text-sm font-medium text-[#777d74]">units</span></p></div><span className="inline-flex items-center gap-1 rounded-full bg-[#e8f5e3] px-2.5 py-1 text-[10px] font-bold text-[#42743a]"><ArrowDownRight size={12} /> 8.4%</span></div>
                  <div className="mt-6 flex h-32 items-end gap-1.5 border-b border-[#e9e9e1] px-1 sm:h-40 sm:gap-2.5">{bars.map((height, i) => <div key={i} className="flex-1 rounded-t-[5px] bg-[#d9e8d3]" style={{ height: `${height}%` }} />)}</div>
                  <div className="mt-2 flex justify-between px-1 text-[9px] font-medium text-[#92968f] sm:text-[10px]"><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span></div>
                </div>
                <div className="rounded-2xl border border-[#e9e9e1] bg-white p-4 sm:p-5">
                  <div className="flex items-center justify-between"><p className="text-xs font-bold">Home split</p><span className="text-[10px] font-medium text-[#858a82]">3 homes</span></div>
                  <div className="mt-4 space-y-3">
                    {[["A", "Asha’s home", "486 units", "38%"], ["R", "Ravi’s home", "412 units", "32%"], ["M", "Meera’s home", "386 units", "30%"]].map(([initial, name, units, share], i) => <div key={initial} className="flex items-center gap-2.5 rounded-xl bg-[#f8f8f5] p-2.5"><span className={`grid h-8 w-8 place-items-center rounded-lg text-[10px] font-bold ${i === 0 ? "bg-[#e8f5e3] text-[#4f7c43]" : "bg-[#eceee9] text-[#687064]"}`}>{initial}</span><div className="min-w-0 flex-1"><p className="truncate text-[10px] font-bold sm:text-[11px]">{name}</p><p className="mt-0.5 text-[9px] text-[#858a82]">{units}</p></div><span className="text-xs font-bold">{share}</span></div>)}
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-[#ededE7] pt-3"><span className="text-[10px] text-[#777d74]">Estimated total bill</span><span className="text-sm font-bold">₹4,812</span></div>
                </div>
              </div>
              <div className="flex items-center gap-2 border-t border-[#e9e9e1] bg-[#f1f2eb] px-4 py-3 text-[10px] font-medium text-[#65705f] sm:px-7"><Check size={13} className="text-[#5b9b4e]" /> Usage and shares are ready for this billing cycle</div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#e4e7df] bg-[#f2f3ec] px-5 py-10 sm:px-8 sm:py-12">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-7 text-center sm:flex-row sm:text-left">
          <p className="max-w-[190px] text-xs leading-5 text-[#7b8376]">A clearer way to manage the details of a shared meter</p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm font-semibold tracking-tight text-[#687163] sm:gap-x-12"><span className="flex items-center gap-2"><House size={17} /> Homes</span><span className="flex items-center gap-2"><Gauge size={17} /> Readings</span><span className="flex items-center gap-2"><SplitSquareHorizontal size={17} /> Fair splits</span><span className="flex items-center gap-2"><ReceiptIndianRupee size={17} /> Bills</span></div>
        </div>
      </section>

      <section id="features" className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-14 sm:flex-row sm:items-end"><div><p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#4d8739]">Less chasing, more clarity</p><h2 className="mt-4 max-w-xl text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">Everything your shared meter needs.</h2></div><p className="max-w-sm text-sm leading-7 text-[#687163]">From the first reading to the final bill, keep your household’s electricity records simple and easy to understand.</p></div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{features.map(({ icon: Icon, title, text }, i) => <article key={title} className="group flex min-h-[250px] flex-col rounded-[22px] border border-[#e1e5dc] bg-white p-6 transition hover:border-[#8df868]/40 hover:bg-white sm:p-7"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#8df868]/20 text-[#4d8739]"><Icon size={20} /></span><span className="mt-8 text-[10px] font-semibold tracking-widest text-[#92978e]">0{i + 1}</span><h3 className="mt-2 text-lg font-semibold tracking-tight">{title}</h3><p className="mt-2 text-xs leading-6 text-[#687163]">{text}</p></article>)}</div>
        </div>
      </section>

      <section id="why-shared-eb" className="px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[28px] bg-[#8df868] text-[#10120f] md:grid-cols-[1fr_0.9fr]">
          <div className="p-7 sm:p-12 lg:p-16"><p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#31572a]">A better bill day</p><h2 className="mt-4 max-w-lg text-3xl font-semibold leading-[1.05] tracking-[-0.045em] sm:text-5xl">Everyone sees their share. No spreadsheet required.</h2><p className="mt-5 max-w-md text-sm leading-7 text-[#233a20]/75">Bring meter readings and household costs together. Review the split, make the bill, and share a clear breakdown with the people who live there.</p><Link href="/signup" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#10120f] px-5 py-3 text-sm font-bold text-[#fbfaf6] transition hover:bg-[#252b23]">Create your workspace <ArrowRight size={15} /></Link></div>
          <div className="relative min-h-[270px] overflow-hidden bg-[#78de57] p-7 sm:min-h-[380px] sm:p-10"><div className="absolute -right-16 -top-16 h-72 w-72 rounded-full border border-[#10120f]/10"/><div className="absolute -right-6 -top-6 h-52 w-52 rounded-full border border-[#10120f]/10"/><div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-[#10120f]/10 bg-[#f8f7f2] p-5 shadow-xl sm:bottom-10 sm:left-10 sm:right-10 sm:p-6"><div className="flex items-center justify-between"><div><p className="text-[10px] font-semibold text-[#73776f]">OCTOBER BILL · HOME A</p><p className="mt-1 text-2xl font-bold tracking-tight">₹1,842.50</p></div><span className="grid h-10 w-10 place-items-center rounded-full bg-[#e4f4dc] text-[#518444]"><Check size={18} /></span></div><div className="mt-5 h-2 overflow-hidden rounded-full bg-[#e8e9e2]"><div className="h-full w-[38%] rounded-full bg-[#77c85f]"/></div><div className="mt-2 flex justify-between text-[10px] text-[#73776f]"><span>486 of 1,284 units</span><span>38% share</span></div><div className="mt-4 flex items-center gap-2 border-t border-[#e8e9e2] pt-4 text-[11px] font-semibold text-[#4e7450]"><Check size={14}/> Usage-based split is ready</div></div></div>
        </div>
      </section>

      <section className="border-y border-[#e4e7df] bg-[#f2f3ec] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[0.7fr_1.3fr] md:items-center"><div><p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#4d8739]">Made for real households</p><h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Clear numbers make for calmer conversations.</h2><div className="mt-6 flex items-center gap-2 text-xs text-[#737b6e]"><span className="flex -space-x-2"><span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#151714] bg-[#d5e7cb] text-[10px] font-bold text-[#31572a]">A</span><span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#151714] bg-[#eed9c7] text-[10px] font-bold text-[#72513a]">R</span><span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#151714] bg-[#d9dff0] text-[10px] font-bold text-[#485578]">M</span></span><span>One shared meter, every home accounted for</span></div></div><div className="rounded-[24px] border border-[#e1e5dc] bg-white p-6 sm:p-9"><div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#8df868]/20 text-[#4d8739]"><Check size={21}/></div><p className="mt-5 text-xl font-medium leading-relaxed tracking-tight text-[#202a20] sm:text-2xl">Every reading has a place. Every bill has a breakdown. Every home can see how its share adds up.</p><div className="mt-7 flex items-center justify-between border-t border-[#e1e5dc] pt-5"><div><p className="text-sm font-bold">A clearer monthly routine</p><p className="mt-1 text-xs text-[#7b8376]">From meter reading to household bill</p></div><ArrowUpRight size={18} className="text-[#4d8739]"/></div></div></div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-28"><div className="relative mx-auto max-w-5xl overflow-hidden rounded-[30px] border border-[#e1e5dc] bg-white px-6 py-14 text-center sm:px-12 sm:py-20"><div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-64 w-[500px] -translate-x-1/2 rounded-full bg-[#8df868]/20 blur-[90px]"/><div className="relative"><span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[#8df868] text-[#10120f]"><Zap size={21} fill="currentColor"/></span><h2 className="mx-auto mt-6 max-w-2xl text-3xl font-semibold tracking-[-0.045em] sm:text-5xl">Ready to make shared bills simpler?</h2><p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#687163]">Set up your homes, add the latest readings, and see each home’s share in one clear view.</p><Link href="/signup" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#8df868] px-6 py-3.5 text-sm font-bold text-[#10120f] transition hover:bg-[#a4ff84]">Get started for free <ArrowRight size={16}/></Link></div></div></section>

      <footer className="border-t border-[#e4e7df] px-5 py-7 sm:px-8"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row"><Link href="/" className="flex items-center gap-2 text-xs font-bold"><span className="grid h-7 w-7 place-items-center rounded-lg bg-[#8df868] text-[#10120f]"><Zap size={14} fill="currentColor"/></span> Shared EB Bill</Link><p className="text-[11px] text-[#858b80]">Clear readings. Fair splits. Easier bill days.</p><div className="flex items-center gap-5 text-xs text-[#687163]"><Link href="/login" className="hover:text-[#182018]">Sign in</Link><Link href="/signup" className="hover:text-[#182018]">Create account</Link></div></div></footer>
    </main>
  );
}
