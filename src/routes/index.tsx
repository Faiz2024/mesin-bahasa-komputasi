import { createFileRoute, Link } from "@tanstack/react-router";
import { topics, meta } from "@/components/Materi";

export const Route = createFileRoute("/")({
  head: () => meta("Teori Bahasa & Otomata — Tugas Jamil Faiz", "Rangkuman materi CSG, Unrestricted Grammar, Turing Machine, dan Kompleksitas Komputasi dalam Bahasa Indonesia."),
  component: Index,
});

function Index() {
  return (
    <div>
      <p className="font-mono text-sm text-accent">Tugas · Teori Bahasa dan Otomata</p>
      <h1 className="mt-3 text-4xl sm:text-6xl font-semibold text-primary leading-tight">
        Dari tata bahasa <em className="text-accent">hingga</em> batas komputasi.
      </h1>
      <p className="mt-5 text-lg text-muted-foreground max-w-2xl">
        Empat materi penutup hierarki Chomsky: Context Sensitive Grammar, Unrestricted Grammar, Mesin Turing, dan Kompleksitas Komputasi.
      </p>

      <div className="mt-8 inline-grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 rounded-md border border-border bg-paper p-5 text-sm">
        <span className="text-muted-foreground">Nama</span><span className="font-semibold">Jamil Faiz</span>
        <span className="text-muted-foreground">NIM</span><span className="font-mono">D121251031</span>
        <span className="text-muted-foreground">Kelas</span><span>Informatika A</span>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {topics.map((t) => (
          <Link key={t.to} to={t.to} className="group rounded-md border border-border bg-paper p-6 hover:border-accent hover:-translate-y-0.5 transition-all">
            <span className="font-mono text-3xl text-accent">{t.no}</span>
            <h2 className="mt-3 text-2xl font-semibold text-primary">{t.title}</h2>
            <p className="mt-1 text-muted-foreground">{t.short}</p>
            <span className="mt-4 inline-block text-sm text-primary group-hover:text-accent">Baca materi →</span>
          </Link>
        ))}
      </div>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold text-primary mb-4">Peta Hierarki Chomsky</h2>
        <div className="font-mono text-sm space-y-2">
          {[
            ["Tipe 0", "Unrestricted", "Mesin Turing", "w-full"],
            ["Tipe 1", "Context Sensitive", "Linear Bounded Automata", "w-[88%]"],
            ["Tipe 2", "Context Free", "Pushdown Automata", "w-[74%]"],
            ["Tipe 3", "Regular", "Finite Automata", "w-[60%]"],
          ].map(([a, b, c, w]) => (
            <div key={a} className={`${w} rounded-md bg-primary text-primary-foreground px-4 py-3 flex flex-wrap justify-between gap-2`}>
              <span><b>{a}</b> · {b}</span><span className="opacity-80">{c}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-muted-foreground">Setiap kelas bahasa mencakup kelas di bawahnya (Regular ⊂ CFL ⊂ CSL ⊂ RE).</p>
      </section>
    </div>
  );
}
