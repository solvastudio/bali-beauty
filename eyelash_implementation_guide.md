# Implementation Guide: Services Section (Figma Node 161:781 - Eyelash)

Dokumen ini adalah panduan terperinci untuk mengimplementasikan kategori "Eyelash" ke dalam section "Our Services" pada file `Services.tsx`. Panduan ini dirancang khusus untuk Junior Developer atau AI assistant agar pengerjaannya terstruktur, berprinsip Mobile-First, DRY (Don't Repeat Yourself), dan minim *code smell*.

---

## 1. Context & Objective
- **Tujuan**: Menerjemahkan dan menambahkan data layanan Eyelash ke dalam mekanisme tab dinamis yang sudah ada.
- **Pendekatan**: **Mobile-First Design**. Figma menggunakan layout layar besar yang di-hardcode. Jangan gunakan fixed-width Figma (`w-[796px]`, dll). Manfaatkan grid system bawaan `Services.tsx` (`grid-cols-1 md:grid-cols-2 xl:grid-cols-4`).
- **Figma Node**: `161:781`

---

## 2. Figma MCP Integration Rules (Wajib Diikuti)
1. **Pahami Output Figma**: Output React+Tailwind dari Figma adalah referensi visual. Jangan langsung di-copy-paste.
2. **Reuse Komponen**: Gunakan komponen `ServiceCard.tsx` yang sudah kita buat. Komponen ini menerima properti dinamis seperti `className` dan `imageClassName`.
3. **Pertahankan Sistem Grid**: Gunakan 4-kolom grid yang ada di `Services.tsx` (`xl:grid-cols-4`). Susunan Eyelash bisa dicapai dengan mengatur `col-span` secara pintar.
4. **Mobile First**: Pada layar ponsel (mobile), semua card harus bertumpuk ke bawah (1 kolom) dengan tinggi gambar yang proporsional (misalnya menggunakan `aspect-[4/3]`).

---

## 3. Design Tokens & Layout Strategy

Dari ekstraksi desain Figma, Eyelash terdiri dari 5 kartu layanan dengan layout asimetris pada Desktop:

**Baris 1 (Desktop):**
- **Mega Volume**: Lebar 50% (pendek).
- **Natural**: Lebar 50% (tinggi).

**Baris 2 (Desktop):**
- **Cat Eye**: Lebar 50% (tinggi).
- **Russian Eyelash**: Lebar 25% (pendek).
- **Lainnya**: Lebar 25% (pendek).

### Terjemahan ke Tailwind Grid (`xl:grid-cols-4`):
Kita dapat mencapai tata letak Figma yang kompleks tersebut hanya dengan mengandalkan Grid 4 kolom yang sudah kita miliki:

1. **Mega Volume**: `col-span-1 md:col-span-2 xl:col-span-2` | Tinggi: `xl:h-[467px]`
2. **Natural**: `col-span-1 md:col-span-2 xl:col-span-2` | Tinggi: `xl:h-[632px]`
3. **Cat Eye**: `col-span-1 md:col-span-2 xl:col-span-2` | Tinggi: `xl:h-[618px]`
4. **Russian Eyelash**: `col-span-1 md:col-span-1 xl:col-span-1` | Tinggi: `xl:h-[423px]`
5. **Lainnya**: `col-span-1 md:col-span-1 xl:col-span-1` | Tinggi: `xl:h-[423px]`

---

## 4. Step-by-Step Implementation

### Step 1: Siapkan Assets
Download gambar referensi dan simpan ke folder `public/services/`:
1. `mega-volume.png` (Rectangle 51)
2. `natural.png` (Rectangle 50)
3. `cat-eye.png` (Rectangle 52)
4. `russian-eyelash.png` (Rectangle 53)
5. `lainnya.png` (Rectangle 54)

### Step 2: Modifikasi Data di `Services.tsx`
Karena `Services.tsx` sudah dikonversi menggunakan dictionary (mapping) `servicesByCategory`, kita hanya perlu menambahkan array data untuk "Eyelash".

Tambahkan kode ini ke dalam konstanta `servicesByCategory` di `src/components/Services.tsx`:

```typescript
"Eyelash": [
  {
    title: "Mega Volume",
    description: "Volume ekstra tebal dan dramatis untuk look yang bold & standout.",
    imageSrc: "/services/mega-volume.png", // Sesuaikan nama file gambar
    imageClassName: "aspect-[4/3] md:aspect-[3/2] xl:h-[467px] xl:aspect-auto",
    className: "col-span-1 md:col-span-2 xl:col-span-2",
  },
  {
    title: "Natural",
    description: "Tampilan ringan & natural, seperti bulu mata asli lebih rapi dan panjang.",
    imageSrc: "/services/natural.png",
    imageClassName: "aspect-[4/3] md:aspect-[3/2] xl:h-[632px] xl:aspect-auto",
    className: "col-span-1 md:col-span-2 xl:col-span-2",
  },
  {
    title: "Cat Eye",
    description: "Efek memanjang di ujung luar, menciptakan tampilan mata lebih tajam & lifted.",
    imageSrc: "/services/cat-eye.png",
    imageClassName: "aspect-[4/3] md:aspect-[3/2] xl:h-[618px] xl:aspect-auto",
    className: "col-span-1 md:col-span-2 xl:col-span-2",
  },
  {
    title: "Russian Eyelash",
    description: "Teknik volume halus dan fluffy dengan hasil penuh namun tetap elegan.",
    imageSrc: "/services/russian-eyelash.png",
    imageClassName: "aspect-[4/3] md:aspect-[4/3] xl:h-[423px] xl:aspect-auto",
    className: "col-span-1 md:col-span-1 xl:col-span-1",
  },
  {
    title: "Lainnya",
    description: "Dan perawatan eyelash lainnya",
    imageSrc: "/services/lainnya.png",
    imageClassName: "aspect-[4/3] md:aspect-[4/3] xl:h-[423px] xl:aspect-auto",
    className: "col-span-1 md:col-span-1 xl:col-span-1",
  }
]
```

### Step 3: Pengecekan DRY & No Smell Code
- **Tidak ada komponen baru**: Kita tetap menggunakan `ServiceCard` yang sama persis untuk menjaga *codebase* tetap ramping dan konsisten.
- **Tidak ada class spesifik layout yang bocor**: Ukuran-ukuran dinamis seperti `h-[467px]` hanya aktif di ukuran layar `xl:` (Desktop), sedangkan pada mode tablet dan handphone, kita menggunakan proporsi dinamis `aspect-[4/3]`. Hal ini menghindari rusaknya UI pada layar kecil.
- **Konsistensi Font**: Tipografi "Mega Volume", "Natural", dsb otomatis akan mewarisi `font-sans font-bold` yang sudah ada pada `ServiceCard`.

## 5. QA & Checklist Final
1. Buka browser pada `http://localhost:3000`.
2. Scroll ke bagian Services, lalu klik tab **Eyelash**.
3. Verifikasi apakah ada **5 kartu layanan** yang muncul dan teranimasi dengan baik.
4. Periksa melalui Inspect Element (Mobile View - `390px` atau iPhone): pastikan semua kartu bertumpuk menjadi **satu kolom berbaris vertikal** dan tidak ada elemen yang meluap ke samping (*overflow-x*).
5. Periksa pada Desktop View (lebar `>1280px`): pastikan kartu tersusun seperti Grid masonry (2 baris: baris atas berisi 2 item, baris bawah berisi 3 item). Tinggi dari setiap kartu tidak harus sejajar sempurna jika mengikuti desain figma secara pixel-perfect.
