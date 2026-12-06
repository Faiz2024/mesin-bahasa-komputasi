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
export const videoUrl =
  "https://mesin-bahasa-komputasi.lovable.app/__l5e/assets-v1/b4844c75-5ec8-4f21-9a2b-b61d7ed87de4/kompleksitas-komputasi-lengkap.mp4";

export const videoTitle = "Penjelasan Kompleksitas Komputasi";
export const videoCaption =
  "Video penjelasan materi Computational Complexity: pengertian, cara mengukur, kaitannya dengan Teori Bahasa dan Otomata, serta kelas P, NP, NP-Hard, dan NP-Complete.";

export function youtubeId(url: string): string {
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  return m ? (m[1] ?? "") : "";
}
