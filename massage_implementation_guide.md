# Implementation Guide: Services Section (Figma Node 161:250 - Massage)

Dokumen ini adalah panduan terperinci untuk mengimplementasikan kategori "Massage" ke dalam section "Our Services" pada file `Services.tsx`. Panduan ini dirancang khusus untuk Junior Developer atau AI assistant agar pengerjaannya terstruktur, berprinsip Mobile-First, DRY (Don't Repeat Yourself), dan minim *code smell*.

---

## 1. Context & Objective
- **Tujuan**: Menerjemahkan dan menambahkan data layanan Massage ke dalam mekanisme tab dinamis yang sudah ada.
- **Pendekatan**: **Mobile-First Design**. Figma menggunakan layout layar besar yang di-hardcode. Jangan gunakan fixed-width Figma (`w-[780px]`, dll). Manfaatkan grid system bawaan `Services.tsx` (`grid-cols-1 md:grid-cols-2 xl:grid-cols-4`).
- **Figma Node**: `161:250`

---

## 2. Figma MCP Integration Rules (Wajib Diikuti)
1. **Pahami Output Figma**: Output React+Tailwind dari Figma adalah referensi visual. Jangan langsung di-copy-paste.
2. **Reuse Komponen**: Gunakan komponen `ServiceCard.tsx` yang sudah kita buat. Komponen ini menerima properti dinamis seperti `className` dan `imageClassName`.
3. **Pertahankan Sistem Grid**: Gunakan 4-kolom grid yang ada di `Services.tsx` (`xl:grid-cols-4`). Susunan Massage bisa dicapai dengan mengatur `col-span` secara pintar.
4. **Mobile First**: Pada layar ponsel (mobile), semua card harus bertumpuk ke bawah (1 kolom) dengan tinggi gambar yang proporsional (misalnya menggunakan `aspect-[4/3]`).

---

## 3. Design Tokens & Layout Strategy

Dari ekstraksi desain Figma, Massage terdiri dari 3 kartu layanan dengan layout asimetris (satu baris) pada Desktop:

**Satu Baris (Desktop):**
- **Balinese Massage**: Lebar 50% (tinggi).
- **Lulur**: Lebar 25% (pendek).
- **Lainnya**: Lebar 25% (pendek).

### Terjemahan ke Tailwind Grid (`xl:grid-cols-4`):
Kita dapat mencapai tata letak Figma yang rapi tersebut hanya dengan mengandalkan Grid 4 kolom yang sudah kita miliki:

1. **Balinese Massage**: `col-span-1 md:col-span-2 xl:col-span-2` | Tinggi: `xl:h-[632px]`
2. **Lulur**: `col-span-1 md:col-span-1 xl:col-span-1` | Tinggi: `xl:h-[388px]`
3. **Lainnya**: `col-span-1 md:col-span-1 xl:col-span-1` | Tinggi: `xl:h-[388px]`

---

## 4. Step-by-Step Implementation

### Step 1: Siapkan Assets
Download gambar referensi dan simpan ke folder `public/services/`:
1. `massage-balinese.png` (Rectangle 50)
2. `massage-lulur.png` (Rectangle 47)
3. `massage-lainnya.png` (Rectangle 48)

### Step 2: Modifikasi Data di `Services.tsx`
Tambahkan kode ini ke dalam konstanta `servicesByCategory` di `src/components/Services.tsx`:

```typescript
"Massage": [
  {
    title: "Balinese Massage",
    description: "Pijatan tradisional dengan teknik lembut hingga medium untuk merilekskan tubuh dan melancarkan sirkulasi.",
    imageSrc: "/services/massage-balinese.png",
    imageClassName: "aspect-[4/3] md:aspect-[3/2] xl:h-[632px] xl:aspect-auto",
    className: "col-span-1 md:col-span-2 xl:col-span-2",
  },
  {
    title: "Lulur",
    description: "Eksfoliasi tubuh untuk mengangkat sel kulit mati, membuat kulit lebih halus, cerah, dan segar.",
    imageSrc: "/services/massage-lulur.png",
    imageClassName: "aspect-[4/3] md:aspect-[4/3] xl:h-[388px] xl:aspect-auto",
    className: "col-span-1 md:col-span-1 xl:col-span-1",
  },
  {
    title: "Lainnya",
    description: "Dan perawatan Massage lainnya",
    imageSrc: "/services/massage-lainnya.png",
    imageClassName: "aspect-[4/3] md:aspect-[4/3] xl:h-[388px] xl:aspect-auto",
    className: "col-span-1 md:col-span-1 xl:col-span-1",
  }
]
```

### Step 3: Pengecekan DRY & No Smell Code
- **Tidak ada komponen baru**: Kita tetap menggunakan `ServiceCard` yang sama persis.
- **Konsistensi Layout**: Grid yang digunakan (50%-25%-25%) langsung mengisi penuh satu baris pada `xl:grid-cols-4` (2+1+1 = 4 kolom) sehingga tidak ada *white space* berlebih. Pada ukuran menengah (tablet `md:`), Balinese Massage memakan satu baris sendiri (2 kolom), disusul Lulur (1 kolom) dan Lainnya (1 kolom) di baris bawahnya.

## 5. QA & Checklist Final
1. Buka browser pada `http://localhost:3000`.
2. Scroll ke bagian Services, lalu klik tab **Massage**.
3. Verifikasi apakah ada **3 kartu layanan** yang muncul dan teranimasi dengan baik.
4. Periksa melalui Inspect Element (Mobile View - `390px` atau iPhone): pastikan semua kartu bertumpuk menjadi satu kolom vertikal.
5. Periksa pada Desktop View (lebar `>1280px`): pastikan kartu tersusun sejajar pada satu baris dengan Balinese Massage menjadi gambar yang paling dominan di sebelah kiri.
