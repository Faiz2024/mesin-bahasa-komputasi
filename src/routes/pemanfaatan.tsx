import { createFileRoute } from "@tanstack/react-router";
import { Code2, Cpu, Network, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { Formula, M, Note, Table, meta } from "@/components/Materi";
import { ScrollScene } from "@/components/ScrollScene";

export const Route = createFileRoute("/pemanfaatan")({
  head: () => {
    const page = meta("Pemanfaatan Teori Bahasa Formal & Otomata | Jamil Faiz", "Penerapan bahasa formal dan otomata pada compiler, bahasa pemrograman, format data, sirkuit digital, protokol jaringan, keamanan, dan verifikasi sistem.");
    return { meta: [...page.meta, { name: "robots", content: "noindex, nofollow" }] };
  },
  component: PemanfaatanPage,
});

function LessonSection({ id, no, title, children }: { id: string; no: string; title: string; children: ReactNode }) {
  return <section id={id} className="scroll-mt-24 border-t border-border py-8 sm:py-10"><div data-scroll-reveal className="mb-5 flex items-baseline gap-3"><span className="font-mono text-sm text-primary">{no}</span><h2 className="text-2xl font-bold text-navy">{title}</h2></div><div data-scroll-group className="space-y-4 text-base leading-relaxed">{children}</div></section>;
}

const applications = [
  { icon: Code2, label: "Compiler", detail: "Token & sintaksis" },
  { icon: Cpu, label: "Sirkuit", detail: "Keadaan digital" },
  { icon: Network, label: "Jaringan", detail: "Protokol koneksi" },
  { icon: ShieldCheck, label: "Keamanan", detail: "Validasi & verifikasi" },
];

function PemanfaatanPage() {
  return <ScrollScene>
    <header className="pb-8 pt-3 sm:pb-10">
      <p className="font-mono text-xs uppercase text-primary">Aplikasi Komputasi & Rekayasa Sistem</p>
      <h1 className="mt-4 text-4xl font-bold leading-tight text-navy sm:text-5xl">Pemanfaatan Teori Bahasa Formal & Otomata</h1>
      <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">Bagaimana aturan bahasa, keadaan, dan model komputasi bekerja di balik perangkat lunak serta sistem yang digunakan sehari-hari.</p>
      <p className="mt-5 text-xs text-muted-foreground">Jamil Faiz <span aria-hidden>·</span> D121251031 <span aria-hidden>·</span> Informatika A</p>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4" data-scroll-group>
        {applications.map(({ icon: Icon, label, detail }) => <div key={label} className="rounded-2xl border border-border bg-paper p-4 shadow-soft"><Icon aria-hidden className="size-6 text-primary" /><p className="mt-3 font-display font-semibold text-navy">{label}</p><p className="mt-1 text-xs text-muted-foreground">{detail}</p></div>)}
      </div>
    </header>

    <LessonSection id="compiler" no="01" title="Compiler dan interpreter">
      <p>Compiler dan interpreter perlu memahami program yang pada awalnya hanya berupa deretan karakter. Teori bahasa formal membagi pekerjaan ini menjadi tahapan yang jelas, sehingga struktur program dapat dikenali sebelum dijalankan atau diterjemahkan.</p>
      <Formula label="alur pemrosesan">{"Kode sumber → analisis leksikal → token → analisis sintaksis → pohon sintaksis\nPohon sintaksis → analisis semantik → representasi antara → kode target / eksekusi"}</Formula>
      <Table head={["Tahap", "Model yang membantu", "Pekerjaan"]} rows={[["Analisis leksikal", "Regular expression, DFA/NFA", "Mengelompokkan karakter menjadi identifier, angka, kata kunci, dan operator."], ["Analisis sintaksis", "CFG, PDA, parser LL/LR", "Menyusun token menjadi struktur bersarang seperti ekspresi, fungsi, dan blok program."], ["Analisis semantik", "Aturan tambahan di luar CFG", "Memeriksa tipe, deklarasi variabel, dan batasan makna yang tidak cukup dinyatakan oleh grammar."]]} />
      <p>Contohnya, ekspresi <M>total = harga * 2</M> dipecah menjadi token oleh lexer. Parser kemudian mengenali bentuk penugasan dan membangun pohon yang menempatkan perkalian sebagai bagian dari ruas kanan.</p>
      <Note title="Mengapa modelnya berbeda?">Regular expression efisien untuk pola token, sedangkan CFG dibutuhkan untuk struktur bersarang. Satu model tidak harus menangani seluruh aturan bahasa pemrograman.</Note>
    </LessonSection>

    <LessonSection id="bahasa-format" no="02" title="Desain bahasa dan format data">
      <p>Desainer bahasa menggunakan notasi seperti <b>BNF</b> atau <b>EBNF</b> untuk menuliskan bentuk program secara tidak ambigu. Spesifikasi ini menjadi acuan bersama bagi pembuat compiler, editor, formatter, dan pembaca dokumentasi.</p>
      <Formula label="contoh EBNF">{"assignment  = identifier, \"=\", expression, \";\" ;\nexpression  = term, { (\"+\" | \"-\"), term } ;\nterm        = factor, { (\"*\" | \"/\"), factor } ;"}</Formula>
      <p>Prinsip yang sama dipakai pada format data. Parser JSON atau XML menggunakan aturan grammar dan stack untuk membaca objek, array, atau elemen yang saling bersarang. Regular expression juga banyak digunakan untuk mencari pola sederhana pada teks dan berkas log.</p>
      <p>Editor kode memanfaatkan hasil analisis tersebut untuk pewarnaan sintaksis, pelengkapan otomatis, pencocokan tanda kurung, dan pesan kesalahan yang menunjukkan lokasi struktur yang tidak sesuai.</p>
      <Note title="Pilih alat sesuai kebutuhan">Pola token sederhana cocok untuk regular expression. Struktur bersarang memerlukan grammar bebas konteks; kecocokan tipe atau makna tetap memerlukan pemeriksaan tambahan.</Note>
    </LessonSection>

    <LessonSection id="sirkuit" no="03" title="Sirkuit digital dan sistem kendali">
      <p><b>Finite State Machine (FSM)</b> memodelkan sistem yang berpindah keadaan berdasarkan input. Model ini sesuai untuk perangkat digital karena keadaan dapat direpresentasikan oleh flip-flop, sedangkan logika kombinasional menentukan keadaan berikutnya dan keluaran.</p>
      <Table head={["Komponen FSM", "Contoh pada pengendali lampu lalu lintas"]} rows={[["Himpunan keadaan", "Merah, hijau, kuning"], ["Input", "Sinyal pewaktu atau sensor kendaraan"], ["Fungsi transisi", "Hijau → kuning → merah → hijau"], ["Keluaran", "Lampu mana yang menyala pada setiap keadaan"]]} />
      <p>Pada mesin <b>Moore</b>, keluaran bergantung pada keadaan saat ini. Pada mesin <b>Mealy</b>, keluaran bergantung pada keadaan dan input. Keduanya digunakan dalam perancangan pengendali, pembaca protokol, dan logika sekuensial.</p>
      <p>Di luar perangkat keras, pola keadaan yang sama muncul pada mesin penjual otomatis, lift, menu perangkat, alur permainan, dan antarmuka yang harus merespons aksi pengguna secara berurutan.</p>
    </LessonSection>

    <LessonSection id="jaringan" no="04" title="Protokol jaringan dan komunikasi">
      <p>Protokol komunikasi menetapkan pesan apa yang boleh dikirim dan bagaimana urutannya. Sisi pengirim dan penerima dapat dimodelkan sebagai otomata: setiap keadaan menyimpan tahap komunikasi, sedangkan paket, respons, atau timeout menjadi input transisi.</p>
      <Formula label="gambaran pembentukan koneksi TCP">{"Client: CLOSED ── kirim SYN ──> SYN_SENT\nServer: LISTEN ── terima SYN, kirim SYN+ACK ──> SYN_RECEIVED\nKedua sisi ── ACK diterima ──> ESTABLISHED"}</Formula>
      <p>Model keadaan membantu menjelaskan mengapa paket tertentu diabaikan pada tahap tertentu, bagaimana koneksi dibentuk dan ditutup, serta apa yang terjadi ketika respons tidak datang. Implementasi nyata tetap memerlukan nomor urut, buffer, timer, dan penanganan kesalahan.</p>
      <p>Pada lapisan data, grammar dan automata juga membantu membaca header serta memeriksa format pesan. Pemisahan antara struktur pesan dan keadaan koneksi membuat implementasi protokol lebih mudah diuji.</p>
    </LessonSection>

    <LessonSection id="keamanan-verifikasi" no="05" title="Keamanan dan verifikasi sistem">
      <h3 className="text-lg font-semibold text-navy">Validasi input dan keamanan</h3>
      <p>Bahasa formal membantu mendefinisikan input yang sah secara tepat. Parser yang sesuai grammar dapat menolak struktur tidak valid sebelum data diproses. Namun, regular expression yang kompleks dapat mengalami <b>catastrophic backtracking</b> dan dimanfaatkan untuk serangan ReDoS; pola perlu dirancang dan diuji dengan input berbahaya.</p>
      <p>Model keadaan juga membantu memeriksa alur autentikasi, sesi, dan izin: sebuah aksi hanya boleh terjadi dari keadaan yang sesuai. Validasi sintaksis saja tidak cukup, karena data yang benar bentuknya belum tentu aman atau berhak digunakan.</p>
      <h3 className="text-lg font-semibold text-navy">Verifikasi perangkat lunak dan perangkat keras</h3>
      <p><b>Model checking</b> merepresentasikan sistem sebagai himpunan keadaan dan transisi, lalu memeriksa properti seperti “dua proses tidak berada di wilayah kritis bersamaan” atau “setiap permintaan akhirnya memperoleh respons”. Pendekatan ini penting untuk protokol, pengendali, dan sistem kritis.</p>
      <Table head={["Model", "Pemanfaatan"]} rows={[["Finite automata", "Lexer, protokol, pengendali, pencocokan pola"], ["Pushdown automata & CFG", "Parser dan struktur program bersarang"], ["Mesin Turing", "Batas teoritis komputasi dan analisis keputusan masalah"], ["Kompleksitas komputasi", "Memperkirakan biaya algoritma dan kelayakan verifikasi"]]} />
      <Note title="Batas yang tetap perlu diperhatikan">Model yang lebih kuat tidak selalu membuat semua pertanyaan dapat diselesaikan. Masalah seperti keputusan berhentinya program sembarang tidak dapat dijawab secara umum, sedangkan pemeriksaan keadaan berskala besar dapat menghadapi ledakan jumlah keadaan.</Note>
      <p>Teori bahasa formal dan otomata bukan hanya konsep abstrak: teori ini menyediakan bahasa yang tepat untuk merancang, mengimplementasikan, menguji, dan memahami batas sistem komputasi.</p>
    </LessonSection>
  </ScrollScene>;
}
