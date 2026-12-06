// Konfigurasi video penjelasan — cukup ubah bagian ini saja.
//
// Cara A (file video sendiri):
//   videoKind = "file", lalu isi videoUrl dengan URL dari file .asset.json
//   contoh: import videoAsset from "@/assets/kompleksitas.mp4.asset.json";
//           export const videoUrl = videoAsset.url;
//
// Cara B (YouTube unlisted):
//   videoKind = "youtube", lalu isi videoUrl dengan tautan videonya
//   contoh: export const videoUrl = "https://youtu.be/AbCdEfGhIjK";

import videoAsset from "@/assets/kompleksitas-komputasi-lengkap.mp4.asset.json";

export const videoKind: "file" | "youtube" = "file";
export const videoUrl = videoAsset.url;

export const videoTitle = "Penjelasan Kompleksitas Komputasi";
export const videoCaption =
  "Video penjelasan materi Computational Complexity: pengertian, cara mengukur, kaitannya dengan Teori Bahasa dan Otomata, serta kelas P, NP, NP-Hard, dan NP-Complete.";

export function youtubeId(url: string): string {
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  return m ? (m[1] ?? "") : "";
}
