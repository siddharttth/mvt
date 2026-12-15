import Link from "next/link";
import Image from "next/image";
import { STAGES, stageIndex } from "@/lib/constants";

export const btn =
  "inline-flex items-center justify-center rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark disabled:opacity-50";
export const btnGhost =
  "inline-flex items-center justify-center rounded-lg border border-line bg-card px-3 py-1.5 text-sm font-medium text-ink transition hover:border-brand";
export const input =
  "w-full rounded-lg border border-line bg-white px-3 py-2 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand-soft";

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`rounded-xl border border-line bg-card p-5 ${className}`}>{children}</section>;
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-medium">{label}</span>
      {children}
      {hint && <span className="block text-xs text-muted">{hint}</span>}
    </label>
  );
}

const tone = {
  brand: "bg-brand-soft text-brand-dark",
  saffron: "bg-saffron-soft text-[#8a4f0c]",
  danger: "bg-[#f6dcd6] text-danger",
  muted: "bg-[#ece7da] text-muted",
};
export function Badge({ children, t = "muted" }: { children: React.ReactNode; t?: keyof typeof tone }) {
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone[t]}`}>{children}</span>;
}

export function ErrorBanner({ msg }: { msg?: string }) {
  return msg ? <p className="rounded-lg bg-[#f6dcd6] px-3 py-2 text-sm text-danger">{msg}</p> : null;
}

export function Stepper({ stage }: { stage: string }) {
  const cur = stageIndex(stage);
  return (
    <ol className="flex flex-wrap gap-x-1 gap-y-2">
      {STAGES.map(([k, label], i) => (
        <li key={k} className="flex items-center gap-1">
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
              i < cur ? "bg-brand text-white" : i === cur ? "bg-saffron text-white" : "bg-[#ece7da] text-muted"
            }`}
          >
            {label}
          </span>
          {i < STAGES.length - 1 && <span className="text-line">›</span>}
        </li>
      ))}
    </ol>
  );
}

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-2">
      <Image src="/logo/logo-curavia-mark.png" alt="" width={512} height={447} style={{ width: "auto", height: 32 }} />
      <span className="font-display text-xl font-semibold">Curavia</span>
    </Link>
  );
}

export function Tabs({ base, tabs, active }: { base: string; tabs: [string, string][]; active: string }) {
  return (
    <nav className="flex gap-1 overflow-x-auto border-b border-line">
      {tabs.map(([k, label]) => (
        <Link
          key={k}
          href={`${base}?tab=${k}`}
          className={`-mb-px whitespace-nowrap border-b-2 px-4 py-2 text-sm font-medium ${
            active === k ? "border-brand text-brand" : "border-transparent text-muted hover:text-ink"
          }`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
