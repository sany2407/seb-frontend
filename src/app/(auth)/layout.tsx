import { Zap } from "lucide-react";
import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh bg-background font-sans text-foreground md:grid-cols-2">
      {/* brand panel — desktop only */}
      <aside className="relative hidden overflow-hidden bg-sidebar text-sidebar-foreground md:flex md:flex-col md:justify-between md:p-12">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "3rem 3rem",
          }}
        />
        <Link href="/" className="relative flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-sidebar-primary text-sidebar-primary-foreground">
            <Zap size={22} />
          </div>
          <div>
            <p className="font-display text-base font-bold leading-tight">Shared EB Bill</p>
            <p className="text-xs opacity-70">Meter Management</p>
          </div>
        </Link>
        <div className="relative max-w-sm space-y-3">
          <h2 className="font-display text-3xl font-bold leading-tight">
            One meter, split fairly across every home.
          </h2>
          <p className="text-sm leading-relaxed opacity-80">
            Track sub-meter readings, generate monthly bills, and settle shares without spreadsheets.
          </p>
        </div>
        <p className="relative text-[11px] opacity-60">Shared EB Bill · v1.0</p>
      </aside>

      {/* form panel */}
      <main className="flex flex-col px-6 py-8 md:items-center md:justify-center md:px-12">
        <Link href="/" className="flex items-center gap-3 md:hidden" aria-label="Back to Shared EB Bill home">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground">
            <Zap size={20} />
          </div>
          <div>
            <p className="font-display text-sm font-bold leading-tight">Shared EB Bill</p>
            <p className="text-xs text-muted-foreground">Meter Management</p>
          </div>
        </Link>
        <div className="mt-10 w-full max-w-sm md:mt-0">
          {children}
          <Link href="/" className="mt-6 block text-center text-sm font-semibold text-muted-foreground transition hover:text-foreground">
            ← Back to home
          </Link>
        </div>
      </main>
    </div>
  );
}
