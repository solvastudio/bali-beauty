# Panduan Komprehensif Implementasi Figma ke Website

Dokumen ini adalah panduan **SANGAT DETAIL** yang dirancang khusus untuk Junior Developer atau AI Agent. Panduan ini menjelaskan langkah demi langkah cara mengonversi desain Figma menjadi website fungsional yang responsif, terstruktur dengan baik, *maintainable*, dan bebas *code smell*.

---

## 📌 Tautan Desain Figma (Target Utama)
1. **Desain Utama (Page):** [Link Figma (Node 168-1261)](https://www.figma.com/design/I4I98jEJuKrW0kCuDXD8Tk/PORTOFOLIO-FINALLLLLLL?node-id=168-1261&m=dev)
2. **Slider Testimoni:** [Link Figma (Node 168-1508)](https://www.figma.com/design/I4I98jEJuKrW0kCuDXD8Tk/PORTOFOLIO-FINALLLLLLL?node-id=168-1508&m=dev)

---

## 🛑 ATURAN MUTLAK: Figma MCP Integration Rules
Aturan ini mendefinisikan cara menerjemahkan input Figma menjadi kode. **WAJIB diikuti tanpa terkecuali** untuk setiap perubahan atau pembuatan komponen baru:

### 🔄 Alur Kerja Wajib (Required Flow - Jangan Dilewati)
1. **`get_design_context`**: Selalu jalankan ini *pertama kali* untuk mengambil representasi terstruktur dari node Figma yang spesifik.
2. **`get_metadata` (Opsional tapi Penting)**: Jika respons dari langkah 1 terlalu besar/terpotong, jalankan ini untuk mendapatkan peta struktur (node map) level atas. Setelah itu, *re-fetch* (ambil ulang) HANYA node spesifik yang diperlukan menggunakan `get_design_context`.
3. **`get_screenshot`**: WAJIB dijalankan untuk mendapatkan referensi visual nyata (gambar/tangkapan layar) dari node varian yang sedang dikerjakan.
4. **Validasi Kesiapan**: HANYA MULAI NGODING JIKA Anda sudah memegang hasil dari `get_design_context` DAN `get_screenshot`. Unduh semua aset (gambar, ikon) yang dibutuhkan pada tahap ini.
5. **Terjemahkan ke Standar Proyek**: Ubah output Figma MCP (biasanya berupa React + Tailwind mentah) ke dalam standar proyek. **Gunakan ulang (*reuse*)** token warna proyek, komponen dasar (seperti Button), dan tipografi yang sudah ada.
6. **Validasi Visual (1:1)**: Periksa hasil akhir dan pastikan memiliki tampilan dan perilaku yang sama persis 1:1 dengan Figma sebelum dianggap selesai.

### 🛠️ Aturan Implementasi Teknis
- **Bukan Hasil Akhir:** Anggap kode dari Figma MCP hanya sebagai referensi visual dan hierarki, BUKAN hasil kode final. Jangan lakukan *copy-paste* mentah.
- **Konversi Tailwind:** Ganti utilitas Tailwind bawaan Figma dengan token *design system* lokal atau komponen abstrak yang ada di proyek.
- **DRY (Don't Repeat Yourself):** Jika Anda melihat desain tombol, form input, atau kartu (card) yang mirip, JANGAN buat baru. Gunakan ulang komponen yang sudah ada.
- **Hormati Arsitektur Proyek:** Ikuti pola *routing*, manajemen *state*, dan cara *fetch data* yang sudah disepakati di dalam repositori proyek ini.
- **Selesaikan Konflik Visual:** Jika terjadi perbedaan antara kode desain Figma dan token *design system* proyek, prioritaskan token proyek, lalu sesuaikan sedikit ukuran atau spasi agar visualnya cocok.

---

## 📱 PRINSIP UTAMA: Mobile-First Design (Penting!)
**PERHATIAN:** Desain Figma yang diberikan adalah desain untuk layar besar (Desktop). **JANGAN ASAL MENGIMPLEMENTASIKAN DESAIN INI LANGSUNG KE KODE TANPA MEMIKIRKAN LAYAR HP!**

Lakukan hal berikut:
1. **Pikirkan Bentuk HP (Mobile) Terlebih Dahulu**: Bayangkan bagaimana layout lebar tersebut jika dihimpit ke layar HP (lebar ~320px - 400px).
2. **Ubah Horizontal Menjadi Vertikal**: Elemen yang berjajar ke samping di Desktop (`flex-row`, `grid-cols-3`) harus dijadikan bertumpuk ke bawah di Mobile (`flex-col`, `grid-cols-1`).
3. **Kecilkan Tipografi**: Ukuran font raksasa (misal `text-6xl`) di Desktop mungkin harus diturunkan ke `text-3xl` atau `text-4xl` di Mobile.
4. **Tulis CSS Mobile Dulu, Baru Desktop**: Tulis utility Tailwind dasar tanpa prefix untuk desain Mobile. Lalu, gunakan prefix `md:` atau `lg:` untuk mencocokkan tampilan dengan desain layar besar dari Figma.

---

## 📋 LANGKAH DEMI LANGKAH EKSEKUSI KODE (Step-by-Step)

### Tahap 1: Ekstraksi Desain & Persiapan
1. Arahkan fokus ke salah satu *section* di URL Figma (mulai dari atas, misalnya Hero Section).
2. Panggil `get_design_context` untuk *section* tersebut.
3. Panggil `get_screenshot`.
4. Periksa komponen: Apakah section ini membutuhkan *Button*, *Typography*, atau *Card* yang bisa dipisahkan? Jika ya, buat rancangan pemisahan komponen.

### Tahap 2: Buat Kerangka Komponen Dasar (Reusable)
*Pastikan tidak ada duplikasi kode (No Code Smell, DRY).*
- Jika desain memiliki tombol dengan warna latar belakang biru dan sudut membulat, pastikan ada `<Button />` atau `<Button variant="primary">` di folder `components/`.
- Jangan menulis class `bg-blue-600 text-white rounded-lg` berulang-ulang di berbagai halaman. Panggil komponen Button tersebut.

### Tahap 3: Koding Layout Mobile-First
- Buat file `.tsx` atau `.jsx` untuk *section* yang dikerjakan.
- Susun kerangka HTML (JSX).
- Tambahkan styling **hanya untuk HP** terlebih dahulu.
  - *Contoh Kode Mobile:* `<div className="flex flex-col px-4 py-8 space-y-6">`
- Sesuaikan font dan margin agar proporsional untuk jari dan mata di layar kecil.

### Tahap 4: Adaptasi Desktop (Sesuai Desain Figma)
- Setelah tampilan HP rapi, buka kembali *screenshot* Figma layar besar.
- Tambahkan styling desktop menggunakan breakpoint `md:` (Tablet) dan `lg:` (Desktop).
  - *Contoh Kode Desktop:* `<div className="flex flex-col lg:flex-row px-4 lg:px-16 py-8 lg:py-24 space-y-6 lg:space-y-0 lg:space-x-8">`
- Pastikan layout Grid atau Flexbox pecah secara responsif di layar besar seperti yang digambarkan pada desain asli.

### Tahap 5: Implementasi Slider Testimoni (Node Khusus 168-1508)
Untuk implementasi bagian Slider Testimoni, perhatikan poin ekstra berikut:
1. **Analisis Komponen Item:** Buat satu komponen terpisah `<TestimonialCard />` yang menerima *props* (nama, ulasan, foto, rating).
2. **Logika Slider:** Gunakan library slider yang sudah ada di proyek, atau gunakan CSS Native (seperti `overflow-x-auto snap-x snap-mandatory`) jika ingin meminimalkan dependensi.
3. **Responsivitas Slider:** 
   - **Mobile:** Tampilkan 1 *card* di tengah (`w-full` atau `w-[85vw]`), dukung geser jari (*swipe/touch*).
   - **Desktop:** Tampilkan beberapa *card* bersampingan (misalnya 3 *card* di layar). Berikan tombol arah panah `<-` dan `->` (atau navigasi titik).

### Tahap 6: Pembersihan (Refactoring & No Smell Code)
- Hapus fungsi atau import yang tidak terpakai.
- Gabungkan class Tailwind yang berulang menggunakan logika atau pindahkan ke konfigurasi *design system*.
- Ekstrak *magic string* atau *magic numbers* (misal teks statis panjang) ke file konstan jika relevan.
- Pastikan komponen bersifat independen dan mudah (*maintainable*) diubah di kemudian hari.

### Tahap 7: Validasi Akhir (Self-Check)
Lakukan pengecekan mandiri sebelum commit:
- [ ] Apakah `get_screenshot` dan `get_design_context` sudah diambil sebelum ngoding?
- [ ] Apakah komponen di-*resize* ke ukuran layar HP (misal 375px) dan tidak rusak (*overflow*)?
- [ ] Apakah implementasi desktop sudah *pixel-perfect* (1:1) dengan Figma utama?
- [ ] Apakah kode menggunakan komponen proyek *reusable* dan bukan hardcode dari Figma?

---
*Dengan mengikuti panduan ini dengan disiplin, proses pengembangan akan menjadi cepat, rapi, dan mudah dikelola oleh siapa saja dalam tim.*
