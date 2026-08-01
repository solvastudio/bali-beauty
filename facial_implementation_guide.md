# Implementation Guide: Services Section (Figma Node 161:195 - Facial)

Dokumen ini adalah panduan terperinci untuk mengimplementasikan kategori "Facial" ke dalam section "Our Services" pada file `Services.tsx`. Panduan ini dirancang khusus untuk Junior Developer atau AI assistant agar pengerjaannya terstruktur, berprinsip Mobile-First, DRY (Don't Repeat Yourself), dan minim *code smell*.

---

## 1. Context & Objective
- **Tujuan**: Menerjemahkan dan menambahkan data layanan Facial ke dalam mekanisme tab dinamis yang sudah ada.
- **Pendekatan**: **Mobile-First Design**. Figma menggunakan layout layar besar yang di-hardcode. Jangan gunakan fixed-width Figma (`w-[780px]`, dll). Manfaatkan grid system bawaan `Services.tsx` (`grid-cols-1 md:grid-cols-2 xl:grid-cols-4`).
- **Figma Node**: `161:195`

---

## 2. Figma MCP Integration Rules (Wajib Diikuti)
1. **Pahami Output Figma**: Output React+Tailwind dari Figma adalah referensi visual. Jangan langsung di-copy-paste.
2. **Reuse Komponen**: Gunakan komponen `ServiceCard.tsx` yang sudah kita buat. Komponen ini menerima properti dinamis seperti `className` dan `imageClassName`.
3. **Pertahankan Sistem Grid**: Gunakan 4-kolom grid yang ada di `Services.tsx` (`xl:grid-cols-4`). Susunan Facial bisa dicapai dengan mengatur `col-span` secara pintar.
4. **Mobile First**: Pada layar ponsel (mobile), semua card harus bertumpuk ke bawah (1 kolom) dengan tinggi gambar yang proporsional (misalnya menggunakan `aspect-[4/3]`).

---

## 3. Design Tokens & Layout Strategy

Dari ekstraksi desain Figma, Facial terdiri dari 6 kartu layanan dengan layout grid asimetris pada Desktop:

**Baris 1 (Desktop):**
- **Classic Facial**: Lebar 50% (tinggi).
- **Detox**: Lebar 25% (pendek).
- **Acne Facial**: Lebar 25% (pendek).

**Baris 2 (Desktop):**
- **Brightning Facial**: Lebar 25% (pendek).
- **Whitening Facial**: Lebar 25% (pendek).
- **Anti Aging Facial**: Lebar 50% (tinggi).

### Terjemahan ke Tailwind Grid (`xl:grid-cols-4`):
Kita dapat mencapai tata letak Figma yang kompleks tersebut hanya dengan mengandalkan Grid 4 kolom yang sudah kita miliki:

1. **Classic Facial**: `col-span-1 md:col-span-2 xl:col-span-2` | Tinggi: `xl:h-[632px]`
2. **Detox**: `col-span-1 md:col-span-1 xl:col-span-1` | Tinggi: `xl:h-[388px]`
3. **Acne Facial**: `col-span-1 md:col-span-1 xl:col-span-1` | Tinggi: `xl:h-[388px]`
4. **Brightning Facial**: `col-span-1 md:col-span-1 xl:col-span-1` | Tinggi: `xl:h-[388px]` (Catatan Figma: memiliki efek flip vertikal `-scale-y-100` -> gunakan `scale-y-[-1]`)
5. **Whitening Facial**: `col-span-1 md:col-span-1 xl:col-span-1` | Tinggi: `xl:h-[388px]` (Catatan Figma: Detox image dengan efek rotasi -> gunakan `scale-x-[-1]`)
6. **Anti Aging Facial**: `col-span-1 md:col-span-2 xl:col-span-2` | Tinggi: `xl:h-[632px]`

---

## 4. Step-by-Step Implementation

### Step 1: Siapkan Assets
Download gambar referensi dan simpan ke folder `public/services/`:
1. `facial-classic.png` (Rectangle 50)
2. `facial-detox.png` (Rectangle 47)
3. `facial-acne.png` (Rectangle 48)
4. `facial-brightning.png` (Rectangle 49)
5. `facial-whitening.png` (Gunakan kembali gambar Rectangle 47 / Detox)
6. `facial-antiaging.png` (Rectangle 51)

### Step 2: Modifikasi Data di `Services.tsx`
Tambahkan kode ini ke dalam konstanta `servicesByCategory` di `src/components/Services.tsx`:

```typescript
"Facial": [
  {
    title: "Classic Facial",
    description: "Perawatan dasar untuk membersihkan, menutrisi, dan menyegarkan kulit wajah.",
    imageSrc: "/services/facial-classic.png",
    imageClassName: "aspect-[4/3] md:aspect-[3/2] xl:h-[632px] xl:aspect-auto",
    className: "col-span-1 md:col-span-2 xl:col-span-2",
  },
  {
    title: "Detox",
    description: "Membantu mengangkat racun dan kotoran, membuat kulit terasa lebih bersih & ringan.",
    imageSrc: "/services/facial-detox.png",
    imageClassName: "aspect-[4/3] md:aspect-[4/3] xl:h-[388px] xl:aspect-auto",
    className: "col-span-1 md:col-span-1 xl:col-span-1",
  },
  {
    title: "Acne Facial",
    description: "Perawatan khusus untuk kulit berjerawat, membantu menenangkan dan mengurangi breakout.",
    imageSrc: "/services/facial-acne.png",
    imageClassName: "aspect-[4/3] md:aspect-[4/3] xl:h-[388px] xl:aspect-auto",
    className: "col-span-1 md:col-span-1 xl:col-span-1",
  },
  {
    title: "Brightning Facial",
    description: "Mencerahkan kulit kusam dan mengembalikan tampilan wajah yang lebih glowing.",
    imageSrc: "/services/facial-brightning.png",
    imageClassName: "aspect-[4/3] md:aspect-[4/3] xl:h-[388px] xl:aspect-auto scale-y-[-1]",
    className: "col-span-1 md:col-span-1 xl:col-span-1",
  },
  {
    title: "Whitening Facial",
    description: "Membantu meratakan warna kulit dan memberikan efek lebih cerah & bersih.",
    imageSrc: "/services/facial-whitening.png",
    imageClassName: "aspect-[4/3] md:aspect-[4/3] xl:h-[388px] xl:aspect-auto scale-x-[-1]",
    className: "col-span-1 md:col-span-1 xl:col-span-1",
  },
  {
    title: "Anti Aging Facial",
    description: "Menyamarkan tanda penuaan, menjaga elastisitas dan kelembutan kulit.",
    imageSrc: "/services/facial-antiaging.png",
    imageClassName: "aspect-[4/3] md:aspect-[3/2] xl:h-[632px] xl:aspect-auto",
    className: "col-span-1 md:col-span-2 xl:col-span-2",
  }
]
```

### Step 3: Pengecekan DRY & No Smell Code
- **Tidak ada komponen baru**: Kita tetap menggunakan `ServiceCard` yang sama persis.
- **Konsistensi Layout**: Grid yang digunakan simetris terbalik antara Baris 1 (50%-25%-25%) dan Baris 2 (25%-25%-50%), memberikan ritme desain yang sangat elegan tanpa harus *hardcode* dimensi.

## 5. QA & Checklist Final
1. Buka browser pada `http://localhost:3000`.
2. Scroll ke bagian Services, lalu klik tab **Facial**.
3. Verifikasi apakah ada **6 kartu layanan** yang muncul dan teranimasi dengan baik.
4. Periksa melalui Inspect Element (Mobile View - `390px` atau iPhone): pastikan semua kartu bertumpuk menjadi satu kolom.
5. Periksa pada Desktop View (lebar `>1280px`): pastikan kartu tersusun selang-seling (Baris 1: Besar Kiri, 2 Kecil Kanan. Baris 2: 2 Kecil Kiri, Besar Kanan).
