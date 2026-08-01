# Implementation Guide: Halaman "Lihat Semua Service" (Figma Node 161:860)

Dokumen ini adalah panduan komprehensif, *step-by-step*, untuk mengimplementasikan halaman **"Lihat Semua Service"** ke dalam proyek TanStack Start kita. Panduan ini disusun sangat detail untuk memudahkan Junior Developer atau AI Assistant dalam mengeksekusi kode dengan prinsip *Mobile-First*, DRY (Don't Repeat Yourself), dan bersih dari *code smell*.

---

## 1. Konteks & Tujuan
- **Tujuan**: Membuat halaman baru (`/services`) yang menampilkan detail mendalam dari semua layanan yang ditawarkan (seperti daftar manfaat, produk yang digunakan, jenis-jenisnya, beserta carousel gambar) ketika user mengklik tombol "Lihat semua service" dari halaman utama.
- **Desain Referensi**: Figma Node `161:860` (Halaman Katalog Service Lengkap).
- **Pendekatan**: 
  - **Mobile-First Design**: Desain Figma dibuat untuk layar *ultrawide* (sangat besar). Pada layar *mobile*, layout harus secara vertikal (gambar di atas konten, teks tersusun ke bawah). Pada desktop, layout berbentuk *horizontal card* (gambar di kiri, deskripsi di kanan).
  - Halaman ini akan mempertahankan komponen global seperti Header/Navbar, CTA, dan Footer yang sudah ada.

---

## 2. Struktur Data (Persiapan Data)

Katalog layanan pada halaman ini memiliki informasi yang jauh lebih detail dibandingkan *preview* di beranda. Oleh karena itu, kita harus memisahkan data ini.

**Langkah 2.1: Buat File Data Baru**
- Buat file `src/data/detailedServices.ts`.
- Ekspor sebuah konstanta `detailedServices` yang mengelompokkan data berdasarkan kategori.
- Contoh struktur tipe data:
```typescript
export interface DetailedService {
  id: string;
  title: string;
  description: string;
  images: string[]; // Untuk carousel
  benefits?: string[]; // Manfaat atau "Cocok untuk" (dengan icon)
  tags?: string[]; // Pill/chips untuk Jenis atau Produk yang digunakan
  tagLabel?: string; // Label di atas tags, misal "Jenis Hair Cut:" atau "Produk yang Digunakan:"
}
```

*Tugas Data Entry*: Pindahkan data teks dari Figma (seperti Hair Cut, Hair Wash, Creambath, dll.) ke dalam struktur data ini.

---

## 3. Pembuatan Komponen Reusable (DRY Principle)

Daripada menuliskan kode berulang-ulang untuk setiap layanan, kita akan membuat sebuah komponen *Horizontal Card*.

**Langkah 3.1: Buat `ServiceCatalogCard.tsx`**
- Buat file `src/components/ServiceCatalogCard.tsx`.
- **Layout Mobile-First**:
  - Gunakan `flex flex-col` secara *default*.
  - Tambahkan `lg:flex-row lg:items-stretch` untuk desktop agar gambar dan deskripsi bersebelahan.
- **Bagian Kiri (Carousel Gambar)**:
  - Gunakan kontainer dengan *aspect ratio* yang stabil, misal `aspect-[4/3] lg:aspect-auto lg:w-[45%] lg:max-w-[500px] xl:max-w-[700px]`.
  - *(Opsional/Tingkat Lanjut)*: Buat logika state sederhana untuk carousel jika gambarnya lebih dari 1, lengkapi dengan dot indicator. Jika hanya 1 gambar, tampilkan gambar statis biasa.
- **Bagian Kanan (Konten)**:
  - Flexbox bersusun ke bawah (`flex flex-col gap-4 lg:gap-6 lg:w-[55%] p-6 lg:p-8`).
  - **Title & Description**: Gunakan tipografi yang konsisten (`text-2xl lg:text-4xl font-medium`).
  - **Benefits List (List Manfaat/Cocok Untuk)**:
    - Jika array `benefits` ada, render sebuah list dengan *icon* (gunakan icon `User` atau `Flower` dari library icon yang kita punya atau SVG).
  - **Tags (Pill Jenis/Produk)**:
    - Jika array `tags` ada, render label `tagLabel` lalu map isi `tags` menjadi elemen bundar (`rounded-full border border-primary text-primary px-4 py-2`).
  - **Tombol Book via WhatsApp**:
    - Gunakan komponen *Button* yang sudah ada atau replikasi tombol bergaris hitam membulat (pill) dengan panah ikon vector di dalamnya.

---

## 4. Pembuatan Halaman Baru (Routing TanStack Start)

**Langkah 4.1: Buat Route File**
- Buat file `src/routes/services.tsx` (atau jika sudah pakai layout, sesuaikan).
- Pastikan menggunakan *framework* *routing* `@tanstack/react-router` sesuai *codebase*.

**Langkah 4.2: Struktur Halaman (`/services`)**
Halaman ini dibagi menjadi beberapa *section*:

1. **Hero Section (Header)**:
   - Layout responsif. Di *mobile* `flex-col`, di desktop `flex-row justify-between`.
   - Kiri: Teks raksasa "Our Service" (gunakan ukuran font dinamis seperti `text-6xl md:text-8xl xl:text-[216px] leading-none font-medium`).
   - Kanan: Teks subjudul "Temukan Perawatan yang Tepat...".
2. **Kategori Tab (Filter)**:
   - Gunakan layout flex menyamping, biarkan *scrollable* secara horizontal di *mobile* (`overflow-x-auto whitespace-nowrap hide-scrollbar`).
   - Simpan kategori yang aktif di `useState('Hair Care')`.
3. **Sub-header Kategori**:
   - Tampilkan sub-label kategori yang aktif, misalnya `HAIR CARE` lalu "Sentuhan Terbaik Untuk Rambutmu".
4. **List Layanan (Mapping)**:
   - Lakukan map pada array layanan dari `detailedServices[activeCategory]`.
   - Render menggunakan komponen `ServiceCatalogCard` yang telah dibuat pada langkah 3.1.
5. **Layout Global**:
   - Bungkus semua *section* ini dengan *container padding* standar, misal `px-4 md:px-8 xl:px-[52px] py-10 md:py-[120px] bg-[#fef8fc]`.
   - Jangan lupa menyertakan komponen CTA dan Footer standar aplikasi di bagian paling bawah.

---

## 5. Ekstraksi Asset

- Jalankan terminal dan gunakan command curl/wget atau browser MCP untuk mengunduh icon dan gambar pendukung (seperti icon bunga, sisir, dan gambar layanan) dari referensi Figma yang diberikan. Simpan pada `public/services/`.

---

## 6. QA Checklist (Validasi Visual 1:1)
Sebelum menandai *task* selesai, wajib periksa hal-hal berikut di browser (Localhost):

1. **Mobile View (lebar < 768px)**:
   - Apakah teks "Our Service" *scaling* dengan baik dan tidak terpotong?
   - Apakah baris kategori (Tabs) bisa di-*scroll* secara horizontal dengan halus (tidak dipaksakan membungkus baris baru secara berantakan)?
   - Apakah kartu layanan ditumpuk secara vertikal (gambar di atas konten)?
2. **Desktop View (lebar > 1280px)**:
   - Apakah layout kartu terbagi menjadi kiri (gambar panjang/tinggi) dan kanan (detail)?
   - Apakah lebar konten dibatasi (*max-width*) agar tidak tampak terentang berlebihan pada layar ultrawide?
3. **Interaktivitas**:
   - Apakah mengklik tab "Nails" merubah daftar layanan di bawahnya ke layanan kuku?
   - Apakah warna tab aktif berubah (bg ungu teks putih)?

Dengan mengikuti panduan ini selangkah demi selangkah, proses implementasi akan berlangsung rapi, bebas dari kode berulang, dan memenuhi standar *engineering* tingkat lanjut.
