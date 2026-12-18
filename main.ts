// Penyalin daftar post untuk entry Boost-X ronde ini.
// Kerjaannya sempit dan sengaja membosankan: ambil POSTS.json dari
// folder repo, lalu taruh salinan persisnya di folder output.
// Isi file tidak diutak-atik sama sekali — tidak di-parse, tidak
// dirapikan ulang — supaya byte yang keluar sama persis dengan
// byte yang masuk, berapa kali pun program ini dijalankan.

import { copyFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";

// Grader memberi tahu lokasi repo dan folder scratch lewat env.
// Kalau env-nya kosong atau cuma spasi (misalnya jalan manual
// tanpa setelan), pakai lokasi baku di dalam sandbox: /bot
// dan /output. Nilai env yang relatif diartikan dari folder
// script ini berada, bukan dari folder kerja pemanggil,
// jadi menjalankan program dari mana pun hasilnya sama.
function folderDariEnv(nama: string, bawaan: string): string {
  const nilai = process.env[nama]?.trim();
  return resolve(import.meta.dirname, nilai ? nilai : bawaan);
}

const botDir = folderDariEnv("MAKEFUN_BOT_DIR", "/bot");
const outputDir = folderDariEnv("MAKEFUN_OUTPUT_DIR", "/output");

try {
  // Folder output mungkin belum ada pada run pertama,
  // jadi buat dulu; recursive bikin ini aman diulang.
  mkdirSync(outputDir, { recursive: true });

  // Salin apa adanya. Path dibangun dari env di atas,
  // bukan dari folder kerja saat perintah dipanggil,
  // jadi hasilnya tidak tergantung kita sedang cd di mana.
  copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
} catch (err) {
  // Gagal harus kedengaran: tulis sebabnya ke stderr,
  // lalu keluar dengan kode 1 supaya grader tahu ini gagal.
  console.error(`gagal menyalin POSTS.json: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
}

// Sukses = diam dan exit 0. Tidak ada log, tidak ada output lain.
