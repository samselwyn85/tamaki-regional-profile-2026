import type { ReactNode } from "react";

export function Tag({
  children,
  tone = "accent",
}: {
  children: ReactNode;
  tone?: "accent" | "accent-2" | "neutral";
}) {
  const cls =
    tone === "accent-2"
      ? "bg-accent-2-100 text-accent-2-800"
      : tone === "neutral"
        ? "bg-neutral-200 text-neutral-800"
        : "bg-accent-100 text-accent-800";
  return (
    <span
      className={`inline-flex items-center rounded-sm px-1.5 py-0.5 text-[9px] font-semibold tracking-[0.12em] uppercase ${cls}`}
    >
      {children}
    </span>
  );
}

export function Card({
  children,
  tone = "accent",
  className = "",
}: {
  children: ReactNode;
  tone?: "accent" | "accent-2";
  className?: string;
}) {
  const bar = tone === "accent-2" ? "border-t-accent-2" : "border-t-accent";
  return (
    <div
      className={`rounded-lg border border-neutral-200 bg-paper shadow-[0_1px_2px_color-mix(in_srgb,#241f1b_10%,transparent)] border-t-[3px] ${bar} p-3 ${className}`}
    >
      {children}
    </div>
  );
}

export function CardHead({
  icon,
  label,
  tag,
  tone = "accent",
}: {
  icon: ReactNode;
  label: string;
  tag?: string;
  tone?: "accent" | "accent-2";
}) {
  return (
    <div className="flex items-start justify-between gap-2">
      <span className="flex items-center gap-1.5 min-w-0">
        <span className={tone === "accent-2" ? "text-accent-2" : "text-accent"}>{icon}</span>
        <span
          className={`text-[10.5px] font-semibold tracking-[0.1em] uppercase leading-tight ${
            tone === "accent-2" ? "text-accent-2-800" : "text-accent-800"
          }`}
        >
          {label}
        </span>
      </span>
      {tag ? <Tag tone={tone}>{tag}</Tag> : null}
    </div>
  );
}

export function Big({
  children,
  tone = "accent",
}: {
  children: ReactNode;
  tone?: "accent" | "ink";
}) {
  return (
    <div
      className={`font-semibold tabular-nums leading-none tracking-tight ${
        tone === "ink" ? "text-text" : "text-accent-800"
      }`}
      style={{ fontSize: "clamp(1.35rem, 2.1vw, 1.85rem)" }}
    >
      {children}
    </div>
  );
}

export function Section({
  icon,
  title,
  why,
  insight,
  sources,
  showWhy,
  children,
}: {
  icon: ReactNode;
  title: string;
  why: string;
  insight: string;
  sources: string;
  showWhy: boolean;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-1 flex-col rounded-[14px] border border-[oklch(0.89_0.022_215)] bg-white/50 p-3.5 shadow-[0_1px_2px_color-mix(in_srgb,#241f1b_10%,transparent)]">
      <div className="flex items-start gap-3">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-accent-800 text-paper">
          {icon}
        </div>
        <div className="min-w-0">
          <h2 className="m-0 font-heading text-[1.35rem] font-semibold leading-tight text-accent-900">
            {title}
          </h2>
          {showWhy ? (
            <p className="mt-0.5 mb-0 text-[12.5px] italic leading-snug text-neutral-700">{why}</p>
          ) : null}
          <div className="mt-1.5 flex items-start gap-2 leading-snug">
            <span className="mt-0.5 text-accent-2" aria-hidden>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18h6" />
                <path d="M10 22h4" />
                <path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" />
              </svg>
            </span>
            <span className="font-heading text-[13.5px] font-semibold leading-snug">{insight}</span>
          </div>
          <div className="mt-1 text-[10px] leading-snug text-neutral-600">{sources}</div>
        </div>
      </div>
      <div className="mt-2.5 flex flex-1 flex-col">{children}</div>
    </section>
  );
}

export function MiniTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: (string | number)[][];
}) {
  return (
    <table className="w-full border-collapse text-[12px]">
      <thead>
        <tr>
          {headers.map((h) => (
            <th
              key={h}
              className="border-b border-neutral-300 py-1 text-left text-[10.5px] font-semibold tracking-wide text-neutral-700"
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            {r.map((c, j) => (
              <td
                key={j}
                className={`py-0.5 tabular-nums ${j === 0 ? "text-neutral-800" : "font-medium"}`}
              >
                {c}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function SheetChrome({
  title,
  sheet,
  children,
}: {
  title: string;
  sheet: string;
  children: ReactNode;
}) {
  return (
    <article
      className="sheet-page relative mx-auto flex w-full max-w-[1480px] flex-col overflow-hidden rounded-xl border border-neutral-300 bg-[linear-gradient(165deg,oklch(0.955_0.018_85)_0%,oklch(0.975_0.01_80)_55%,oklch(0.96_0.016_90)_100%)] px-5 py-5 shadow-[0_12px_32px_color-mix(in_srgb,#241f1b_14%,transparent)] sm:px-8 sm:py-6 lg:px-12 lg:py-7"
    >
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-[11px] tracking-wide text-neutral-600">{title}</div>
          <div className="font-heading text-[1.35rem] font-semibold leading-tight text-accent-800 sm:text-[1.45rem]">
            Tāmaki Regional Profile 2026
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px]">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-3.5 rounded-sm bg-accent" /> Tāmaki (region)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-3.5 rounded-sm bg-accent-2" /> National (all NZ)
          </span>
          <span className="text-[11px] text-neutral-600">{sheet}</span>
        </div>
      </header>
      <div className="mt-2.5 border-t-[3px] border-accent-900" />
      <div className="mt-[3px] border-t border-accent-900" />
      <div className="mt-3 flex flex-1 flex-col gap-3">{children}</div>
    </article>
  );
}

export function Footer({
  left,
  right,
  show,
}: {
  left: string;
  right: string;
  show: boolean;
}) {
  if (!show) return <div className="mt-auto pt-3" />;
  return (
    <footer className="mt-auto pt-3">
      <div className="border-t border-neutral-300" />
      <div className="mt-2 flex flex-col justify-between gap-3 text-[10.5px] leading-snug text-neutral-600 sm:flex-row sm:gap-10">
        <div className="max-w-[760px]">{left}</div>
        <div className="sm:text-right">{right}</div>
      </div>
    </footer>
  );
}

export function fmt(n: number) {
  return n.toLocaleString("en-NZ");
}
