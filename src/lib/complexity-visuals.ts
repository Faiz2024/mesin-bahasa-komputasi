export type GrowthKind = "log" | "linear" | "quadratic" | "exponential";

export const growthCurves: { id: GrowthKind; label: string; name: string; color: string }[] = [
  { id: "log", label: "log₂ n", name: "Logaritmik", color: "text-chart-log" },
  { id: "linear", label: "n", name: "Linear", color: "text-primary" },
  { id: "quadratic", label: "n²", name: "Kuadratik", color: "text-chart-quadratic" },
  { id: "exponential", label: "2ⁿ", name: "Eksponensial", color: "text-chart-exponential" },
];

export function growthValue(kind: GrowthKind, n: number): number {
  switch (kind) {
    case "log": return Math.log2(n);
    case "linear": return n;
    case "quadratic": return n * n;
    case "exponential": return 2 ** n;
  }
}

export function evaluateSat(a: boolean, b: boolean, c: boolean) {
  const first = a || b;
  const second = !a || c;
  return { first, second, satisfied: first && second };
}

export const classDetails = [
  { id: "P", title: "Menemukan solusi secara efisien", example: "Apakah ada jalur dari S ke T dengan biaya paling banyak K?", detail: "Untuk graf berbobot nonnegatif, algoritma jalur terpendek memberi jawaban dalam waktu polinomial. Masalah ini juga berada di NP.", relation: "P ⊆ NP" },
  { id: "NP", title: "Memeriksa sertifikat secara efisien", example: "Apakah rumus Boolean memiliki penugasan yang membuatnya benar?", detail: "Pada SAT, satu penugasan nilai variabel menjadi sertifikat. Memeriksanya efisien; menemukan penugasan yang tepat belum diketahui selalu dapat dilakukan dalam waktu polinomial.", relation: "NP bukan berarti Non-Polynomial" },
  { id: "NP-Hard", title: "Setidaknya sesulit seluruh NP", example: "Berapa biaya minimum tur yang mengunjungi semua kota?", detail: "TSP versi optimasi adalah NP-Hard. NP-Hard tidak harus merupakan masalah keputusan dan tidak harus berada di NP.", relation: "Setiap masalah NP ≤ₚ H" },
  { id: "NP-Complete", title: "Irisan NP dan NP-Hard", example: "Apakah ada tur yang mengunjungi semua kota dengan biaya ≤ K?", detail: "TSP versi keputusan pada formulasi umum berbobot bilangan bulat adalah NP-Complete: sertifikatnya bisa diperiksa dalam waktu polinomial, dan masalahnya NP-Hard.", relation: "NP-Complete = NP ∩ NP-Hard" },
];