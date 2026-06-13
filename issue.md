# Implementasi UI: Bali Beauty (Figma Node 12-1020) - Footer Section

## Konteks dan Tujuan
Tugas ini adalah mengimplementasikan komponen **Footer** dari desain Figma menggunakan pendekatan **Mobile-First**. Desain Figma diperuntukkan bagi Desktop, sehingga Anda wajib membuat layout awalnya menyesuaikan layar mobile (kolom ditumpuk secara vertikal), kemudian menyesuaikan ukuran (scaling) dan posisinya untuk Desktop menggunakan *breakpoint* Tailwind (`md:`, `lg:`).

**PENTING**: Panduan ini ditujukan untuk diikuti langkah demi langkah secara presisi oleh junior developer atau agen AI.

## Informasi Desain
- **Figma Node**: `12-1020` (Footer)
- **Warna Latar (Background)**: `#f0e5e1`
- **Elemen Utama**:
  1. **Logo Utama**: Berada di pojok kiri atas (Desktop).
  2. **Navigasi 4 Kolom**: GENERAL, SUPPORT, TERMS, ADDRESS. (Font: `Plus Jakarta Sans`, 20px, uppercase, text-black).
  3. **Social Media (Follow Us)**: Ikon Instagram, TikTok, Facebook F, X dengan latar bundar hitam (`#1a191d`).
  4. **Teks Besar "BALI BEAUTY"**: Terdapat teks watermark raksasa (128px) di pojok kanan bawah.
  5. **Copyright**: "SOLVA STUDIO ALL RIGHTS RESERVED" di pojok kiri bawah.

---

## Langkah-Langkah Implementasi Detail

### Langkah 1: Persiapan Aset
1. Anda perlu mengunduh 5 gambar/aset dari Figma:
   - Logo Bali Beauty (Node `12:1023`)
   - Ikon Instagram (Node `12:1052`)
   - Ikon TikTok (Node `12:1054`)
   - Ikon Facebook F (Node `12:1056`)
   - Ikon X/Twitter (Node `12:1058`)
2. Simpan semua aset ke direktori `/public/footer/` (buat foldernya jika belum ada). Gunakan nama yang sesuai (misal: `logo-footer.png`, `icon-ig.png`, `icon-tiktok.png`, `icon-fb.png`, `icon-x.png`).

### Langkah 2: Buat Komponen `Footer.tsx`
1. Cek apakah `src/components/Footer.tsx` sudah ada. Jika ada, timpa/edit isinya. Jika belum ada, buat baru.
2. Gunakan *functional component* React.
3. Import fungsi pembantu seperti `cn` dari `@/lib/utils` jika diperlukan.

### Langkah 3: Implementasi Struktur HTML & Tailwind (Mobile-First)

Terapkan prinsip *Mobile-First* dengan menyusun konten secara bertumpuk (vertikal) untuk layar kecil, kemudian menyesuaikannya (horizontal/grid) pada ukuran desktop. Karena proyek ini mengadopsi layout berskala presisi tinggi (1:1 scaling dengan Javascript) pada komponen desktop-nya (seperti `AboutUs` dan `Products`), **sangat disarankan** untuk memakai struktur ganda: satu untuk `lg:hidden` (Mobile Flow) dan satu untuk `hidden lg:block` (Desktop Absolute/Scaled Layout).

**1. Container Mobile (`lg:hidden`)**
- Gunakan `<footer className="bg-[#f0e5e1] text-black font-sans px-6 py-12 flex flex-col gap-10">`.
- **Bagian Atas**: Tampilkan Logo `w-[150px] md:w-[200px]`.
- **Navigasi**: Gunakan `grid grid-cols-2 md:grid-cols-4 gap-8`. Tiap grup navigasi memiliki judul (`text-lg font-medium mb-4`) dan list link (`flex flex-col gap-3 text-base opacity-80`).
- **Social Media**: 
  - Judul "Follow Us" (text-base font-medium).
  - Flex container untuk 4 ikon (bg bundar `#1a191d`, padding, logo disesuaikan).
- **Bagian Bawah**: 
  - Teks watermark "BALI BEAUTY" diubah menjadi responsif `text-[40px] sm:text-[60px] font-semibold text-center opacity-30` agar tidak memakan layar.
  - Teks Copyright `SOLVA STUDIO ALL RIGHTS RESERVED` (text-xs text-center).

**2. Container Desktop Presisi 1:1 (`hidden lg:flex`)**
- Ikuti persis gaya komponen lain: buat container utama dengan lebar dinamis dan atur tinggi tetap berdasarkan `scale` (`window.innerWidth / 1728`).
- Dalam container yang di-scale, buat `div` berukuran `w-[1728px] h-[750px]` (estimasi tinggi footer Figma, cek posisi top "BALI BEAUTY" yang ada di `603px` + tinggi `140px` = `743px`, jadi tinggi sekitar `800px` atau `750px`).
- Letakkan elemen-elemen di dalamnya secara **absolute** sesuai dengan titik koordinat *left* dan *top* dari Node Figma:
  - **Logo**: `absolute left-[-57px] top-[2px] w-[409px] h-[409px]`.
  - **Navigasi Kolom (Node 12:1024)**: `absolute flex gap-[100px] items-start left-[calc(41.67%+19px)] top-[111px] w-[936px]`.
    - Kolom 1 (GENERAL): `w-[172px] gap-[50px] ...`
    - Kolom 2 (SUPPORT): `w-[123px] gap-[50px] ...`
    - Kolom 3 (TERMS): `w-[123px] gap-[50px] ...`
    - Kolom 4 (ADDRESS): `w-[268px] gap-[37px] ...`
  - **Social Media (Follow Us)**: 
    - Teks "Follow Us": `absolute left-[calc(4.17%-19px)] top-[432px]`.
    - Ikon-ikon: `absolute flex gap-[20px] items-center left-[calc(4.17%-19px)] top-[478px]`. Tiap ikon `size-[60px] bg-[#1a191d] rounded-[30px] p-[15px]`.
  - **Watermark "BALI BEAUTY"**: `absolute left-[calc(54.17%-8px)] top-[603px] text-[128px] font-semibold`.
  - **Copyright**: `absolute left-[7px] top-[706px] text-[20px]`.

### Langkah 4: Integrasi Komponen
1. Jika footer ditujukan untuk tampil di semua halaman, letakkan komponen `<Footer />` di dalam file `src/routes/__root.tsx`.
2. Jika footer hanya di beranda, impor dan pasang di `src/routes/index.tsx` di bagian terbawah `main` atau `div` utama. (Cek *best practice* rute pada *codebase* ini).

### Langkah 5: Verifikasi
1. Jalankan `npm run dev`.
2. Uji menggunakan *Developer Tools*:
   - **Mode Mobile/Tablet**: Pastikan konten dapat digulir dengan baik, tidak tumpang tindih (*overlapping*), dan menggunakan urutan logis.
   - **Mode Desktop**: Pastikan proporsi elemen dan posisi letaknya 100% sama dengan ukuran di Figma (manfaatkan *script scale* pada window resize). Pastikan elemen absolute diletakkan relatif terhadap kontainer induk `w-[1728px]`.

## Ringkasan Aturan (Checklist)
- [ ] Unduh 5 aset gambar ke `/public/footer/`.
- [ ] Pisahkan render layout menjadi 2 bagian untuk mendapatkan kesempurnaan 1:1 di Desktop (Absolute Scaled Layout) dan keindahan fungsional di Mobile (Flow Layout).
- [ ] Penggunaan properti CSS yang tepat dari Tailwind tanpa menulis inline-style yang berlebihan (kecuali untuk `height` dan `transform` yang dinamis).
- [ ] Validasi *responsiveness* dari ukuran terkecil `320px` hingga `1920px`.

---
**Tugas Anda Selanjutnya**: Baca panduan ini dan mulai eksekusi dari Langkah 1 sampai selesai. Jangan lupa mengunduh aset gambar dengan benar menggunakan command line!
