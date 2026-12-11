import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Formula, M, Note, Table, meta } from "@/components/Materi";
import { CflLab } from "@/components/CflLab";
import { ScrollScene } from "@/components/ScrollScene";

export const Route = createFileRoute("/cfl")({
  head: () => {
    const page = meta("Context-Free Language — Bahasa Bebas Konteks | Jamil Faiz", "Materi bahasa bebas konteks: hierarki Chomsky, grammar, derivasi, mesin pushdown automata, contoh, dan pemanfaatan Teori Bahasa Formal dan Otomata.");
    return { meta: [...page.meta, { name: "robots", content: "noindex, nofollow" }] };
  },
  component: CflPage,
});

function LessonSection({ id, no, title, children }: { id: string; no: string; title: string; children: ReactNode }) {
  return <section id={id} className="scroll-mt-24 border-t border-border py-8 sm:py-10"><div data-scroll-reveal className="mb-5 flex items-baseline gap-3"><span className="font-mono text-sm text-primary">{no}</span><h2 className="text-2xl font-bold text-navy">{title}</h2></div><div data-scroll-group className="space-y-4 text-base leading-relaxed">{children}</div></section>;
}

function CflPage() {
  return <ScrollScene>
    <header className="pb-8 pt-3 sm:pb-10">
      <p className="font-mono text-xs uppercase text-primary">Teori Bahasa Formal & Otomata · Tipe 2</p>
      <h1 className="mt-4 text-4xl font-bold leading-tight text-navy sm:text-5xl">Context-Free Language</h1>
      <p className="mt-3 text-xl text-primary">Bahasa Bebas Konteks</p>
      <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">Dari aturan yang membentuk string, ke mesin dengan memori stack, hingga struktur bahasa pemrograman.</p>
      <p className="mt-5 text-xs text-muted-foreground">Jamil Faiz <span aria-hidden>·</span> D121251031 <span aria-hidden>·</span> Informatika A</p>
      <figure className="mt-8 border-l-2 border-primary pl-4 sm:pl-6">
        <svg viewBox="0 0 600 155" className="w-full max-w-xl" role="img" aria-label="Pohon derivasi S menjadi a S b, lalu S menjadi a S b, dan S terakhir menjadi epsilon">
          <g stroke="var(--border)" strokeWidth="2"><path d="M300 15L150 55M300 15L300 55M300 15L450 55M300 60L230 105M300 60L300 105M300 60L370 105M300 110V140" /></g>
          <g fill="var(--primary)" fontFamily="var(--font-mono)" fontSize="20" textAnchor="middle"><text x="300" y="20">S</text><text x="150" y="60">a</text><text x="300" y="60">S</text><text x="450" y="60">b</text><text x="230" y="110">a</text><text x="300" y="110">S</text><text x="370" y="110">b</text><text x="300" y="155">ε</text></g>
        </svg>
        <figcaption className="mt-2 font-mono text-xs text-muted-foreground">S → aSb | ε &nbsp; menghasilkan aabb</figcaption>
      </figure>
    </header>

    <LessonSection id="pengertian-cfl" no="01" title="Apa itu CFL?">
      <p><b>Context-Free Language (CFL)</b> adalah bahasa formal yang dapat dibangkitkan oleh <b>Context-Free Grammar (CFG)</b>. Sebuah bahasa adalah himpunan string; grammar adalah aturan yang menghasilkan string-string tersebut.</p>
      <p>CFG ditulis <M>G = (V, Σ, R, S)</M>: V adalah himpunan variabel/nonterminal, Σ adalah alfabet terminal, R adalah aturan produksi, dan S adalah simbol awal. Setiap aturan berbentuk <M>A → α</M>, dengan A tepat satu nonterminal dan α berupa deretan terminal/nonterminal atau string kosong ε.</p>
      <Note title="Mengapa disebut bebas konteks?">A dapat diganti oleh α tanpa bergantung pada simbol di sebelah kiri atau kanannya. “Bebas konteks” adalah sifat aturan produksi, bukan berarti bahasa manusia tidak membutuhkan konteks.</Note>
      <h3 className="text-lg font-semibold text-navy">Posisi dalam hierarki Chomsky</h3>
      <Table head={["Tipe", "Bahasa / grammar", "Model mesin"]} rows={[["3", "Regular", "Finite Automata (DFA/NFA)"], ["2", "Context-Free", "Pushdown Automata (PDA) nondeterministik"], ["1", "Context-Sensitive", "Linear Bounded Automata (LBA)"], ["0", "Recursively Enumerable / Unrestricted", "Mesin Turing (pengenal)"]]} />
      <p>Hubungan kelasnya: regular ⊊ context-free ⊊ context-sensitive ⊊ recursively enumerable. Untuk konvensi grammar tipe 1 yang tidak mengizinkan ε, pengecualian string kosong perlu diperlakukan secara konsisten. Semua bahasa regular adalah CFL, tetapi tidak semua CFL adalah regular.</p>
    </LessonSection>

    <LessonSection id="alasan-cfl" no="02" title="Mengapa CFL diperlukan?">
      <p>Finite automata hanya mempunyai jumlah keadaan yang tetap. Ia tidak dapat mengingat jumlah a yang tidak dibatasi untuk kemudian mencocokkannya dengan jumlah b. CFL dapat menggambarkan struktur <b>bersarang dan rekursif</b>, seperti tanda kurung, ekspresi aritmetika, dan blok program.</p>
      <Formula label="contoh bahasa">{"L = { aⁿbⁿ | n ≥ 0 }\nL = { ε, ab, aabb, aaabbb, … }"}</Formula>
      <p>Bahasa ini bukan regular, tetapi merupakan CFL. Grammar <M>S → aSb | ε</M> menambah satu a dan satu b pada setiap penerapan aturan, sehingga jumlah keduanya selalu sama dan semua a mendahului b.</p>
      <Note title="Batas kemampuan">Bahasa <M>{"{ aⁿbⁿcⁿ | n ≥ 0 }"}</M> bukan CFL. Satu stack PDA standar tidak cukup untuk mengenali semua pencocokan tiga kelompok tersebut.</Note>
    </LessonSection>

    <LessonSection id="cara-cfl" no="03" title="Bagaimana grammar menghasilkan bahasa?">
      <ol className="list-decimal space-y-2 pl-6 marker:text-primary"><li>Mulai dari simbol awal S.</li><li>Pilih nonterminal, lalu ganti menggunakan salah satu aturan produksi.</li><li>Ulangi sampai hanya terminal yang tersisa; ε berarti tidak menghasilkan simbol.</li><li>Semua string terminal yang dapat dicapai membentuk bahasa L(G).</li></ol>
      <Formula label="derivasi">{"S ⇒ aSb ⇒ aaSbb ⇒ aabb\nAturan: S → aSb, kemudian S → ε"}</Formula>
      <p><b>Pohon derivasi</b> memperlihatkan struktur penerapan aturan. Daun terminalnya, dibaca dari kiri ke kanan, membentuk string. Grammar disebut <b>ambigu</b> jika ada string yang memiliki lebih dari satu pohon derivasi, atau lebih dari satu derivasi paling kiri.</p>
      <p>Contohnya, <M>E → E + E | E × E | id</M> ambigu untuk <M>id + id × id</M>. Pemisahan aturan menjadi ekspresi, term, dan faktor dapat menyatakan prioritas perkalian serta pengelompokan secara jelas.</p>
    </LessonSection>

    <LessonSection id="mesin-cfl" no="04" title="Logika mesin: Pushdown Automata">
      <p><b>PDA</b> adalah finite automata yang dilengkapi sebuah <b>stack</b> dengan aturan LIFO: simbol terakhir yang masuk keluar lebih dahulu. Transisi bergantung pada keadaan, simbol input (atau ε), dan simbol di puncak stack.</p>
      <p>Secara formal, <M>PDA = (Q, Σ, Γ, δ, q₀, Z₀, F)</M>. Γ adalah alfabet stack, Z₀ adalah penanda dasar, dan δ menentukan perpindahan keadaan serta penggantian simbol stack. PDA dapat menerima melalui keadaan akhir atau stack kosong; kedua definisi ini ekuivalen untuk PDA nondeterministik.</p>
      <ol className="list-decimal space-y-2 pl-6 marker:text-primary"><li>Saat membaca a, lakukan <b>push</b> simbol A ke stack.</li><li>Saat b pertama dibaca, pindah ke fase b dan lakukan <b>pop</b> satu A untuk setiap b.</li><li>Setelah fase b, a tidak boleh muncul lagi. b tanpa A untuk dipop juga ditolak.</li><li>Terima jika input habis dan stack kembali ke penanda Z; pada simulasi ini, transisi ε menuju keadaan akhir juga menerima string kosong.</li></ol>
      <CflLab />
      <Note title="PDA dan CFG">Suatu bahasa adalah CFL jika dan hanya jika dapat dikenali oleh PDA nondeterministik. PDA deterministik mengenali kelas yang lebih kecil, yaitu deterministic context-free languages (DCFL); tidak semua CFL adalah DCFL.</Note>
    </LessonSection>

    <LessonSection id="contoh-cfl" no="05" title="Contoh bahasa bebas konteks">
      <Table head={["Bahasa", "Grammar", "Contoh string"]} rows={[["Jumlah a dan b sama, berurutan", <M>S → aSb | ε</M>, "ab, aabb, aaabbb"], ["Tanda kurung seimbang", <M>S → (S)S | ε</M>, "(), (()), ()()"], ["Palindrom atas {a, b}", <M>S → aSa | bSb | a | b | ε</M>, "aba, abba, baab"]]} />
      <p>Untuk ekspresi aritmetika dengan prioritas operator, gunakan:</p>
      <Formula label="grammar ekspresi">{"E → E + T | T\nT → T × F | F\nF → (E) | id"}</Formula>
      <p>Di sini E menyatakan ekspresi, T menyatakan term, dan F menyatakan faktor. Grammar menghasilkan <M>id + id × id</M> dengan perkalian berada di dalam term, sehingga mempunyai prioritas lebih tinggi daripada penjumlahan.</p>
    </LessonSection>

    <LessonSection id="pemanfaatan-cfl" no="06" title="Pemanfaatan Teori Bahasa Formal & Otomata">
      <h3 className="text-lg font-semibold text-navy">Compiler dan interpreter</h3>
      <p>Finite automata membantu analisis leksikal: mengenali token seperti identifier, angka, dan operator. CFG membantu analisis sintaksis: menyusun token menjadi pohon struktur program. Parser seperti LL atau LR bekerja pada kelas grammar yang sesuai; tidak semua CFG dapat langsung digunakan oleh setiap jenis parser.</p>
      <h3 className="text-lg font-semibold text-navy">Dokumen dan struktur bersarang</h3>
      <p>Stack membantu memeriksa pasangan tanda kurung dan struktur bersarang dalam format data. Grammar menjelaskan bentuk struktur, sementara aturan tambahan memeriksa batasan yang tidak cukup dinyatakan oleh CFG, misalnya kecocokan nama tag yang sebarang atau jenis nilai.</p>
      <h3 className="text-lg font-semibold text-navy">Pemodelan bahasa manusia</h3>
      <p>Grammar formal dapat memodelkan sebagian struktur kalimat: <M>Kalimat → FrasaNomina FrasaVerba</M>, <M>FrasaNomina → Nama</M>, dan <M>FrasaVerba → Verba FrasaNomina</M>. Dengan Nama → Jamil | buku dan Verba → membaca, grammar menghasilkan “Jamil membaca buku”. Ini contoh sederhana, bukan deskripsi lengkap tata bahasa Indonesia.</p>
      <p>Struktur sintaksis berbeda dari makna. Bahasa manusia juga melibatkan kesesuaian unsur, ambiguitas, konteks, dan pengetahuan dunia, sehingga CFG saja tidak cukup untuk seluruh aspek bahasa alami.</p>
      <Note title="Inti yang perlu diingat">CFL adalah kelas bahasa tipe 2; CFG menghasilkan string dengan satu nonterminal di sisi kiri aturan; PDA nondeterministik mengenalinya menggunakan stack. Konsep ini menjadi dasar memahami rekursi, parsing, dan struktur bersarang.</Note>
    </LessonSection>
  </ScrollScene>;
}