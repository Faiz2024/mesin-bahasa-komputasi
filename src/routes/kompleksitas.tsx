import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Section, Formula, Note, Table, M, PrevNext, meta } from "@/components/Materi";

export const Route = createFileRoute("/kompleksitas")({
  head: () => meta("Kompleksitas Komputasi — Teori Bahasa & Otomata", "Pengertian kompleksitas komputasi, cara mengukurnya, kaitannya dengan otomata, serta kelas P, NP, NP-Hard, dan NP-Complete."),
  component: Page,
});

function Page() {
  return (
    <article>
      <PageHeader no="01" title="Computational Complexity" lead="Bukan lagi 'bisakah dihitung?', melainkan 'berapa banyak sumber daya yang dibutuhkan?'." />

      <section className="mb-12">
        <h2 className="text-2xl sm:text-3xl font-bold text-navy mb-4">Video Penjelasan</h2>
        <div className="aspect-video overflow-hidden rounded-2xl border border-border bg-secondary shadow-soft grid place-items-center text-muted-foreground">
          Video akan segera ditambahkan.
        </div>
      </section>

      <Section q="Apa itu Kompleksitas Komputasi?">
        <p>Teori kompleksitas komputasi adalah cabang ilmu komputer yang mengelompokkan masalah berdasarkan <b>sumber daya</b> yang dibutuhkan untuk menyelesaikannya — terutama <b>waktu</b> (jumlah langkah) dan <b>ruang</b> (jumlah memori). Teori komputabilitas bertanya <i>apakah</i> masalah dapat diselesaikan; teori kompleksitas bertanya <i>seberapa efisien</i>.</p>
      </Section>

      <Section q="Bagaimana cara mengukurnya?">
        <ul className="list-disc pl-6 space-y-1">
          <li><b>Time complexity</b> <M>T(n)</M>: jumlah langkah maksimum Mesin Turing untuk input panjang <M>n</M>.</li>
          <li><b>Space complexity</b> <M>S(n)</M>: jumlah sel pita maksimum yang dipakai.</li>
          <li>Dinyatakan dengan <b>notasi asimtotik</b>: <M>O</M> (batas atas), <M>Ω</M> (batas bawah), <M>Θ</M> (batas ketat), biasanya untuk kasus terburuk (<i>worst case</i>).</li>
        </ul>
        <Table
          head={["Notasi", "Nama", "Contoh"]}
          rows={[
            [<M>O(1)</M>, "Konstan", "Akses elemen array"],
            [<M>O(log n)</M>, "Logaritmik", "Binary search"],
            [<M>O(n)</M>, "Linear", "Linear search, DFA membaca string"],
            [<M>O(n log n)</M>, "Linearitmik", "Merge sort"],
            [<M>O(n²)</M>, "Kuadratik", "Bubble sort, TM untuk 0ⁿ1ⁿ"],
            [<M>O(n³)</M>, "Kubik", "Algoritma CYK untuk CFG"],
            [<M>O(2ⁿ)</M>, "Eksponensial", "Brute force SAT"],
            [<M>O(n!)</M>, "Faktorial", "Brute force TSP"],
          ]}
        />
        <p>Batas penting: algoritma <b>polinomial</b> (<M>O(nᵏ)</M>) dianggap <i>efisien/tractable</i>, sedangkan <b>eksponensial</b> dianggap <i>intractable</i>.</p>
      </Section>

      <Section q="Bagaimana kaitannya dengan Teori Bahasa dan Otomata?">
        <ul className="list-disc pl-6 space-y-2">
          <li><b>Masalah = bahasa.</b> Setiap masalah keputusan (jawaban ya/tidak) dirumuskan sebagai bahasa formal: <M>{"PRIME = { ⟨n⟩ | n bilangan prima }"}</M>. Menyelesaikan masalah = memutuskan keanggotaan string dalam bahasa.</li>
          <li><b>Model ukurnya adalah Mesin Turing.</b> Kelas P dan NP didefinisikan memakai Mesin Turing deterministik dan nondeterministik.</li>
          <li><b>Hierarki Chomsky punya biaya berbeda:</b> bahasa Regular dikenali DFA dalam <M>O(n)</M>; CFL dengan CYK dalam <M>O(n³)</M>; CSL oleh LBA memerlukan ruang linear (kelas NSPACE(n)) dan bisa butuh waktu eksponensial; bahasa RE bahkan mungkin tidak decidable.</li>
          <li><b>Nondeterminisme</b> yang dipelajari di NFA/PDA menjadi inti pertanyaan terbesar: apakah <M>P = NP</M>?</li>
        </ul>
      </Section>

      <Section q="Kelas masalah: P, NP, NP-Hard, NP-Complete">
        <Table
          head={["Kelas", "Definisi", "Contoh"]}
          rows={[
            [<b>P</b>, "Dapat diselesaikan oleh Mesin Turing deterministik dalam waktu polinomial.", "Sorting, shortest path (Dijkstra), cek bilangan prima, keanggotaan CFL"],
            [<b>NP</b>, "Dapat diselesaikan Mesin Turing nondeterministik dalam waktu polinomial; ekuivalen: jawaban 'ya' dapat diverifikasi dalam waktu polinomial jika diberi sertifikat.", "SAT, Sudoku, Subset Sum, Hamiltonian Cycle"],
            [<b>NP-Hard</b>, "Setidaknya sesulit semua masalah di NP: setiap masalah NP dapat direduksi ke dalamnya dalam waktu polinomial. Tidak harus anggota NP.", "TSP versi optimasi, Halting Problem"],
            [<b>NP-Complete</b>, "Masalah yang anggota NP sekaligus NP-Hard — masalah 'tersulit' di dalam NP.", "SAT (Teorema Cook–Levin), 3-SAT, Vertex Cover, Graph Coloring, TSP versi keputusan"],
          ]}
        />
        <Formula>{"            ┌──────────── NP-Hard ────────────┐\n ┌──────────┼─────── NP ───────┐         │\n │  ┌─ P ─┐ │   NP-Complete    │         │\n │  └─────┘ │                  │ Halting │\n └──────────┴──────────────────┘         │\n            └────────────────────────────┘\n   (dengan asumsi P ≠ NP)"}</Formula>
        <Note title="Pertanyaan P vs NP">
          Jelas <M>P ⊆ NP</M>, tetapi apakah <M>P = NP</M> belum terbukti dan menjadi salah satu Millennium Prize Problems (hadiah US$1 juta). Jika satu saja masalah NP-Complete punya algoritma polinomial, maka <i>semua</i> masalah NP dapat diselesaikan secara efisien — dan banyak sistem kriptografi akan runtuh.
        </Note>
        <p><b>Reduksi polinomial</b> <M>A ≤ₚ B</M>: mengubah setiap instance A menjadi instance B dalam waktu polinomial. Untuk membuktikan masalah baru X NP-Complete: (1) tunjukkan X ∈ NP, (2) reduksi masalah NP-Complete yang sudah diketahui (mis. 3-SAT) ke X.</p>
      </Section>
      <PrevNext current="/kompleksitas" />
    </article>
  );
}
