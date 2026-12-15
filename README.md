# Portofolio — Dafa Novran Hasjrullah

Website portofolio modern, responsif, dan bertema gelap (cyber-blue) dalam Bahasa Indonesia dengan dukungan istilah teknis Bahasa Inggris serta opsi alih bahasa (`ID` / `EN`). Seluruh konten bersumber dari CV Dafa Novran Hasjrullah (Teknologi Rekayasa Internet, Sekolah Vokasi UGM).

## Struktur Proyek

```text
.
├── index.html          # Halaman utama portofolio (Hero, Tentang Saya, Keahlian, Proyek, Pengalaman & Prestasi, Kontak)
├── css/
│   └── style.css       # Desain dark mode cyber-blue, glassmorphism, dan tata letak responsif
├── js/
│   ├── data.js         # Data CV terstruktur & kamus dwibahasa (ID / EN)
│   └── main.js         # Logika filter, modal proyek, tab pengalaman, scroll-spy, & kontak
├── assets/
│   └── favicon.svg     # Ikon monogram DN
├── vercel.json         # Konfigurasi static hosting & header keamanan untuk Vercel
├── .nojekyll           # Menonaktifkan pemrosesan Jekyll di GitHub Pages
└── README.md
```

## Fitur Utama

- **Dwibahasa (`ID` / `EN`)**: Default Bahasa Indonesia dengan istilah teknis Bahasa Inggris standar industri, plus tombol switch ke Bahasa Inggris penuh.
- **5 Pilar Keahlian Teknis**: Programming, IoT, Networking, AI, dan Cybersecurity dengan filter interaktif.
- **10 Proyek Unggulan + Modal Detail**:
  - **SmartBroiler** (dokumentasi foto lapangan & tautan demo aktif: `https://smartbroiler.duckdns.org/`)
  - **EduKoto Smart School Ecosystem** (AI Face Recognition, Android `.APK` & Web Desktop — `https://eduivkoto.vercel.app`)
  - **Portal Smart Nagari Tapak Koto** (KKN-PPM UGM 2027 — `https://tapakkoto.vercel.app/`)
  - **Portal Resmi Digital Nagari Guguak Tabek Sarojo** (KKN-PPM UGM 2027 — `https://guguaktabeksarojo.vercel.app/`)
  - **Sistem Informasi Terpadu Wisata Mandeh** (Proker KKN — `https://wisatamandehpessel.vercel.app/`)
  - **Safina ASV (Safinah One)** — Magang Pembuatan Kapal Cepat Tanpa Awak Robotik (Gamantaray UGM)
  - **SWIFT** — Smart Water Integrated Flow and Turbidity Technology
  - **WEFY** — Aplikasi Prakiraan Cuaca Berbasis OOP & MVC
  - **Sistem Tanda Tangan Digital Cerdas** — Deteksi tanda tangan palsu berbasis Linux
  - **IoT Monitoring Kelembapan Tanah & Pengusir Hama Tomat** — Pertanian presisi berbasis IoT + galeri 8 video pengujian
- **Rekam Jejak Lengkap**: Asisten Dosen Praktikum Teknik Telekomunikasi, Magang GRMT Team Alfan (KRSTI), LKTI POVVAF SV UGM, CTFtime (Rank 110/470), Huawei & Cisco Academy, serta pengalaman kerja & pengabdian.
- **Zero-Build Static Architecture**: Tidak memerlukan `npm build` atau bundler rumit—langsung berjalan di browser, GitHub Pages, dan Vercel.

## Cara Deploy ke GitHub Pages

1. Buat repository baru di GitHub (misalnya `portofolio` atau `Dafanh33.github.io`).
2. Unggah seluruh file di folder ini ke branch `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/Dafanh33/<nama-repo>.git
   git push -u origin main
   ```
3. Buka **Settings → Pages** pada repository GitHub.
4. Pada **Build and deployment → Source**, pilih **Deploy from a branch**, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.

## Cara Deploy ke Vercel

1. Hubungkan repository GitHub Anda di [vercel.com/new](https://vercel.com/new) (atau gunakan Vercel CLI dengan perintah `vercel` di folder ini).
2. Pastikan **Framework Preset** adalah `Other` dan **Output Directory** dibiarkan kosong (root `.`).
3. Klik **Deploy** — konfigurasi pada `vercel.json` akan otomatis diterapkan.
