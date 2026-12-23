# BelajarPas - Kuis Gaya Belajar

Demo fiktif aplikasi web statis **BelajarPas - Kuis Gaya Belajar** untuk siswa SMA dan mahasiswa. Aplikasi ini dibuat dengan HTML, CSS, dan JavaScript murni tanpa framework, tanpa library eksternal, tanpa backend, dan tanpa penyimpanan data.

## Struktur File

- `index.html` — kerangka semantik halaman (halaman awal, kuis, formulir dummy, dan halaman hasil).
- `style.css` — tampilan responsif *mobile-first*, kontras warna aksesibel, dan indikator fokus keyboard.
- `script.js` — data 8 pertanyaan, navigasi kuis, validasi formulir, perhitungan skor/persentase, penanganan skor imbang, dan render hasil aman dengan `textContent`.
- `README.md` — panduan singkat proyek dan deployment.

## Cara Menjalankan di Lokal

Buka langsung file `index.html` di browser, atau jalankan server statis sederhana:

```bash
python -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Cara Deploy ke Vercel

1. Upload/push folder proyek ini ke repository GitHub/GitLab/Bitbucket, atau gunakan Vercel CLI.
2. Di Vercel, pilih **Import Project** lalu pilih repository tersebut.
3. Biarkan **Framework Preset** di **Other** dan **Build Command** kosong (website statis).
4. Klik **Deploy**.

## Catatan Privasi & Keamanan

- Data nama dan email pada formulir hanya dummy, tidak dikirim ke server dan tidak disimpan ke `localStorage` maupun `sessionStorage`.
- Semua teks input pengguna ditampilkan menggunakan `textContent` (bukan `innerHTML`) untuk mencegah XSS.
