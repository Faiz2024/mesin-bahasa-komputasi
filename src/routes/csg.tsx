import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Section, Formula, Note, Table, M, PrevNext, meta } from "@/components/Materi";

export const Route = createFileRoute("/csg")({
  head: () => meta("Context Sensitive Grammar — Teori Bahasa & Otomata", "Pengertian CSG, perbedaannya dengan Regular dan Context Free Grammar, aturan produksi, serta Linear Bounded Automata."),
  component: Page,
});

function Page() {
  return (
    <article>
      <PageHeader no="00" title="Context Sensitive Grammar" lead="Tata bahasa Tipe-1 dalam hierarki Chomsky: penggantian sebuah simbol boleh bergantung pada simbol di sekitarnya (konteks)." />

      <Section q="Apa itu Context Sensitive Grammar?">
        <p>Context Sensitive Grammar (CSG) adalah tata bahasa formal <M>G = (V, T, P, S)</M> di mana setiap aturan produksi berbentuk:</p>
        <Formula>{"αAβ → αγβ\n\nA ∈ V (variabel), α, β ∈ (V ∪ T)*, γ ∈ (V ∪ T)⁺  (γ tidak kosong)"}</Formula>
        <p>Artinya, variabel <M>A</M> hanya boleh diganti menjadi <M>γ</M> jika diapit oleh konteks <M>α</M> di kiri dan <M>β</M> di kanan. Definisi setara yang sering dipakai adalah <b>noncontracting grammar</b>: setiap aturan <M>x → y</M> harus memenuhi <M>|x| ≤ |y|</M> — sisi kanan tidak boleh lebih pendek dari sisi kiri (pengecualian: <M>S → ε</M> bila S tidak muncul di sisi kanan mana pun).</p>
        <p>Bahasa yang dihasilkan disebut <b>Context Sensitive Language (CSL)</b>. Contoh klasik: <M>L = {"{ aⁿbⁿcⁿ | n ≥ 1 }"}</M>, yang <i>tidak</i> bisa dibuat dengan CFG.</p>
      </Section>

      <Section q="Apa bedanya dengan Regular Grammar dan Context Free Grammar?">
        <Table
          head={["Aspek", "Regular (Tipe 3)", "Context Free (Tipe 2)", "Context Sensitive (Tipe 1)"]}
          rows={[
            ["Bentuk aturan", <M>A → aB | a</M>, <M>A → γ</M>, <M>αAβ → αγβ</M>],
            ["Sisi kiri", "Satu variabel", "Satu variabel", "String (variabel + konteks)"],
            ["Ketergantungan konteks", "Tidak ada", "Tidak ada", "Ada"],
            ["Mesin pengenal", "Finite Automata", "Pushdown Automata", "Linear Bounded Automata"],
            ["Memori", "Tidak ada (hanya state)", "Stack", "Pita sepanjang input"],
            ["Contoh bahasa", <M>a*b*</M>, <M>aⁿbⁿ</M>, <M>aⁿbⁿcⁿ</M>],
          ]}
        />
        <p>Intinya: pada Regular dan CFG, sebuah variabel bisa diganti <i>kapan saja</i> tanpa melihat sekitarnya. Pada CSG, penggantian <i>bergantung konteks</i>, sehingga CSG mampu "mencocokkan" tiga bagian atau lebih secara bersamaan — sesuatu yang tidak mampu dilakukan stack tunggal pada PDA.</p>
      </Section>

      <Section q="Bagaimana aturan produksinya bekerja?">
        <p>Contoh grammar untuk <M>L = {"{ aⁿbⁿcⁿ | n ≥ 1 }"}</M>:</p>
        <Formula>{"1. S  → aSBC | aBC\n2. CB → BC          (menukar posisi, bergantung konteks)\n3. aB → ab\n4. bB → bb\n5. bC → bc\n6. cC → cc"}</Formula>
        <p>Derivasi untuk <M>aabbcc</M> (n = 2):</p>
        <Formula>{"S ⇒ aSBC        (1)\n  ⇒ aaBCBC      (1)\n  ⇒ aaBBCC      (2) CB → BC\n  ⇒ aabBCC      (3) aB → ab\n  ⇒ aabbCC      (4) bB → bb\n  ⇒ aabbcC      (5) bC → bc\n  ⇒ aabbcc      (6) cC → cc"}</Formula>
        <Note title="Perhatikan">
          Aturan <M>bB → bb</M> berarti: B hanya boleh menjadi b <b>jika di kirinya sudah ada b</b>. Itulah "konteks". Panjang string juga tidak pernah berkurang di setiap langkah derivasi.
        </Note>
      </Section>

      <Section q="Pengenalan Linear Bounded Automata (LBA)">
        <p><b>Linear Bounded Automata</b> adalah Mesin Turing nondeterministik yang pitanya <b>dibatasi sepanjang input</b>. Input diapit oleh dua penanda batas, misalnya <M>⟨</M> (kiri) dan <M>⟩</M> (kanan), dan head tidak boleh bergerak melewati penanda tersebut maupun menimpanya.</p>
        <Formula>{"M = (Q, Σ, Γ, δ, q₀, ⟨, ⟩, F)\n\n  ⟨ a a b b c c ⟩\n    ↑ head hanya boleh bergerak di dalam batas"}</Formula>
        <p><b>Teorema (Kuroda, 1964):</b> sebuah bahasa adalah context sensitive jika dan hanya jika diterima oleh suatu LBA. Karena CSG bersifat noncontracting, string yang diturunkan tidak pernah lebih panjang dari hasil akhirnya — jadi ruang sebesar input sudah cukup untuk memeriksanya.</p>
        <p>Cara kerja LBA untuk <M>aⁿbⁿcⁿ</M>: tandai satu <M>a</M> menjadi X, cari <M>b</M> pertama dan tandai Y, cari <M>c</M> pertama dan tandai Z, kembali ke kiri, ulangi. Jika semua simbol tertandai secara seimbang → <b>terima</b>; jika ada yang tersisa → <b>tolak</b>.</p>
        <Note title="Sifat penting">Keanggotaan CSL selalu <b>decidable</b> (bisa diputuskan), karena konfigurasi LBA berhingga jumlahnya.</Note>
      </Section>
      <PrevNext current="/csg" />
    </article>
  );
}
