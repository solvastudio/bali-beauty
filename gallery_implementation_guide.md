# Panduan Komprehensif Implementasi Figma ke Website (Bagian Gallery)

Dokumen ini adalah panduan **SANGAT DETAIL** yang dirancang khusus untuk Junior Developer atau AI Agent. Panduan ini menjelaskan langkah demi langkah cara mengonversi desain Figma (khususnya bagian Gallery) menjadi website fungsional yang responsif, terstruktur dengan baik, *maintainable*, dan bebas *code smell*.

---

## 📌 Tautan Desain Figma (Target Utama)
1. **Desain Gallery Utama:** [Link Figma (Node 168-1430)](https://www.figma.com/design/I4I98jEJuKrW0kCuDXD8Tk/PORTOFOLIO-FINALLLLLLL?node-id=168-1430&m=dev)
2. **Gallery Slider:** [Link Figma (Node 168-1489)](https://www.figma.com/design/I4I98jEJuKrW0kCuDXD8Tk/PORTOFOLIO-FINALLLLLLL?node-id=168-1489&m=dev)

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
- **DRY (Don't Repeat Yourself):** Jika Anda melihat desain card gambar (image card) yang mirip, JANGAN buat baru. Gunakan ulang komponen gambar yang sudah ada atau buat komponen ImageCard yang dinamis.
- **Hormati Arsitektur Proyek:** Ikuti pola *routing*, manajemen *state*, dan cara *fetch data* yang sudah disepakati di dalam repositori proyek ini.
- **Selesaikan Konflik Visual:** Jika terjadi perbedaan antara kode desain Figma dan token *design system* proyek, prioritaskan token proyek, lalu sesuaikan sedikit ukuran atau spasi agar visualnya cocok.

---

## 📱 PRINSIP UTAMA: Mobile-First Design (Penting!)
**PERHATIAN:** Desain Figma yang diberikan adalah desain untuk layar besar (Desktop), di mana gambar-gambar Gallery berjajar secara horizontal. **JANGAN ASAL MENGIMPLEMENTASIKAN DESAIN INI LANGSUNG KE KODE TANPA MEMIKIRKAN LAYAR HP!**

Lakukan hal berikut:
1. **Pikirkan Bentuk HP (Mobile) Terlebih Dahulu**: Bayangkan bagaimana layout deretan gambar lebar tersebut jika dihimpit ke layar HP (lebar ~320px - 400px).
2. **Implementasi Slider Horizontal di Mobile**: Gambar yang berjejer panjang di desktop (`flex-row`) sangat tidak cocok ditumpuk vertikal ke bawah semua di mobile karena akan terlalu panjang. Jadikan bagian Gallery ini sebagai **Horizontal Scroll/Slider** di Mobile (menggunakan `overflow-x-auto`, `snap-x`, `snap-mandatory`, `flex-nowrap`).
3. **Kecilkan Tipografi**: Ukuran font judul "Gallery" atau "Setiap Detail, Sebuah Cerita" yang besar di Desktop harus disesuaikan menjadi proporsional (misalnya `text-3xl` atau `text-4xl`) di Mobile.
4. **Tulis CSS Mobile Dulu, Baru Desktop**: Tulis utility Tailwind dasar tanpa prefix untuk mendefinisikan layout *horizontal slider* (slider sentuh/geser jari) untuk desain Mobile. Lalu, gunakan prefix `md:` atau `lg:` untuk mencocokkan tampilan deretan statis atau grid yang diinginkan di layar Desktop.

---

## 📋 LANGKAH DEMI LANGKAH EKSEKUSI KODE (Step-by-Step)

### Tahap 1: Ekstraksi Desain & Persiapan
1. Arahkan fokus pada URL Figma Gallery Node (168-1430 & 168-1489).
2. Panggil `get_design_context` untuk section Gallery tersebut.
3. Panggil `get_screenshot` untuk melihat variasi tinggi gambar (ada yang potrait dan agak landscape).
4. Unduh aset dummy atau persiapkan array data gambar yang akan ditampilkan.

### Tahap 2: Buat Kerangka Komponen Dasar (Reusable)
*Pastikan tidak ada duplikasi kode (No Code Smell, DRY).*
- Bagian gambar-gambar galeri memiliki tinggi yang berbeda-beda secara bergantian.
- Jangan melakukan hardcode 8 gambar berturut-turut di dalam JSX.
- Buat array konstanta `GALLERY_IMAGES` yang berisi path/URL gambar.
- Gunakan `Array.map` untuk me-render `<img />` atau sebuah komponen `<GalleryImageCard />`.

### Tahap 3: Koding Layout Mobile-First
- Buat komponen `Gallery.tsx`.
- Susun kerangka HTML (JSX).
- Tambahkan styling **hanya untuk HP** terlebih dahulu:
  - Judul section di atas.
  - Untuk pembungkus (*container*) gambar, gunakan styling *slider* horizontal:
    `<div className="flex flex-row overflow-x-auto gap-4 snap-x snap-mandatory px-4 pb-4">`
  - Untuk setiap item gambar, pastikan lebarnya pas untuk layar mobile agar bisa digeser:
    `<div className="snap-center shrink-0 w-[80vw]">` (atau ukuran yang sesuai).
- Pastikan gambar tidak meregang (gunakan `object-cover`).

### Tahap 4: Adaptasi Desktop (Sesuai Desain Figma)
- Setelah *slider* responsif berfungsi mulus di HP, buka kembali *screenshot* Figma layar Desktop.
- Desain desktop menampilkan gambar-gambar yang berjajar (mungkin *infinite slider* atau sekadar *flex-row*).
- Timpa *class* mobile dengan prefix `md:` atau `lg:` untuk desktop.
  - *Contoh Kode Desktop:* `<div className="... md:flex-row md:overflow-x-visible md:justify-center md:flex-wrap ...">` (sesuaikan dengan metode yang paling merepresentasikan desain, misalnya CSS Grid berselang-seling atau *Marquee / Slider* Desktop otomatis).
- Sesuaikan tinggi gambar yang bervariasi (misalnya `h-[400px]` diselang dengan `h-[600px]`) melalui *conditional class* (misal index genap vs ganjil) saat melakukan *mapping* array.

### Tahap 5: Logika Gallery Slider Khusus (Node 168-1489)
Node 168-1489 mendefinisikan *Gallery Slider*.
1. Jika ini diharapkan bergeser (*sliding*) di desktop, gunakan *animation keyframes* Tailwind (seperti *infinite marquee*) ATAU *library* slider responsif yang mulus.
2. Pastikan transisi antar gambar halus dan tidak patah-patah.

### Tahap 6: Pembersihan (Refactoring & No Smell Code)
- Hapus fungsi atau import yang tidak terpakai.
- Gabungkan class Tailwind yang berulang menggunakan utilitas `clsx` atau `tailwind-merge` (jika tersedia), atau sederhanakan secara langsung.
- Ekstrak *magic string* (path gambar) ke file konfigurasi atau konstanta eksternal.
- Pastikan komponen independen dan rapi.

### Tahap 7: Validasi Akhir (Self-Check)
Lakukan pengecekan mandiri sebelum commit:
- [ ] Apakah layout sudah berbentuk horizontal-scroll (swipeable) mulus di layar HP?
- [ ] Apakah tinggi gambar di Desktop mengikuti variasi naik-turun sesuai *screenshot* Figma?
- [ ] Apakah kode di-render dari array data (BUKAN 8 tag `<img />` yang di-copy-paste statis)?
- [ ] Apakah desain implementasi sudah *pixel-perfect* (1:1) dengan Figma utama?
- [ ] Apakah seluruh aset menggunakan optimasi (seperti `object-cover`, atribut `alt`, atau `loading="lazy"`)?

---
*Dengan mengikuti panduan ini dengan disiplin, proses pengembangan komponen Gallery akan menjadi cepat, rapi, dan responsif secara sempurna.*
