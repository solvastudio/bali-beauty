# Implementation Guide: Services Section (Figma Node 161:287 - Waxing)

Dokumen ini adalah panduan terperinci untuk mengimplementasikan kategori "Waxing" ke dalam section "Our Services" pada file `Services.tsx`. Panduan ini dirancang khusus untuk Junior Developer atau AI assistant agar pengerjaannya terstruktur, berprinsip Mobile-First, DRY (Don't Repeat Yourself), dan minim *code smell*.

---

## 1. Context & Objective
- **Tujuan**: Menerjemahkan dan menambahkan data layanan Waxing ke dalam mekanisme tab dinamis yang sudah ada.
- **Pendekatan**: **Mobile-First Design**. Figma menggunakan layout layar besar yang di-hardcode. Jangan gunakan fixed-width Figma (`w-[1062px]`, dll). Manfaatkan grid system bawaan `Services.tsx` (`grid-cols-1 md:grid-cols-2 xl:grid-cols-4`).
- **Figma Node**: `161:287`

---

## 2. Figma MCP Integration Rules (Wajib Diikuti)
1. **Pahami Output Figma**: Output React+Tailwind dari Figma adalah referensi visual. Jangan langsung di-copy-paste.
2. **Reuse Komponen**: Gunakan komponen `ServiceCard.tsx` yang sudah kita buat. Komponen ini menerima properti dinamis seperti `className` dan `imageClassName`.
3. **Pertahankan Sistem Grid**: Gunakan 4-kolom grid yang ada di `Services.tsx` (`xl:grid-cols-4`). Susunan Waxing bisa dicapai dengan mengatur `col-span` secara pintar.
4. **Mobile First**: Pada layar ponsel (mobile), semua card harus bertumpuk ke bawah (1 kolom) dengan tinggi gambar yang proporsional (misalnya menggunakan `aspect-[4/3]`).

---

## 3. Design Tokens & Layout Strategy

Dari ekstraksi desain Figma, Waxing merupakan kategori yang sangat simpel, karena hanya terdiri dari **1 kartu layanan** (Body Wax) yang berukuran ekstra besar di Desktop:

**Layout (Desktop):**
- **Body Wax**: Memakan hampir seluruh lebar area kontainer (lebar ~1062px pada Figma) dengan tinggi yang signifikan.

### Terjemahan ke Tailwind Grid (`xl:grid-cols-4`):
Karena hanya ada satu kartu, kita akan membuatnya mengisi seluruh lebar grid desktop (4 kolom) atau setidaknya 3 kolom di tengah agar tidak terlalu *stretch*, tapi demi konsistensi *responsive design*, paling aman adalah membuatnya responsif proporsional dan diletakkan terpusat.

Kita dapat menggunakan pengaturan span ini:
1. **Body Wax**: `col-span-1 md:col-span-2 xl:col-span-4` (mengisi penuh grid) atau dengan `max-w-4xl mx-auto` agar lebarnya terkunci pada ukuran estetis (mirip 1062px) dan terpusat (centered).
2. **Tinggi**: Pada desktop, tinggi gambar mencapai `784px`.

---

## 4. Step-by-Step Implementation

### Step 1: Siapkan Assets
Download gambar referensi dan simpan ke folder `public/services/`:
1. `waxing-bodywax.png` (Rectangle 50) - `http://localhost:3845/assets/b6c335e5949495ce71b3eab6d16691d417a229d9.png`

### Step 2: Modifikasi Data di `Services.tsx`
Tambahkan kode ini ke dalam konstanta `servicesByCategory` di `src/components/Services.tsx`:

```typescript
"Waxing": [
  {
    title: "Body Wax",
    description: "Perawatan pengangkatan bulu menyeluruh untuk kulit halus, bersih, dan tahan lebih lama. Tersedia pilihan area sesuai kebutuhan—tidak harus full body.",
    imageSrc: "/services/waxing-bodywax.png",
    imageClassName: "aspect-[4/3] md:aspect-[2/1] xl:h-[784px] xl:aspect-auto",
    className: "col-span-1 md:col-span-2 xl:col-span-4 w-full xl:max-w-[1062px] mx-auto",
  }
]
```
*(Perhatikan penggunaan `w-full xl:max-w-[1062px] mx-auto` pada `className` untuk meniru sifat *centered max-width* dari Figma tanpa memaksakan fixed width pada perangkat yang lebih kecil)*.

### Step 3: Pengecekan DRY & No Smell Code
- **Tidak ada komponen baru**: Kita tetap menggunakan `ServiceCard` yang sama persis.
- **Konsistensi Layout**: `col-span-4` dipadukan dengan `mx-auto` memastikan satu-satunya kartu ini akan mengisi grid namun tertata rapi di tengah halaman pada layar ekstra besar, meniru estetika Figma.

## 5. QA & Checklist Final
1. Buka browser pada `http://localhost:3000`.
2. Scroll ke bagian Services, lalu klik tab **Waxing**.
3. Verifikasi apakah ada **1 kartu layanan besar** yang muncul dan teranimasi dengan baik.
4. Periksa melalui Inspect Element (Mobile View - `390px` atau iPhone): pastikan kartu mengisi penuh lebar dengan rasio proporsional (aspect 4/3).
5. Periksa pada Desktop View (lebar `>1280px`): pastikan kartu tersusun terpusat (centered) di tengah grid dengan lebar maksimum sesuai desain Figma (~1062px) dan gambar yang tinggi (`784px`).
