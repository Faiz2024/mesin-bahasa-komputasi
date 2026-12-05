import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Section, Formula, Note, Table, M, PrevNext, meta } from "@/components/Materi";

export const Route = createFileRoute("/turing")({
  head: () => meta("Mesin Turing — Teori Bahasa & Otomata", "Pengertian Mesin Turing, cara kerja, perbedaan decidable dan recognizable, serta Turing Test."),
  component: Page,
});

function Page() {
  return (
    <article>
      <PageHeader no="02" title="Turing Machine" lead="Model matematis komputer paling sederhana yang mampu menjalankan algoritma apa pun." />

      <Section q="Apa itu Mesin Turing dan mengapa penting dalam IT?">
        <p>Mesin Turing diperkenalkan oleh <b>Alan Turing</b> pada tahun 1936. Mesin ini terdiri dari pita tak hingga yang dibagi menjadi sel, sebuah <i>head</i> baca-tulis yang dapat bergerak ke kiri/kanan, dan sekumpulan state dengan fungsi transisi. Secara formal:</p>
        <Formula>{"M = (Q, Σ, Γ, δ, q₀, B, F)\n\nQ  : himpunan state          Γ : alfabet pita (Σ ⊂ Γ)\nΣ  : alfabet input           B : simbol kosong (blank)\nq₀ : state awal              F : state penerima\nδ  : Q × Γ → Q × Γ × {L, R}"}</Formula>
        <p><b>Pentingnya dalam IT:</b></p>
        <ul className="list-disc pl-6 space-y-1">
          <li><b>Definisi "algoritma"</b> — Tesis Church–Turing: semua yang dapat dihitung secara mekanis dapat dihitung oleh Mesin Turing.</li>
          <li><b>Dasar komputer modern</b> — konsep <i>Universal Turing Machine</i> (mesin yang menjalankan mesin lain dari deskripsinya) menginspirasi arsitektur von Neumann: program disimpan sebagai data.</li>
          <li><b>Batas komputasi</b> — membuktikan ada masalah yang tidak dapat diselesaikan komputer, misalnya <i>Halting Problem</i>.</li>
          <li><b>Turing-complete</b> — ukuran kekuatan bahasa pemrograman (Python, C, Java semuanya Turing-complete).</li>
          <li><b>Dasar teori kompleksitas</b> — waktu & ruang diukur dari langkah dan sel pita Mesin Turing.</li>
        </ul>
      </Section>

      <Section q="Bagaimana cara kerjanya?">
        <ol className="list-decimal pl-6 space-y-1">
          <li>Input ditulis di pita, sisanya berisi blank <M>B</M>. Head berada di simbol paling kiri, state = <M>q₀</M>.</li>
          <li>Setiap langkah: baca simbol di bawah head, lihat state sekarang, lalu sesuai <M>δ</M> — <b>tulis</b> simbol baru, <b>gerak</b> L/R, <b>pindah</b> state.</li>
          <li>Mesin berhenti saat masuk state accept/reject, atau tidak ada transisi yang berlaku.</li>
        </ol>
        <p>Contoh: mesin untuk <M>{"L = { 0ⁿ1ⁿ | n ≥ 1 }"}</M></p>
        <Table
          head={["State", "Baca", "Tulis", "Gerak", "Ke", "Arti"]}
          rows={[
            [<M>q0</M>, "0", "X", "R", <M>q1</M>, "Tandai 0"],
            [<M>q1</M>, "0 / Y", "sama", "R", <M>q1</M>, "Lewati ke kanan"],
            [<M>q1</M>, "1", "Y", "L", <M>q2</M>, "Tandai 1 pasangannya"],
            [<M>q2</M>, "0 / Y", "sama", "L", <M>q2</M>, "Kembali ke kiri"],
            [<M>q2</M>, "X", "X", "R", <M>q0</M>, "Ulangi"],
            [<M>q0</M>, "Y", "Y", "R", <M>q3</M>, "Semua 0 sudah ditandai"],
            [<M>q3</M>, "Y", "Y", "R", <M>q3</M>, "Cek sisa"],
            [<M>q3</M>, "B", "B", "R", <M>q_acc</M>, "Terima"],
          ]}
        />
        <Formula>{"q0: [0]0 1 1   →  X[0]1 1   →  X 0[1]1  →  X[0]Y 1\n→ [X]0 Y 1  →  X[0]Y 1  →  X X[Y]1  →  X X Y[1]\n→ X X[Y]Y  →  ...  →  X X Y Y[B]  →  ACCEPT"}</Formula>
      </Section>

      <Section q="Apa bedanya output decidable dan recognizable (recursively enumerable)?">
        <p>Ketika Mesin Turing dijalankan pada input <M>w</M>, ada tiga kemungkinan: <b>accept</b>, <b>reject</b>, atau <b>loop</b> (tidak pernah berhenti).</p>
        <Table
          head={["", "Decidable (Recursive)", "Recognizable (Recursively Enumerable)"]}
          rows={[
            ["w ∈ L", "Berhenti & terima", "Berhenti & terima"],
            ["w ∉ L", "Berhenti & tolak", "Tolak ATAU loop selamanya"],
            ["Mesin", "Decider — selalu berhenti", "Recognizer — mungkin tidak berhenti"],
            ["Contoh", <span><M>aⁿbⁿcⁿ</M>, semua CSL, "apakah n prima?"</span>, "Halting Problem (A_TM)"],
          ]}
        />
        <p>Setiap bahasa decidable pasti recognizable, tetapi tidak sebaliknya: <M>{"Decidable ⊂ RE"}</M>.</p>
        <Note title="Halting Problem">
          <M>{"HALT = { ⟨M, w⟩ | M berhenti pada input w }"}</M> bersifat <b>recognizable</b> (cukup simulasikan M; bila berhenti, terima), tetapi <b>tidak decidable</b> — Turing membuktikan tidak ada mesin yang selalu bisa menjawab "ya/tidak" untuk semua pasangan. Bahasa L decidable ⇔ L dan komplemennya sama-sama recognizable.
        </Note>
      </Section>

      <Section q="Apa itu Turing Test?">
        <p><b>Turing Test</b> diusulkan Alan Turing dalam makalah <i>"Computing Machinery and Intelligence"</i> (1950) sebagai jawaban atas pertanyaan "Bisakah mesin berpikir?". Ia menggantinya dengan <i>Imitation Game</i>:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Seorang <b>penguji (interrogator)</b> bercakap-cakap lewat teks dengan dua pihak tersembunyi: seorang manusia dan sebuah mesin.</li>
          <li>Penguji harus menentukan mana yang manusia dan mana yang mesin.</li>
          <li>Jika penguji tidak dapat membedakannya secara konsisten, mesin dianggap <b>lulus</b> dan menunjukkan perilaku cerdas.</li>
        </ul>
        <Note title="Hubungan dengan Mesin Turing">
          Keduanya karya Alan Turing, tetapi berbeda: Mesin Turing adalah model <b>komputasi</b> (apa yang bisa dihitung), sedangkan Turing Test adalah ukuran <b>kecerdasan buatan</b> (apakah perilaku mesin tak terbedakan dari manusia). Kritik terkenal: argumen <i>Chinese Room</i> (John Searle) — meniru percakapan belum tentu berarti memahami.
        </Note>
      </Section>
      <PrevNext current="/turing" />
    </article>
  );
}
