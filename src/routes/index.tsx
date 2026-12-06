import { createFileRoute } from "@tanstack/react-router";
import {
  Section,
  Formula,
  Note,
  Table,
  M,
  ClassCard,
  meta,
} from "@/components/Materi";
import { VideoPlayer } from "@/components/VideoPlayer";
import { ClassExplorer, GrowthLab, SatLab } from "@/components/InteractiveVisuals";
import { ScrollScene } from "@/components/ScrollScene";

export const Route = createFileRoute("/")({
  head: () =>
    meta(
      "Kompleksitas Komputasi — Pengertian, Cara Mengukur, Kelas P & NP",
      "Penjelasan lengkap kompleksitas komputasi: pengertian, cara mengukurnya, kaitannya dengan bahasa formal dan otomata, serta kelas P, NP, NP-Hard, dan NP-Complete.",
    ),
  component: Index,
});

const sections = [
  { id: "apa-itu", no: "01", label: "Apa itu Kompleksitas Komputasi?" },
  { id: "mengukur", no: "02", label: "Bagaimana cara mengukurnya?" },
  { id: "otomata", no: "03", label: "Kaitannya dengan Bahasa & Otomata" },
  { id: "kelas", no: "04", label: "Kelas P, NP, NP-Hard, NP-Complete" },
  { id: "rangkuman", no: "05", label: "Rangkuman" },
];

const identity = [
  { label: "Nama", value: "Jamil Faiz" },
  { label: "NIM", value: "D121251031" },
  { label: "Kelas", value: "Informatika A" },
];

function Index() {
  return (
    <ScrollScene>
      <header className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-navy px-6 py-12 shadow-lift sm:px-12 sm:py-16">
        <div aria-hidden className="cover-grid pointer-events-none absolute -inset-y-20 inset-x-0 bg-grid opacity-25 mask-soft" />
        <svg aria-hidden="true" viewBox="0 0 260 160" className="cover-circuit pointer-events-none absolute -right-8 top-8 w-60 text-primary-glow opacity-20 sm:right-5 sm:w-80" fill="none" stroke="currentColor">
          <path d="M10 130H70V80H140V30H240M70 80V20H110M140 80H215V130H250" strokeWidth="1.5" />
          <path className="circuit-signal" d="M10 130H70V80H140V30H240" strokeWidth="3" strokeDasharray="10 90" />
          <rect x="62" y="72" width="16" height="16" /><rect x="132" y="72" width="16" height="16" /><rect x="132" y="22" width="16" height="16" /><rect x="207" y="122" width="16" height="16" />
        </svg>

        <div className="relative">
          <p className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-3 py-1 font-mono text-[11px] tracking-wider text-primary-foreground/85 backdrop-blur">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-glow opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary-glow" />
            </span>
            Computational Complexity
          </p>

          <h1 className="mt-5 animate-fade-up text-4xl font-bold leading-[1.05] text-primary-foreground [animation-delay:90ms] sm:text-6xl">
            Kompleksitas
            <br />
            <span className="bg-gradient-to-r from-primary-glow via-primary-foreground to-primary-glow bg-clip-text text-transparent">
              Komputasi
            </span>
          </h1>

          <p className="mt-5 max-w-xl animate-fade-up text-base leading-relaxed text-primary-foreground/75 [animation-delay:180ms] sm:text-lg">
            Seberapa sulit sebuah masalah, bagaimana cara mengukurnya, dan apa hubungannya dengan mesin
            yang membaca bahasa formal.
          </p>

          <dl className="mt-6 flex animate-fade-up flex-wrap gap-x-5 gap-y-2 border-t border-primary-foreground/15 pt-4 [animation-delay:260ms]">
            {identity.map((item) => (
              <div
                key={item.label}
                className="flex min-w-0 flex-col gap-0.5"
              >
                <dt className="font-mono text-[10px] text-primary-foreground/60">
                  {item.label}
                </dt>
                <dd className="font-display text-xs font-medium text-primary-foreground/90">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex animate-fade-up flex-wrap gap-3 [animation-delay:340ms]">
            <a
              href="#apa-itu"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
            >
              Mulai membaca
              <span aria-hidden>↓</span>
            </a>
            <a
              href="#video"
              className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 px-5 py-2.5 text-sm font-semibold text-primary-foreground/90 transition-colors hover:border-primary-glow/60 hover:bg-primary-foreground/10"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
              Tonton video
            </a>
          </div>
        </div>
      </header>

      <nav
        data-scroll-reveal
        aria-label="Bagian halaman"
        className="mb-8 rounded-3xl border border-border/70 bg-paper/80 p-5 shadow-soft backdrop-blur-sm sm:p-6"
      >
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          Bagian dalam halaman ini
        </p>
        <ul data-scroll-group className="grid gap-1.5 sm:grid-cols-2">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-highlight/70"
              >
                <span className="font-mono text-xs text-primary">{s.no}</span>
                <span className="text-sm font-medium text-navy">{s.label}</span>
                <span
                  aria-hidden
                  className="ml-auto text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary"
                >
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <VideoPlayer />

      <Section id="apa-itu" no="01" title="Apa itu Kompleksitas Komputasi?">
        <p>
          Teori kompleksitas komputasi adalah cabang ilmu komputer yang mengelompokkan masalah berdasarkan{" "}
          <b>sumber daya</b> yang dibutuhkan untuk menyelesaikannya — terutama <b>waktu</b> (jumlah langkah)
          dan <b>ruang</b> (jumlah memori). Teori komputabilitas bertanya <i>apakah</i> masalah dapat
          diselesaikan; teori kompleksitas bertanya <i>seberapa efisien</i>.
        </p>
        <p>
          Kompleksitas <b>algoritma</b> menjelaskan biaya suatu cara penyelesaian tertentu. Kompleksitas{" "}
          <b>masalah</b> membahas biaya terbaik yang dapat dicapai oleh algoritma untuk masalah itu.
          Algoritma yang lambat belum membuktikan bahwa masalahnya sulit: mungkin ada algoritma lain yang
          lebih efisien.
        </p>
        <Note title="Contoh sederhana">
          Mencari nama dalam daftar dapat dilakukan dengan memeriksa satu per satu. Jika daftar sudah
          terurut, pencarian biner dapat mempersempit pencarian menjadi separuh pada setiap langkah.
          Masalahnya sama, tetapi biaya algoritmanya berbeda.
        </Note>
      </Section>

      <Section id="mengukur" no="02" title="Bagaimana cara mengukurnya?">
        <p>
          Tentukan ukuran input <M>n</M> terlebih dahulu: jumlah elemen untuk daftar, jumlah simbol untuk
          string, atau panjang representasi biner untuk bilangan. Untuk graf, ukuran input bergantung pada
          jumlah simpul dan sisi serta cara penyimpanannya.
        </p>
        <ul className="list-disc space-y-1.5 pl-6 marker:text-primary">
          <li>
            <b>Time complexity</b> <M>T(n)</M>: jumlah langkah maksimum Mesin Turing untuk input panjang{" "}
            <M>n</M>.
          </li>
          <li>
            <b>Space complexity</b> <M>S(n)</M>: jumlah sel pita maksimum yang dipakai.
          </li>
          <li>
            Dinyatakan dengan <b>notasi asimtotik</b>: <M>O</M> (batas atas), <M>Ω</M> (batas bawah),{" "}
            <M>Θ</M> (batas ketat), biasanya untuk kasus terburuk (<i>worst case</i>).
          </li>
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
        <h3 className="pt-2 text-lg font-semibold text-navy sm:text-xl">Langkah menghitung kompleksitas</h3>
        <ol className="list-decimal space-y-2 pl-6 marker:font-mono marker:text-primary">
          <li>
            Tentukan input dan operasi dasar yang dihitung, misalnya perbandingan atau satu transisi mesin.
          </li>
          <li>
            Hitung frekuensi operasi sebagai fungsi ukuran input. Satu perulangan sepanjang daftar
            membutuhkan sekitar <M>n</M> langkah; dua perulangan penuh bersarang membutuhkan sekitar{" "}
            <M>n²</M> langkah.
          </li>
          <li>Abaikan faktor konstan dan suku yang tumbuh lebih lambat untuk mendapatkan orde asimtotik.</li>
          <li>
            Hitung kebutuhan memori secara terpisah; salinan daftar berukuran <M>n</M> membutuhkan ruang
            tambahan <M>O(n)</M>.
          </li>
        </ol>
        <Formula>{"T(n) = 3n² + 5n + 2 → Θ(n²)\nS(n) = n + 4         → Θ(n)"}</Formula>
        <p>
          <M>O(f(n))</M> menyatakan batas atas, <M>Ω(f(n))</M> batas bawah, dan <M>Θ(f(n))</M> batas atas
          sekaligus bawah. Notasi tersebut berbeda dari pilihan kasus terbaik, rata-rata, atau terburuk:
          masing-masing kasus dapat diberi batas asimtotik.
        </p>
        <p>
          Pengukuran dalam detik dapat membantu eksperimen, tetapi dipengaruhi perangkat keras, bahasa
          pemrograman, dan implementasi. Analisis asimtotik membandingkan pertumbuhan biaya ketika input
          membesar.
        </p>
        <Note title="Polinomial tidak selalu cepat dalam praktik">
          Waktu <M>O(nᵏ)</M> untuk konstanta tetap <M>k</M> disebut polinomial dan secara teoretis dianggap
          tractable. Namun, pangkat atau faktor konstan yang besar tetap bisa mahal. Waktu eksponensial
          seperti <M>O(2ⁿ)</M> tumbuh jauh lebih cepat; menggandakan input dari 10 menjadi 20 menaikkan
          jumlah kemungkinan dari 1.024 menjadi 1.048.576.
        </Note>
        <GrowthLab />
      </Section>

      <Section id="otomata" no="03" title="Bagaimana kaitannya dengan Bahasa Formal & Otomata?">
        <p>
          Teori Bahasa dan Otomata menyediakan objek yang diproses (string dan bahasa), mesin yang
          memprosesnya, serta aturan penerimaan. Kompleksitas menambahkan pertanyaan tentang biaya
          pemrosesan tersebut.
        </p>
        <ul className="list-disc space-y-2 pl-6 marker:text-primary">
          <li>
            <b>Masalah = bahasa.</b> Setiap masalah keputusan (jawaban ya/tidak) dirumuskan sebagai bahasa
            formal: <M>{"PRIME = { ⟨n⟩ | n bilangan prima }"}</M>. Menyelesaikan masalah = memutuskan
            keanggotaan string dalam bahasa.
          </li>
          <li>
            <b>Model ukurnya adalah Mesin Turing.</b> Kelas P dan NP didefinisikan memakai Mesin Turing
            deterministik dan nondeterministik.
          </li>
          <li>
            <b>Hierarki Chomsky punya biaya berbeda:</b> untuk DFA tetap, bahasa regular dikenali dalam{" "}
            <M>O(n)</M>; untuk CFG tetap dalam bentuk normal Chomsky, CFL dengan CYK dalam <M>O(n³)</M>; CSL
            oleh LBA memerlukan ruang linear (kelas NSPACE(n)) dan bisa butuh waktu eksponensial; bahasa RE
            bahkan mungkin tidak decidable.
          </li>
          <li>
            <b>Nondeterminisme</b> yang dipelajari di NFA/PDA menjadi inti pertanyaan terbesar: apakah{" "}
            <M>P = NP</M>?
          </li>
        </ul>
      </Section>

      <Section id="kelas" no="04" title="Kelas masalah: P, NP, NP-Hard, NP-Complete">
        <p>
          Kelas P dan NP berisi <b>masalah keputusan</b>, yaitu masalah dengan jawaban ya atau tidak. Versi
          optimasi menanyakan solusi terbaik dan perlu dibedakan dari versi keputusannya.
        </p>
        <ClassExplorer />
        <div className="grid gap-4 sm:grid-cols-2">
          <ClassCard
            name="P"
            color="bg-primary-glow"
            definition="Dapat diselesaikan oleh Mesin Turing deterministik dalam waktu polinomial."
            example="Cek bilangan prima · jalur termurah"
          />
          <ClassCard
            name="NP"
            color="bg-primary"
            definition="Jawaban 'ya' dapat diverifikasi dalam waktu polinomial jika diberi sertifikat."
            example="SAT · Subset Sum · Hamiltonian Cycle"
          />
          <ClassCard
            name="NP-Hard"
            color="bg-navy-soft"
            definition="Setidaknya sesulit semua masalah di NP; tidak harus anggota NP."
            example="TSP optimasi · Halting Problem"
          />
          <ClassCard
            name="NP-Complete"
            color="bg-gradient-primary"
            definition="Anggota NP sekaligus NP-Hard — masalah 'tersulit' di dalam NP."
            example="SAT · 3-SAT · Vertex Cover · 3-Coloring"
          />
        </div>
        <Table
          head={["Kelas", "Definisi", "Contoh"]}
          rows={[
            [
              <b>P</b>,
              "Dapat diselesaikan oleh Mesin Turing deterministik dalam waktu polinomial.",
              "Cek bilangan prima; apakah ada jalur dengan biaya ≤ K (bobot nonnegatif); keanggotaan CFL untuk grammar tetap",
            ],
            [
              <b>NP</b>,
              "Dapat diselesaikan Mesin Turing nondeterministik dalam waktu polinomial; ekuivalen: jawaban 'ya' dapat diverifikasi dalam waktu polinomial jika diberi sertifikat.",
              "SAT, Subset Sum versi keputusan, Hamiltonian Cycle, Sudoku dengan ukuran yang dapat bertambah",
            ],
            [
              <b>NP-Hard</b>,
              "Setidaknya sesulit semua masalah di NP: setiap masalah NP dapat direduksi ke dalamnya dalam waktu polinomial. Tidak harus anggota NP.",
              "TSP versi optimasi, Halting Problem",
            ],
            [
              <b>NP-Complete</b>,
              "Masalah yang anggota NP sekaligus NP-Hard — masalah 'tersulit' di dalam NP.",
              "SAT (Teorema Cook–Levin), 3-SAT, Vertex Cover, 3-Coloring, TSP versi keputusan",
            ],
          ]}
        />
        <h3 className="pt-2 text-lg font-semibold text-navy sm:text-xl">P: solusi dapat ditemukan secara efisien</h3>
        <p>
          P (Polynomial Time) memuat bahasa yang diputuskan Mesin Turing deterministik dalam waktu
          polinomial. Contohnya, menguji apakah suatu bilangan prima dapat dilakukan dalam waktu polinomial
          terhadap panjang representasi binernya.
        </p>
        <h3 className="pt-2 text-lg font-semibold text-navy sm:text-xl">NP: solusi dapat diperiksa secara efisien</h3>
        <p>
          NP berarti <i>Nondeterministic Polynomial Time</i>, bukan “Non-Polynomial”. Untuk setiap input
          dengan jawaban ya, terdapat sertifikat berukuran polinomial yang dapat diverifikasi secara
          deterministik dalam waktu polinomial.
        </p>
        <p>
          Pada SAT, inputnya adalah rumus Boolean. Sertifikatnya berupa nilai benar atau salah untuk setiap
          variabel. Memeriksa apakah nilai-nilai tersebut membuat rumus benar dapat dilakukan secara
          efisien, walaupun mencoba semua penugasan dapat membutuhkan <M>2ⁿ</M> kemungkinan untuk <M>n</M>{" "}
          variabel.
        </p>
        <SatLab />
        <h3 className="pt-2 text-lg font-semibold text-navy sm:text-xl">
          NP-Hard: setidaknya sesulit semua masalah NP
        </h3>
        <p>
          Masalah H disebut NP-Hard apabila setiap masalah dalam NP dapat direduksi ke H dalam waktu
          polinomial. H tidak harus berada di NP, tidak harus berupa masalah keputusan, dan bahkan dapat
          tidak decidable. Contoh optimasinya adalah mencari tur TSP dengan biaya minimum.
        </p>
        <h3 className="pt-2 text-lg font-semibold text-navy sm:text-xl">
          NP-Complete: berada di NP sekaligus NP-Hard
        </h3>
        <p>
          Masalah NP-Complete memiliki sertifikat yang dapat diperiksa dalam waktu polinomial sekaligus
          cukup sulit untuk mewakili semua masalah NP melalui reduksi. SAT merupakan masalah pertama yang
          dibuktikan NP-Complete melalui Teorema Cook–Levin.
        </p>
        <Note title="Satu masalah, dua versi">
          Pada TSP, “apakah ada tur yang mengunjungi semua kota dan kembali ke awal dengan biaya paling
          banyak K?” adalah versi keputusan yang NP-Complete pada formulasi umum dengan bobot bilangan
          bulat. “Berapa biaya tur termurah?” adalah versi optimasi yang NP-Hard.
        </Note>
        <Formula>{"P ⊆ NP\nNP-Complete = NP ∩ NP-Hard\nP = NP? → Belum diketahui"}</Formula>
        <Note title="Pertanyaan P vs NP">
          Jelas <M>P ⊆ NP</M>, tetapi apakah <M>P = NP</M> belum terbukti dan menjadi salah satu Millennium
          Prize Problems (hadiah US$1 juta). Jika satu saja masalah NP-Complete punya algoritma polinomial,
          maka <i>semua</i> masalah NP dapat diselesaikan secara efisien. Namun, dampak praktis terhadap
          kriptografi bergantung pada algoritma yang ditemukan dan biaya nyatanya; P = NP tidak otomatis
          memberi algoritma cepat yang langsung dapat digunakan.
        </Note>
        <p>
          <b>Reduksi polinomial</b> <M>A ≤ₚ B</M>: mengubah setiap instance A menjadi instance B dalam
          waktu polinomial. Untuk membuktikan masalah baru X NP-Complete: (1) tunjukkan X ∈ NP, (2) reduksi
          masalah NP-Complete yang sudah diketahui (mis. 3-SAT) ke X.
        </p>
        <Note title="Arah reduksi harus tepat">
          Untuk membuktikan X sulit, reduksikan masalah sulit yang sudah diketahui <b>ke X</b>, bukan
          sebaliknya. Jika X dapat diselesaikan secara efisien, reduksi tersebut akan membuat masalah asal
          dapat diselesaikan secara efisien juga.
        </Note>
      </Section>

      <Section id="rangkuman" no="05" title="Rangkuman">
        <p>
          Kompleksitas komputasi mengukur waktu dan ruang berdasarkan ukuran input. Bahasa formal
          merumuskan masalah keputusan, sedangkan otomata dan Mesin Turing menjadi model pemrosesannya. P
          berisi masalah yang dapat diselesaikan secara efisien; NP berisi masalah yang jawaban ya-nya dapat
          diverifikasi secara efisien; NP-Hard setidaknya sesulit seluruh NP; dan NP-Complete adalah irisan
          NP dengan NP-Hard.
        </p>
        <p>
          Hal penting yang perlu diingat: <b>semua masalah P juga ada di NP</b>, tetapi belum diketahui
          apakah semua masalah NP ada di P. Belum adanya algoritma cepat bukan bukti bahwa algoritma seperti
          itu mustahil.
        </p>
      </Section>
    </ScrollScene>
  );
}
