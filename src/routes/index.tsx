import { createFileRoute } from "@tanstack/react-router";
import { Section, Formula, Note, Table, M, meta } from "@/components/Materi";
import { VideoPlayer } from "@/components/VideoPlayer";

export const Route = createFileRoute("/")({
  head: () => meta("Kompleksitas Komputasi — Teori Bahasa & Otomata", "Pengertian kompleksitas komputasi, cara mengukurnya, kaitannya dengan otomata, serta kelas P, NP, NP-Hard, dan NP-Complete."),
  component: Index,
});

function Index() {
  return (
    <article>
      <header className="mb-10 border-b border-border pb-8">
        <p className="font-mono text-xs text-primary">Tugas · Teori Bahasa dan Otomata</p>
        <h1 className="mt-4 text-4xl sm:text-5xl font-bold text-navy">Kompleksitas <span className="text-gradient">Komputasi</span></h1>
        <p className="mt-4 text-lg text-muted-foreground">Computational Complexity — mengukur sumber daya yang dibutuhkan untuk menyelesaikan sebuah masalah.</p>
        <dl className="mt-6 grid gap-4 sm:grid-cols-3 text-sm">
          <div><dt className="text-muted-foreground">Nama</dt><dd className="mt-1 font-semibold">Jamil Faiz</dd></div>
          <div><dt className="text-muted-foreground">NIM</dt><dd className="mt-1 font-mono">D121251031</dd></div>
          <div><dt className="text-muted-foreground">Kelas</dt><dd className="mt-1 font-semibold">Informatika A</dd></div>
        </dl>
      </header>

      <VideoPlayer />

      <Section q="Apa itu Kompleksitas Komputasi?">
        <p>Teori kompleksitas komputasi adalah cabang ilmu komputer yang mengelompokkan masalah berdasarkan <b>sumber daya</b> yang dibutuhkan untuk menyelesaikannya — terutama <b>waktu</b> (jumlah langkah) dan <b>ruang</b> (jumlah memori). Teori komputabilitas bertanya <i>apakah</i> masalah dapat diselesaikan; teori kompleksitas bertanya <i>seberapa efisien</i>.</p>
        <p>Kompleksitas <b>algoritma</b> menjelaskan biaya suatu cara penyelesaian tertentu. Kompleksitas <b>masalah</b> membahas biaya terbaik yang dapat dicapai oleh algoritma untuk masalah itu. Algoritma yang lambat belum membuktikan bahwa masalahnya sulit: mungkin ada algoritma lain yang lebih efisien.</p>
        <Note title="Contoh sederhana">Mencari nama dalam daftar dapat dilakukan dengan memeriksa satu per satu. Jika daftar sudah terurut, pencarian biner dapat mempersempit pencarian menjadi separuh pada setiap langkah. Masalahnya sama, tetapi biaya algoritmanya berbeda.</Note>
      </Section>

      <Section q="Bagaimana cara mengukurnya?">
        <p>Tentukan ukuran input <M>n</M> terlebih dahulu: jumlah elemen untuk daftar, jumlah simbol untuk string, atau panjang representasi biner untuk bilangan. Untuk graf, ukuran input bergantung pada jumlah simpul dan sisi serta cara penyimpanannya.</p>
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
        <h3 className="text-xl font-semibold text-navy">Langkah menghitung kompleksitas</h3>
        <ol className="list-decimal pl-6 space-y-2">
          <li>Tentukan input dan operasi dasar yang dihitung, misalnya perbandingan atau satu transisi mesin.</li>
          <li>Hitung frekuensi operasi sebagai fungsi ukuran input. Satu perulangan sepanjang daftar membutuhkan sekitar <M>n</M> langkah; dua perulangan penuh bersarang membutuhkan sekitar <M>n²</M> langkah.</li>
          <li>Abaikan faktor konstan dan suku yang tumbuh lebih lambat untuk mendapatkan orde asimtotik.</li>
          <li>Hitung kebutuhan memori secara terpisah; salinan daftar berukuran <M>n</M> membutuhkan ruang tambahan <M>O(n)</M>.</li>
        </ol>
        <Formula>{"T(n) = 3n² + 5n + 2 → Θ(n²)\nS(n) = n + 4         → Θ(n)"}</Formula>
        <p><M>O(f(n))</M> menyatakan batas atas, <M>Ω(f(n))</M> batas bawah, dan <M>Θ(f(n))</M> batas atas sekaligus bawah. Notasi tersebut berbeda dari pilihan kasus terbaik, rata-rata, atau terburuk: masing-masing kasus dapat diberi batas asimtotik.</p>
        <p>Pengukuran dalam detik dapat membantu eksperimen, tetapi dipengaruhi perangkat keras, bahasa pemrograman, dan implementasi. Analisis asimtotik membandingkan pertumbuhan biaya ketika input membesar.</p>
        <Note title="Polinomial tidak selalu cepat dalam praktik">Waktu <M>O(nᵏ)</M> untuk konstanta tetap <M>k</M> disebut polinomial dan secara teoretis dianggap tractable. Namun, pangkat atau faktor konstan yang besar tetap bisa mahal. Waktu eksponensial seperti <M>O(2ⁿ)</M> tumbuh jauh lebih cepat; menggandakan input dari 10 menjadi 20 menaikkan jumlah kemungkinan dari 1.024 menjadi 1.048.576.</Note>
      </Section>

      <Section q="Bagaimana kaitannya dengan Teori Bahasa dan Otomata?">
        <p>Teori Bahasa dan Otomata menyediakan objek yang diproses (string dan bahasa), mesin yang memprosesnya, serta aturan penerimaan. Kompleksitas menambahkan pertanyaan tentang biaya pemrosesan tersebut.</p>
        <ul className="list-disc pl-6 space-y-2">
          <li><b>Masalah = bahasa.</b> Setiap masalah keputusan (jawaban ya/tidak) dirumuskan sebagai bahasa formal: <M>{"PRIME = { ⟨n⟩ | n bilangan prima }"}</M>. Menyelesaikan masalah = memutuskan keanggotaan string dalam bahasa.</li>
          <li><b>Model ukurnya adalah Mesin Turing.</b> Kelas P dan NP didefinisikan memakai Mesin Turing deterministik dan nondeterministik.</li>
          <li><b>Hierarki Chomsky punya biaya berbeda:</b> untuk DFA tetap, bahasa regular dikenali dalam <M>O(n)</M>; untuk CFG tetap dalam bentuk normal Chomsky, CFL dengan CYK dalam <M>O(n³)</M>; CSL oleh LBA memerlukan ruang linear (kelas NSPACE(n)) dan bisa butuh waktu eksponensial; bahasa RE bahkan mungkin tidak decidable.</li>
          <li><b>Nondeterminisme</b> yang dipelajari di NFA/PDA menjadi inti pertanyaan terbesar: apakah <M>P = NP</M>?</li>
        </ul>
      </Section>

      <Section q="Kelas masalah: P, NP, NP-Hard, NP-Complete">
        <p>Kelas P dan NP berisi <b>masalah keputusan</b>, yaitu masalah dengan jawaban ya atau tidak. Versi optimasi menanyakan solusi terbaik dan perlu dibedakan dari versi keputusannya.</p>
        <Table
          head={["Kelas", "Definisi", "Contoh"]}
          rows={[
            [<b>P</b>, "Dapat diselesaikan oleh Mesin Turing deterministik dalam waktu polinomial.", "Cek bilangan prima; apakah ada jalur dengan biaya ≤ K (bobot nonnegatif); keanggotaan CFL untuk grammar tetap"],
            [<b>NP</b>, "Dapat diselesaikan Mesin Turing nondeterministik dalam waktu polinomial; ekuivalen: jawaban 'ya' dapat diverifikasi dalam waktu polinomial jika diberi sertifikat.", "SAT, Subset Sum versi keputusan, Hamiltonian Cycle, Sudoku dengan ukuran yang dapat bertambah"],
            [<b>NP-Hard</b>, "Setidaknya sesulit semua masalah di NP: setiap masalah NP dapat direduksi ke dalamnya dalam waktu polinomial. Tidak harus anggota NP.", "TSP versi optimasi, Halting Problem"],
            [<b>NP-Complete</b>, "Masalah yang anggota NP sekaligus NP-Hard — masalah 'tersulit' di dalam NP.", "SAT (Teorema Cook–Levin), 3-SAT, Vertex Cover, 3-Coloring, TSP versi keputusan"],
          ]}
        />
        <h3 className="text-xl font-semibold text-navy">P: solusi dapat ditemukan secara efisien</h3>
        <p>P (Polynomial Time) memuat bahasa yang diputuskan Mesin Turing deterministik dalam waktu polinomial. Contohnya, menguji apakah suatu bilangan prima dapat dilakukan dalam waktu polinomial terhadap panjang representasi binernya.</p>
        <h3 className="text-xl font-semibold text-navy">NP: solusi dapat diperiksa secara efisien</h3>
        <p>NP berarti <i>Nondeterministic Polynomial Time</i>, bukan “Non-Polynomial”. Untuk setiap input dengan jawaban ya, terdapat sertifikat berukuran polinomial yang dapat diverifikasi secara deterministik dalam waktu polinomial.</p>
        <p>Pada SAT, inputnya adalah rumus Boolean. Sertifikatnya berupa nilai benar atau salah untuk setiap variabel. Memeriksa apakah nilai-nilai tersebut membuat rumus benar dapat dilakukan secara efisien, walaupun mencoba semua penugasan dapat membutuhkan <M>2ⁿ</M> kemungkinan untuk <M>n</M> variabel.</p>
        <h3 className="text-xl font-semibold text-navy">NP-Hard: setidaknya sesulit semua masalah NP</h3>
        <p>Masalah H disebut NP-Hard apabila setiap masalah dalam NP dapat direduksi ke H dalam waktu polinomial. H tidak harus berada di NP, tidak harus berupa masalah keputusan, dan bahkan dapat tidak decidable. Contoh optimasinya adalah mencari tur TSP dengan biaya minimum.</p>
        <h3 className="text-xl font-semibold text-navy">NP-Complete: berada di NP sekaligus NP-Hard</h3>
        <p>Masalah NP-Complete memiliki sertifikat yang dapat diperiksa dalam waktu polinomial sekaligus cukup sulit untuk mewakili semua masalah NP melalui reduksi. SAT merupakan masalah pertama yang dibuktikan NP-Complete melalui Teorema Cook–Levin.</p>
        <Note title="Satu masalah, dua versi">Pada TSP, “apakah ada tur yang mengunjungi semua kota dan kembali ke awal dengan biaya paling banyak K?” adalah versi keputusan yang NP-Complete pada formulasi umum dengan bobot bilangan bulat. “Berapa biaya tur termurah?” adalah versi optimasi yang NP-Hard.</Note>
        <Formula>{"P ⊆ NP\nNP-Complete = NP ∩ NP-Hard\nP = NP? → Belum diketahui"}</Formula>
        <Note title="Pertanyaan P vs NP">
          Jelas <M>P ⊆ NP</M>, tetapi apakah <M>P = NP</M> belum terbukti dan menjadi salah satu Millennium Prize Problems (hadiah US$1 juta). Jika satu saja masalah NP-Complete punya algoritma polinomial, maka <i>semua</i> masalah NP dapat diselesaikan secara efisien. Namun, dampak praktis terhadap kriptografi bergantung pada algoritma yang ditemukan dan biaya nyatanya; P = NP tidak otomatis memberi algoritma cepat yang langsung dapat digunakan.
        </Note>
        <p><b>Reduksi polinomial</b> <M>A ≤ₚ B</M>: mengubah setiap instance A menjadi instance B dalam waktu polinomial. Untuk membuktikan masalah baru X NP-Complete: (1) tunjukkan X ∈ NP, (2) reduksi masalah NP-Complete yang sudah diketahui (mis. 3-SAT) ke X.</p>
        <Note title="Arah reduksi harus tepat">Untuk membuktikan X sulit, reduksikan masalah sulit yang sudah diketahui <b>ke X</b>, bukan sebaliknya. Jika X dapat diselesaikan secara efisien, reduksi tersebut akan membuat masalah asal dapat diselesaikan secara efisien juga.</Note>
      </Section>

      <Section q="Rangkuman">
        <p>Kompleksitas komputasi mengukur waktu dan ruang berdasarkan ukuran input. Bahasa formal merumuskan masalah keputusan, sedangkan otomata dan Mesin Turing menjadi model pemrosesannya. P berisi masalah yang dapat diselesaikan secara efisien; NP berisi masalah yang jawaban ya-nya dapat diverifikasi secara efisien; NP-Hard setidaknya sesulit seluruh NP; dan NP-Complete adalah irisan NP dengan NP-Hard.</p>
        <p>Hal penting yang perlu diingat: <b>semua masalah P juga ada di NP</b>, tetapi belum diketahui apakah semua masalah NP ada di P. Belum adanya algoritma cepat bukan bukti bahwa algoritma seperti itu mustahil.</p>
      </Section>
    </article>
  );
}
