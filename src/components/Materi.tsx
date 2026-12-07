import type { ReactNode } from "react";
import { SectionGuide } from "./SectionGuide";

export function Section({
  id,
  no,
  title,
  children,
}: {
  id: string;
  no: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mb-8 scroll-mt-24">
      <div className="relative overflow-hidden rounded-3xl border border-border/70 bg-paper/85 p-5 shadow-soft backdrop-blur-sm sm:p-8">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/45 to-transparent"
        />
        <div data-scroll-reveal className="mb-5 flex items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-primary font-mono text-xs font-semibold text-primary-foreground shadow-soft">
            {no}
          </span>
          <h2 className="text-xl font-bold text-navy sm:text-2xl">{title}</h2>
        </div>
        <SectionGuide topic={id} />
        <div data-scroll-group className="space-y-4 text-[1.05rem] leading-relaxed">{children}</div>
      </div>
    </section>
  );
}

export function Formula({ children, label = "rumus" }: { children: ReactNode; label?: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-primary/25 bg-gradient-navy shadow-soft">
      <div className="flex items-center gap-1.5 px-4 pt-3.5">
        <span className="h-2 w-2 rounded-full bg-primary-glow/70" />
        <span className="h-2 w-2 rounded-full bg-primary/70" />
        <span className="h-2 w-2 rounded-full bg-primary-foreground/25" />
        <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.2em] text-primary-foreground/45">
          {label}
        </span>
      </div>
      <pre className="overflow-x-auto whitespace-pre px-4 pb-4 pt-2.5 font-mono text-sm text-primary-foreground">
        {children}
      </pre>
    </div>
  );
}

export function Note({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="relative overflow-hidden rounded-2xl border border-primary/20 bg-highlight/50 p-4 pl-5">
      <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-gradient-primary" />
      <p className="font-display text-sm font-semibold text-primary">{title}</p>
      <div className="mt-1 text-foreground/90">{children}</div>
    </aside>
  );
}

export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-paper shadow-soft">
      <table className="w-full text-sm">
        <thead className="bg-gradient-navy">
          <tr>
            {head.map((h) => (
              <th key={h} className="p-3.5 text-left font-display font-semibold text-primary-foreground">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr
              key={i}
              className="border-t border-border align-top transition-colors even:bg-muted/45 hover:bg-highlight/60"
            >
              {r.map((c, j) => (
                <td key={j} className="p-3.5">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function M({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-md bg-secondary px-1.5 py-0.5 font-mono text-[0.9em] text-secondary-foreground">
      {children}
    </code>
  );
}

export function ClassCard({
  name,
  color,
  definition,
  example,
}: {
  name: string;
  color: string;
  definition: string;
  example: string;
}) {
  return (
    <div data-scroll-reveal className="group relative overflow-hidden rounded-2xl border border-border bg-paper p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift">
      <span aria-hidden className={`absolute inset-x-0 top-0 h-1 ${color}`} />
      <p className="font-display text-2xl font-bold text-navy">{name}</p>
      <SectionGuide topic={name} />
      <p className="mt-2 text-sm leading-relaxed text-foreground/85">{definition}</p>
      <p className="mt-3 border-t border-dashed border-border pt-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
        {example}
      </p>
    </div>
  );
}

export function ClassDiagram() {
  return (
    <figure className="overflow-hidden rounded-2xl border border-border bg-paper p-4 shadow-soft sm:p-6">
      <svg
        viewBox="0 0 560 300"
        className="mx-auto h-auto w-full max-w-xl"
        role="img"
        aria-label="Diagram: P berada di dalam NP, NP-Complete adalah irisan NP dengan NP-Hard"
      >
        <rect x="30" y="40" width="340" height="220" rx="28" fill="var(--secondary)" />
        <rect
          x="30"
          y="40"
          width="340"
          height="220"
          rx="28"
          fill="none"
          stroke="var(--primary)"
          strokeWidth="2"
        />
        <rect x="250" y="80" width="280" height="180" rx="28" fill="var(--highlight)" />
        <rect
          x="250"
          y="80"
          width="280"
          height="180"
          rx="28"
          fill="none"
          stroke="var(--navy-soft)"
          strokeWidth="2"
        />
        <rect
          x="252"
          y="82"
          width="116"
          height="176"
          rx="18"
          fill="var(--primary)"
          fillOpacity="0.22"
          stroke="var(--primary)"
          strokeWidth="2"
          strokeDasharray="6 5"
        />
        <rect
          x="68"
          y="110"
          width="130"
          height="110"
          rx="20"
          fill="var(--primary-glow)"
          fillOpacity="0.4"
          stroke="var(--primary)"
          strokeWidth="2"
        />
        <line
          x1="198"
          y1="165"
          x2="252"
          y2="165"
          stroke="var(--muted-foreground)"
          strokeWidth="2"
          strokeDasharray="5 6"
        />
        <text x="48" y="72" fontFamily="var(--font-display)" fontSize="20" fontWeight="700" fill="var(--navy)">
          NP
        </text>
        <text
          x="133"
          y="172"
          textAnchor="middle"
          fontFamily="var(--font-display)"
          fontSize="26"
          fontWeight="700"
          fill="var(--navy)"
        >
          P
        </text>
        <text
          x="225"
          y="158"
          textAnchor="middle"
          fontFamily="var(--font-mono)"
          fontSize="16"
          fill="var(--muted-foreground)"
        >
          ?
        </text>
        <text
          x="310"
          y="163"
          textAnchor="middle"
          fontFamily="var(--font-display)"
          fontSize="14"
          fontWeight="700"
          fill="var(--primary)"
        >
          NP-
        </text>
        <text
          x="310"
          y="181"
          textAnchor="middle"
          fontFamily="var(--font-display)"
          fontSize="14"
          fontWeight="700"
          fill="var(--primary)"
        >
          Complete
        </text>
        <text
          x="450"
          y="172"
          textAnchor="middle"
          fontFamily="var(--font-display)"
          fontSize="19"
          fontWeight="700"
          fill="var(--navy)"
        >
          NP-Hard
        </text>
      </svg>
      <figcaption className="mt-1 text-center text-xs text-muted-foreground">
        <span className="font-mono">P ⊆ NP</span> — NP-Complete adalah irisan NP dengan NP-Hard. Tanda ?
        adalah pertanyaan P = NP.
      </figcaption>
    </figure>
  );
}

export function meta(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  };
}
