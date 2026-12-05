import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export const topics = [
  { to: "/csg", no: "00", title: "Context Sensitive Grammar", short: "Tipe-1 & Linear Bounded Automata" },
  { to: "/unrestricted", no: "01", title: "Unrestricted Grammar", short: "Tipe-0 & mesin pengenalnya" },
  { to: "/turing", no: "02", title: "Turing Machine", short: "Decidable, recognizable & Turing Test" },
  { to: "/kompleksitas", no: "03", title: "Computational Complexity", short: "P, NP, NP-Hard, NP-Complete" },
] as const;

export function PageHeader({ no, title, lead }: { no: string; title: string; lead: string }) {
  return (
    <header className="border-b border-border pb-8 mb-10">
      <p className="inline-flex rounded-full bg-gradient-primary px-3 py-1 font-mono text-xs text-primary-foreground shadow-soft">Materi {no}</p>
      <h1 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-navy">{title}</h1>
      <p className="mt-4 text-lg text-muted-foreground max-w-2xl">{lead}</p>
    </header>
  );
}

export function Section({ q, children }: { q: string; children: ReactNode }) {
  return (
    <section className="mb-12">
      <h2 className="text-2xl sm:text-3xl font-bold text-navy mb-4 flex items-start gap-3">
        <span className="mt-1.5 h-6 w-1.5 shrink-0 rounded-full bg-gradient-primary" />
        <span>{q}</span>
      </h2>
      <div className="space-y-4 leading-relaxed text-[1.05rem]">{children}</div>
    </section>
  );
}

export function Formula({ children }: { children: ReactNode }) {
  return (
    <pre className="font-mono text-sm bg-navy text-primary-foreground rounded-xl p-5 shadow-soft border border-primary/30 overflow-x-auto whitespace-pre">
      {children}
    </pre>
  );
}

export function Note({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="border border-primary/20 border-l-4 border-l-primary bg-highlight/60 rounded-xl p-4">
      <p className="font-semibold text-primary">{title}</p>
      <div className="mt-1 text-foreground/90">{children}</div>
    </aside>
  );
}

export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-paper shadow-soft">
      <table className="w-full text-sm">
        <thead className="bg-secondary">
          <tr>{head.map((h) => <th key={h} className="text-left p-3 font-semibold text-primary">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-border align-top even:bg-muted/40 hover:bg-highlight/40 transition-colors">
              {r.map((c, j) => <td key={j} className="p-3">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function M({ children }: { children: ReactNode }) {
  return <code className="font-mono text-[0.9em] bg-secondary text-secondary-foreground px-1.5 py-0.5 rounded-md">{children}</code>;
}

export function PrevNext({ current }: { current: string }) {
  const i = topics.findIndex((t) => t.to === current);
  const prev = topics[i - 1];
  const next = topics[i + 1];
  return (
    <nav className="mt-16 grid gap-4 sm:grid-cols-2 border-t border-border pt-8">
      {prev ? (
        <Link to={prev.to} className="rounded-2xl border border-border bg-paper p-5 shadow-soft hover:border-primary/40 hover:shadow-glow hover:-translate-y-0.5 transition-all">
          <span className="text-xs text-muted-foreground">← Sebelumnya</span>
          <p className="font-display text-lg text-primary">{prev.title}</p>
        </Link>
      ) : <span />}
      {next ? (
        <Link to={next.to} className="rounded-2xl border border-border bg-paper p-5 shadow-soft hover:border-primary/40 hover:shadow-glow hover:-translate-y-0.5 transition-all sm:text-right">
          <span className="text-xs text-muted-foreground">Selanjutnya →</span>
          <p className="font-display text-lg text-primary">{next.title}</p>
        </Link>
      ) : <span />}
    </nav>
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
