import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Section, Formula, Note, Table, M, PrevNext, meta } from "@/components/Materi";

export const Route = createFileRoute("/unrestricted")({
  head: () => meta("Unrestricted Grammar — Teori Bahasa & Otomata", "Pengertian Unrestricted Grammar (Tipe-0), perbandingan hierarki Chomsky, aturan produksi, dan Mesin Turing sebagai pengenalnya."),
  component: Page,
});

function Page() {
  return (
    <article>
      <PageHeader no="01" title="Unrestricted Grammar" lead="Tata bahasa Tipe-0: kelas tata bahasa paling umum dan paling kuat dalam hierarki Chomsky." />

      <Section q="Apa itu Unrestricted Grammar?">
        <p>Unrestricted Grammar (disebut juga <i>Phrase Structure Grammar</i> atau tata bahasa Tipe-0) adalah tata bahasa <M>G = (V, T, P, S)</M> yang aturan produksinya hampir tanpa batasan:</p>
        <Formula>{"α → β\n\nα ∈ (V ∪ T)⁺ dan memuat minimal satu variabel\nβ ∈ (V ∪ T)*   (boleh kosong / ε)"}</Formula>
        <p>Satu-satunya syarat: sisi kiri tidak boleh kosong (dan biasanya mengandung variabel). Sisi kanan boleh lebih pendek, bahkan ε. Bahasa yang dihasilkan disebut <b>Recursively Enumerable Language (RE)</b>.</p>
      </Section>

      <Section q="Apa bedanya dengan 3 grammar lainnya (Klasifikasi Chomsky)?">
        <Table
          head={["Tipe", "Grammar", "Batasan aturan", "Bahasa", "Automata"]}
          rows={[
            ["0", "Unrestricted", <M>α → β</M>, "Recursively Enumerable", "Mesin Turing"],
            ["1", "Context Sensitive", <span><M>α → β</M>, |α| ≤ |β|</span>, "Context Sensitive", "LBA"],
            ["2", "Context Free", <M>A → γ</M>, "Context Free", "Pushdown Automata"],
            ["3", "Regular", <M>A → aB | a</M>, "Regular", "Finite Automata"],
          ]}
        />
        <p>Semakin kecil nomor tipenya, semakin <b>longgar</b> aturannya dan semakin <b>luas</b> bahasa yang bisa dihasilkan. Perbedaan kunci Tipe-0 dengan Tipe-1 adalah diizinkannya aturan yang <b>memperpendek</b> string (contracting), misalnya <M>AB → ε</M>. Akibatnya, keanggotaan bahasa Tipe-0 secara umum <b>tidak decidable</b>.</p>
      </Section>

      <Section q="Bagaimana aturan produksinya bekerja?">
        <p>Derivasi tetap dilakukan dengan mencari substring yang cocok dengan sisi kiri suatu aturan lalu menggantinya dengan sisi kanan. Bedanya, kini string bisa memendek. Contoh grammar untuk <M>{"L = { a^(2ⁿ) | n ≥ 0 }"}</M> (banyaknya a adalah 1, 2, 4, 8, …):</p>
        <Formula>{"S  → [A]\n[  → [D | ε        (D = penanda penggandaan)\nDA → AAD           (D menggandakan setiap A)\nD] → ]\nA  → a\n]  → ε"}</Formula>
        <p>Derivasi <M>aaaa</M>:</p>
        <Formula>{"S ⇒ [A] ⇒ [DA] ⇒ [AAD] ⇒ [AA]\n  ⇒ [DAA] ⇒ [AADA] ⇒ [AAAAD] ⇒ [AAAA]\n  ⇒ AAAA]  ([ → ε)\n  ⇒ AAAA   (] → ε)\n  ⇒ aaaa"}</Formula>
        <Note title="Lihat">Aturan <M>[ → ε</M>, <M>D] → ]</M>, dan <M>] → ε</M> memperpendek string — ini tidak diizinkan pada CSG.</Note>
      </Section>

      <Section q="Apakah ada mesin (automata) yang mengenali bahasa ini? Bagaimana cara kerjanya?">
        <p><b>Ada — Mesin Turing.</b> Sebuah bahasa dihasilkan oleh Unrestricted Grammar <b>jika dan hanya jika</b> bahasa itu diterima (dikenali) oleh suatu Mesin Turing.</p>
        <p><b>Grammar → Mesin Turing:</b> Mesin Turing (nondeterministik) menulis <M>S</M> di pita kedua, lalu berulang kali memilih aturan dan posisi secara nondeterministik untuk menerapkan derivasi. Setelah tiap langkah, string hasil dibandingkan dengan input <M>w</M>. Jika sama → terima.</p>
        <p><b>Mesin Turing → Grammar:</b> konfigurasi mesin (isi pita + state + posisi head) dikodekan sebagai string, dan setiap transisi <M>δ</M> diubah menjadi aturan produksi yang mensimulasikan perubahan konfigurasi.</p>
        <Formula>{"Input w  →  [ Mesin Turing ]  →  Terima (halt di q_accept)  bila w ∈ L\n                              →  Tolak  ATAU  berjalan selamanya   bila w ∉ L"}</Formula>
        <Note title="Konsekuensi">Karena mesin bisa tidak pernah berhenti untuk string yang bukan anggota, bahasa Tipe-0 disebut <b>recognizable</b>, bukan selalu <b>decidable</b>. Detailnya ada di materi Mesin Turing.</Note>
      </Section>
      <PrevNext current="/unrestricted" />
    </article>
  );
}
