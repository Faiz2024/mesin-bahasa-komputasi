import { createFileRoute, Link } from "@tanstack/react-router";
import { topics, meta } from "@/components/Materi";

export const Route = createFileRoute("/")({
  head: () => meta("Teori Bahasa & Otomata — Tugas Jamil Faiz", "Rangkuman materi CSG, Unrestricted Grammar, Turing Machine, dan Kompleksitas Komputasi dalam Bahasa Indonesia."),
  component: Index,
});

function Index() {
  return (
    <div>
      <p className="inline-flex items-center gap-2 rounded-full border border-border bg-paper px-3 py-1 font-mono text-xs text-primary shadow-soft"><span className="h-2 w-2 rounded-full bg-accent animate-pulse" />Tugas · Teori Bahasa dan Otomata</p>
      <h1 className="mt-3 text-4xl sm:text-6xl font-bold tracking-tight text-navy leading-[1.05] mt-5">
        Dari tata bahasa <span className="text-gradient">hingga</span> batas komputasi.
      </h1>
      <p className="mt-5 text-lg text-muted-foreground max-w-2xl">
        Empat materi penutup hierarki Chomsky: Context Sensitive Grammar, Unrestricted Grammar, Mesin Turing, dan Kompleksitas Komputasi.
      </p>

      <div className="mt-8 flex items-center gap-4 rounded-2xl border border-border bg-paper p-4 pr-6 shadow-soft w-fit"><span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-gradient-primary font-display text-xl font-bold text-primary-foreground">JF</span><div className="grid grid-cols-[auto_1fr] gap-x-4 text-sm">
        <span className="text-muted-foreground">Nama</span><span className="font-semibold">Jamil Faiz</span>
        <span className="text-muted-foreground">NIM</span><span className="font-mono">D121251031</span>
        <span className="text-muted-foreground">Kelas</span><span>Informatika A</span>
      </div></div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {topics.map((t) => (
          <Link key={t.to} to={t.to} className="group relative overflow-hidden rounded-2xl border border-border bg-paper p-6 shadow-soft hover:border-primary/40 hover:shadow-glow hover:-translate-y-1 transition-all duration-300">
            <span className="inline-grid h-12 w-12 place-items-center rounded-xl bg-secondary font-mono text-lg font-semibold text-primary group-hover:bg-gradient-primary group-hover:text-primary-foreground transition-colors">{t.no}</span>
            <h2 className="mt-3 text-2xl font-semibold text-navy">{t.title}</h2>
            <p className="mt-1 text-muted-foreground">{t.short}</p>
            <span className="mt-4 inline-block text-sm font-medium text-primary group-hover:translate-x-1 transition-transform">Baca materi →</span>
          </Link>
        ))}
      </div>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-navy mb-4">Peta Hierarki Chomsky</h2>
        <div className="font-mono text-sm space-y-2">
          {[
            ["Tipe 0", "Unrestricted", "Mesin Turing", "w-full"],
            ["Tipe 1", "Context Sensitive", "Linear Bounded Automata", "w-[88%]"],
            ["Tipe 2", "Context Free", "Pushdown Automata", "w-[74%]"],
            ["Tipe 3", "Regular", "Finite Automata", "w-[60%]"],
          ].map(([a, b, c, w]) => (
            <div key={a} className={`${w} rounded-xl bg-gradient-primary text-primary-foreground px-4 py-3 shadow-soft flex flex-wrap justify-between gap-2`}>
              <span><b>{a}</b> · {b}</span><span className="opacity-80">{c}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-muted-foreground">Setiap kelas bahasa mencakup kelas di bawahnya (Regular ⊂ CFL ⊂ CSL ⊂ RE).</p>
      </section>
    </div>
  );
}
