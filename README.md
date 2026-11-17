# 🌐 Portofolio Web — Krisna Bagus Pratama

Website portofolio modern dengan gaya **Neo-Brutalist Retro Editorial** yang bersih, berani, berkarakter, dan **100% responsif** di seluruh perangkat (smartphone 320px–480px, tablet 768px, hingga desktop/layar besar).

---

## 📁 Struktur Folder Proyek

```text
PortofolioWebKu/
│
├── index.html                   # Halaman utama portofolio
├── README.md                    # Panduan lengkap & dokumentasi
│
└── assets/
    ├── css/
    │   └── style.css            # Styling kustom (print A4, scroll-offset, animasi)
    ├── js/
    │   └── main.js              # Interaktivitas (mobile menu, filter, modal, scrollspy)
    ├── images/
    │   ├── profile-placeholder.svg  # Fallback avatar profil retro
    │   └── README.txt           # Petunjuk penyimpanan gambar proyek & foto
    └── cv/
        └── README.txt           # Petunjuk peletakan file PDF CV
```

---

## 🚀 Cara Menjalankan Website

1. **Cara Paling Mudah (Langsung di Browser)**:
   - Buka folder `c:\PortofolioWebKu`.
   - Cukup klik dua kali (double-click) file `index.html`.
   - Website akan langsung terbuka di browser Anda (Chrome, Edge, Firefox, Safari).

2. **Menggunakan VS Code Live Server**:
   - Buka folder `PortofolioWebKu` di VS Code.
   - Klik kanan file `index.html` -> Pilih **"Open with Live Server"**.
   - Website akan berjalan di `http://127.0.0.1:5500`.

---

## 📱 Peningkatan Responsivitas & Fitur Baru yang Ditambahkan

1. **Mobile Hamburger Menu**:
   - Pada layar smartphone/tablet kecil (< 768px), navbar kini memiliki tombol menu hamburger retro.
   - Menu drawer dapat dibuka/ditutup dengan animasi halus, dan otomatis tertutup saat salah satu menu diklik.
2. **Anti Horizontal Scroll (Bebas Glitch di HP)**:
   - Posisi badge mengambang di hero section telah dioptimalkan agar tidak tembus keluar layar pada resolusi 320px–400px.
3. **Scrollspy Otomatis**:
   - Menu navigasi akan otomatis menyoroti bagian yang sedang dilihat pengunjung saat menggulir halaman.
4. **Filter Proyek Interaktif**:
   - Tab kategori (*All, Web App, AI & Chatbot, Desktop*) memiliki transisi halus dan ramah layar sentuh (touch-scrollable pada HP).
5. **Modal Preview Proyek, CV, & Sertifikat**:
   - Dapat ditutup melalui tombol **X**, menekan tombol keyboard **ESC**, atau cukup **klik di luar modal** (backdrop click).
   - Layar latar belakang otomatis dikunci (`overflow-hidden`) agar tidak bergulir saat modal terbuka.
6. **Fitur Print / Simpan CV ke PDF**:
   - Di dalam modal CV tersedia tombol **"Print / Save PDF"**.
   - Dilengkapi aturan `@media print` khusus agar saat dicetak atau disimpan lewat browser (Ctrl+P / Simpan sebagai PDF), hasilnya langsung berformat dokumen A4 yang bersih tanpa menampilkan elemen navbar atau website.
7. **Salin Email dengan Feedback Toast**:
   - Tombol "Salin Email" dilengkapi fallback clipboard API dan notifikasi toast retro yang otomatis menghilang.

---

## 📋 Checklist: Apa yang Dibutuhkan dari Krisna?

Agar portofolio ini 100% lengkap dan siap diluncurkan ke publik, berikut beberapa bahan yang bisa Anda siapkan:

- [ ] **Foto Profil Anda**:
  - Saat ini website menggunakan link foto Google dan memiliki fallback SVG.
  - Jika Anda memiliki file foto resolusi tinggi, Anda bisa meletakkannya di folder `assets/images/foto-krisna.jpg`, lalu di `index.html` baris hero image ubah atribut `src`:
    ```html
    <img src="assets/images/foto-krisna.jpg" alt="Krisna Bagus Pratama" ... />
    ```
- [ ] **File PDF Curriculum Vitae (CV)**:
  - Letakkan file CV PDF Anda di `assets/cv/` dengan nama: `CV - Krisna Bagus Pratama.pdf`.
- [ ] **Link Profil GitHub Asli**:
  - Ubah link `https://github.com` di bagian footer dan tombol "GitHub Repo" pada masing-masing proyek dengan link repositori GitHub Anda yang sesungguhnya (contoh: `https://github.com/krisnapratama/debouquets`).
- [ ] **Screenshot / Demo Nyata Proyek (Opsional)**:
  - Jika Anda memiliki screenshot asli dari aplikasi *Debouquets, Euonia, Fitness Vals,* dan *Library Management*, Anda bisa meletakkannya di `assets/images/` dan menampilkannya di dalam modal detail proyek.
- [ ] **Nomor Telepon / WhatsApp & Sosial Media**:
  - Pastikan nomor kontak `+62 878-5902-4246` dan email `krisna.pratama001@binus.ac.id` sudah sesuai dengan preferensi kontak Anda saat ini.

---

## 🌐 Panduan Upload / Hosting Gratis ke Internet

Jika Anda ingin website ini dapat diakses secara online oleh rekruter dari mana saja:

### Opsi A: GitHub Pages (Paling Direkomendasikan)
1. Buat repository baru di akun GitHub Anda (misalnya `portfolio` atau `krisnapratama.github.io`).
2. Upload semua file dalam folder `PortofolioWebKu` ke repository tersebut.
3. Buka **Settings** repository -> Masuk ke menu **Pages**.
4. Di bagian *Branch*, pilih `main` dan folder `/ (root)`, lalu klik **Save**.
5. Dalam beberapa menit, website Anda akan aktif di: `https://username-anda.github.io/portfolio`.

### Opsi B: Vercel / Netlify
1. Buka [vercel.com](https://vercel.com) atau [netlify.com](https://netlify.com).
2. Login dan pilih **Add New Project**.
3. Cukup hubungkan dengan repository GitHub Anda, atau drag & drop folder `PortofolioWebKu` langsung ke dashboard Netlify.
4. Website akan langsung online dengan domain gratis seperti `krisna-portfolio.vercel.app` dalam hitungan detik!
