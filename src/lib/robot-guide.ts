import { z } from "zod";

export const guideTopics: Record<string, { title: string; tip: string; question: string }> = {
  "apa-itu": { title: "Apa itu kompleksitas?", tip: "Bukan hanya bisa diselesaikan, tetapi berapa banyak waktu dan memori yang diperlukan?", question: "Jelaskan perbedaan kompleksitas algoritma dan kompleksitas masalah dengan contoh sederhana." },
  mengukur: { title: "Mengukur kompleksitas", tip: "Perhatikan pertumbuhannya: dua perulangan penuh bersarang menghasilkan sekitar n² langkah.", question: "Bagaimana menghitung Big O dari dua perulangan bersarang?" },
  otomata: { title: "Bahasa & otomata", tip: "String adalah input, mesin memprosesnya, dan kompleksitas menghitung biaya setiap langkah.", question: "Mengapa Mesin Turing digunakan untuk mendefinisikan kompleksitas?" },
  kelas: { title: "Kelas P & NP", tip: "Menemukan solusi dan memeriksa solusi adalah dua hal berbeda. Ingat, P selalu berada di dalam NP!", question: "Apa perbedaan P, NP, NP-Hard, dan NP-Complete?" },
  rangkuman: { title: "Inti yang perlu diingat", tip: "P ⊆ NP. Apakah P = NP? Sampai sekarang belum ada pembuktian.", question: "Berikan satu latihan singkat tentang kompleksitas komputasi." },
  P: { title: "P", tip: "Solusi dapat ditemukan dalam waktu polinomial, misalnya pengujian bilangan prima.", question: "Berikan contoh masalah P dan jelaskan mengapa termasuk P." },
  NP: { title: "NP", tip: "NP bukan Non-Polynomial. Sertifikat untuk jawaban ya dapat diperiksa dalam waktu polinomial.", question: "Jelaskan sertifikat dan verifikasi dalam NP menggunakan SAT." },
  "NP-Hard": { title: "NP-Hard", tip: "Setidaknya sesulit semua masalah NP, tetapi tidak harus berada di dalam NP.", question: "Mengapa TSP versi optimasi termasuk NP-Hard?" },
  "NP-Complete": { title: "NP-Complete", tip: "Dua syarat sekaligus: termasuk NP dan juga NP-Hard. SAT adalah salah satu contohnya.", question: "Bagaimana membuktikan sebuah masalah NP-Complete?" },
};

export function getGuideTopic(id: string) {
  return guideTopics[id] ?? guideTopics["apa-itu"] ?? { title: "Kompleksitas Komputasi", tip: "Mari membahas waktu dan ruang.", question: "Apa itu kompleksitas komputasi?" };
}

export const robotChatInput = z.object({
  topic: z.string().max(80),
  messages: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().trim().min(1).max(2000) })).min(1).max(12),
});

export function openRobotChat(topic: string) {
  window.dispatchEvent(new CustomEvent("robot-chat-open", { detail: topic }));
}