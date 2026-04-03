# INTEGRITY Organization Landing Page 🛡️

Sebuah *landing page* modern, responsif, dan elegan bertemakan mode gelap (dark-theme) yang dibangun untuk Organisasi **INTEGRITY**. Website ini dirancang untuk menampilkan struktur organisasi, tugas pokok dan fungsi (Tupoksi), serta program kerja (Proker) dari setiap divisi agar dapat dipahami oleh seluruh anggota secara interaktif.

![Integrity Banner](https://img.shields.io/badge/Status-Active-brightgreen.svg)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=flat-square&logo=vite&logoColor=FFD62E)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)

## 📌 Fitur Utama

- **Hero Banner Interaktif:** Menampilkan tagline *"Live with honor or Die a martyr"* dengan animasi background (ambient glow).
- **Struktur Organisasi:** Visualisasi hierarki kepengurusan mulai dari Ketua & Wakil hingga divisi operasional.
- **Daftar Divisi Dinamis:** Data divisi terpusat (*Centralized Data*) yang menampilkan detail nama divisi, deskripsi, tupoksi, dan proker dalam bentuk *card* yang elegan dengan efek *hover*.
- **Program Unggulan (Highlights):** Menampilkan inovasi program utama organisasi.
- **Responsif Penuh:** Tampilan menyesuaikan secara rapi baik ketika dibuka di HP (Mobile) maupun PC (Desktop).
- **Smooth Scrolling Navigation:** Dilengkapi *Sticky Navbar* transparan.

## 🛠️ Teknologi yang Digunakan

- **Frontend Framework:** React.js (via [Vite](https://vitejs.dev/))
- **Styling:** [Tailwind CSS v3](https://tailwindcss.com/)
- **Ikonografi:** [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/)

## 📂 Struktur Data

Seluruh konten divisi bersifat *reusable* dan sangat mudah untuk dimodifikasi. Jika Anda ingin menambah atau mengubah *Tupoksi* sebuah divisi, Anda hanya perlu mengedit file `src/data/divisions.js` tanpa harus mengutak-atik struktur komponen UI-nya.

## 🚀 Panduan Menjalankan Proyek secara Lokal

Ikuti langkah-langkah di bawah ini untuk menjalankan kode secara lokal di mesin Anda:

1. **Clone repository ini**
   ```bash
   git clone https://github.com/codpangestu/IntegrityOrganization.git
   ```
2. **Masuk ke folder projek**
   ```bash
   cd IntegrityOrganization
   ```
3. **Install semua *dependencies* (paket library)**
   ```bash
   npm install
   ```
4. **Jalankan *Development Server***
   ```bash
   npm run dev
   ```
5. **Buka di Browser** 
   Akses `http://localhost:5173` untuk melihat hasilnya secara langsung.

## 🤝 Kontribusi

Proyek ini tertutup untuk tujuan kepengurusan internal organisasi, namun *Pull Request* terbuka jika ada anggota yang ingin menambahkan fitur fungsional.

> **"Transparansi, Kolaborasi, dan Profesionalisme"**
