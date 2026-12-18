# Boost-X 1217 — empat quote dari @adzinsyariif

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261217-2000.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261217-2000/adzinsyariif/boost-x-1217-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261217-2000/adzinsyariif/boost-x-1217-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000)

Repo kecil ini adalah entry saya untuk ronde Boost-X harian make.fun
yang ditutup pada 19 Desember 2026 pukul 03:00 WIB. Isinya bukan
aplikasi — yang dinilai adalah empat post quote yang saya buat dari
akun X @adzinsyariif, masing-masing mengutip satu post berbeda dari
pool post terbaru make.fun. Setiap post pool yang saya quote juga
sudah saya like dari akun yang sama, sesuai syarat rondenya.

Alamat keempat post itu tercatat di `POSTS.json`, urut dari yang
paling awal dibuat sampai yang paling akhir. File itulah daftar
resmi yang diserahkan; program di repo ini hanya menyalinnya.

## Cara skornya dihitung

Di akhir ronde, make.fun membaca angka publik tiap post saya lalu
menjumlahkannya dengan bobot sederhana:

- skor = likes + 2 × reposts + 2 × quotes, dijumlahkan dari
  keempat post;
- views tidak menambah skor — views hanya dipakai memecah seri
  kalau dua entry skornya persis sama;
- 50 entry teratas berbagi pool hadiah ronde ini, peringkat
  tertinggi mengambil bagian terbesar.

Jadi yang menentukan bukan isi repo, melainkan seberapa jauh
keempat quote itu menyebar di X sebelum deadline.

## Menjalankan programnya

Butuh Node.js 22 atau lebih baru, tanpa paket tambahan apa pun —
`main.ts` hanya memakai standard library. Grader menjalankannya
dua kali dengan dua variabel lingkungan: `MAKEFUN_BOT_DIR`
menunjuk folder repo ini dan `MAKEFUN_OUTPUT_DIR` menunjuk folder
scratch tempat hasil ditaruh. Contoh menjalankan sendiri:

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Kalau kedua variabel itu tidak diisi, program memakai `/bot`
sebagai folder repo dan `/output` sebagai folder hasil. Folder
hasil dibuat otomatis bila belum ada.

Perilakunya sengaja polos: saat berhasil program diam saja dan
keluar dengan kode 0, dan `POSTS.json` di folder hasil identik
byte-for-byte dengan yang ada di repo — dijalankan berapa kali pun
hasilnya sama. Kalau ada yang gagal, misalnya file sumber tidak
ditemukan, sebabnya ditulis ke stderr dan program keluar dengan
kode 1.
