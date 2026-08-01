# Implementation Guide: Services Section (Figma Node 161:748)

Dokumen ini adalah panduan detail untuk mengonversi design Figma "Our Services" menjadi kode React (menggunakan framework yang ada, e.g., TanStack Start + Tailwind CSS v4). Panduan ini dirancang untuk Junior Developer atau AI assistant agar implementasinya terstruktur, *responsive* (mobile-first), *maintainable*, DRY, dan tanpa *code smell*.

---

## 1. Context & Objective
- **Tujuan**: Membangun section "Our Services" (Fix-Nails-Navigate).
- **Pendekatan**: **Mobile-First Design**. Desain asli Figma adalah layout desktop berukuran besar (layar gede). Implementasi DILARANG keras hanya menyalin paste (copy-paste) Tailwind dari Figma tanpa melakukan penyesuaian untuk layar mobile terlebih dahulu. 
- **Figma Node**: `161:748`
- **Referensi Design**: https://www.figma.com/design/I4I98jEJuKrW0kCuDXD8Tk/PORTOFOLIO-FINALLLLLLL?node-id=161-748&m=dev

---

## 2. Figma MCP Integration Rules (Wajib Diikuti!)
Aturan berikut mendefinisikan bagaimana menerjemahkan Figma ke kode pada proyek ini, dan wajib diikuti untuk setiap perubahan berbasis Figma:

1. **Required Flow (Do not skip)**:
   - Jalankan `get_design_context` pertama kali untuk mendapatkan representasi struktural node Figma.
   - Jika response terlalu besar/terpotong, gunakan `get_metadata` lalu panggil kembali `get_design_context` khusus untuk node yang dibutuhkan.
   - Jalankan `get_screenshot` sebagai referensi visual.
   - **Hanya mulai implementasi setelah mendapatkan konteks dan screenshot.** Download aset jika diperlukan.
   - Konversikan output (React + Tailwind asli) ke dalam konvensi proyek ini (gunakan variabel/token warna proyek, komponen reusable, tipografi yang sudah ada).
   - Validasi hasil akhir dengan Figma (1:1 look and behavior).

2. **Implementation Rules**:
   - Anggap output dari Figma MCP sebagai referensi desain dan perilaku, BUKAN kode final (banyak utility Figma yang redundan/tidak rapi).
   - Ganti *Tailwind utility classes* yang dihasilkan Figma dengan utilitas/sistem desain utama proyek ini jika sudah tersedia.
   - *Reuse* komponen yang sudah ada (buttons, typography, wrappers) daripada membuat ulang dari awal.
   - Gunakan color system, skala tipografi, dan *spacing tokens* dari proyek.
   - Utamakan visual paritas (1:1) dengan Figma untuk Desktop. Untuk responsivitas (Mobile/Tablet), terapkan standar desain yang masuk akal dan rapi.

---

## 3. Design Tokens & Extracted Data

Dari hasil ekstraksi *design context*, kita mendapatkan *design tokens* berikut:

### Colors
- **Background Section**: `#fef8fc`
- **Primary Text (Dark)**: `#1a191d`
- **Accent Light Purple (Subtitle)**: `#ac83c3`
- **Accent Dark Purple (Tabs / Buttons)**: `#b584ae`

### Typography
- **Heading**: `Plus Jakarta Sans` (Medium, SemiBold) untuk tabs dan judul service.
- **Stylized Text**: `Canela Text Trial` (Medium Italic) pada kata "rambut dan kecantikan".

### Data Structure (DRY Principle)
Jangan hardcode setiap tab atau card. Buat struktur data di luar komponen React:

```typescript
const TABS = [
  "Hair Care",
  "Nails",
  "Eyelash",
  "Facial",
  "Massage",
  "Waxing"
];

const SERVICES = [
  {
    title: "Basic",
    description: "Pewarnaan kuku basic",
    image: "/assets/service-basic.webp" // Ganti dengan path aset yang sesuai nanti
  },
  {
    title: "Nail Art",
    description: "Desain kuku sesuai gaya & preferensi",
    image: "/assets/service-nail-art.webp"
  }
];
```

---

## 4. Mobile-First & Responsive Layout Strategy (SANGAT PENTING)

Figma menggunakan fix widths (seperti `w-[1070px]` atau `w-[796px]`) dan `px-[52px]`. **JANGAN gunakan fix width ini secara langsung!** Gunakan kelas dinamis dan responsif dari Tailwind.

### A. Section Container
- **Mobile**: Padding wajar (misal: `px-4 py-12`).
- **Desktop**: Samakan dengan Figma (`md:px-[52px] md:py-[60px]`).
- **Class**: `w-full flex flex-col items-center bg-[#fef8fc] px-4 md:px-[52px] py-12 md:py-[60px]`

### B. Header / Title Text
- **Mobile**: Ukuran font dikecilkan agar tidak menabrak batas pinggir layar. Gunakan `text-center`.
- **Desktop**: `text-[40px]`.
- Pastikan teks italic `Canela Text Trial` dan layout "rambut dan kecantikan" dirender dalam satu elemen responsif tanpa baris terpotong secara aneh.

### C. Tabs (Filter Categories)
- **Figma Desktop**: Tersebar horizontal menggunakan `flex-wrap` atau baris panjang.
- **Mobile-First Implementation**: Pada mobile, tabs panjang akan hancur. Buat container flex dengan `overflow-x-auto` (horizontal scroll) dan sembunyikan scrollbar (`no-scrollbar`), atau gunakan grid responsif/flex-wrap.
- **Class**: `flex w-full overflow-x-auto gap-4 md:gap-[30px] md:justify-center md:flex-wrap pb-2`

### D. Service Cards Layout
- **Figma Desktop**: Sejajar mendatar (`flex-row` dengan `w-[796px]`).
- **Mobile-First Implementation**: Susun vertikal dengan CSS Grid atau Flex Column untuk layar kecil.
- **Class**: `grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-[30px] w-full max-w-7xl`

---

## 5. Step-by-Step Implementation Guide

Berikut adalah langkah-langkah implementasi yang bersih dari *code smell*.

### Step 1: Buat Reusable Component `ServiceTabItem`
Figma menghasilkan class redundan seperti `[word-break:break-word]`, `relative`, `shrink-0`. HAPUS SEMUA.

```tsx
// Komponen Tab
interface ServiceTabItemProps {
  label: string;
  isActive?: boolean;
  onClick: () => void;
}

export function ServiceTabItem({ label, isActive, onClick }: ServiceTabItemProps) {
  return (
    <button
      onClick={onClick}
      className={`
        flex items-center justify-center px-6 py-3 rounded-full border border-[#b584ae] whitespace-nowrap transition-colors duration-200
        ${isActive 
          ? "bg-[#b584ae] text-[#fef8fc] font-semibold" 
          : "bg-transparent text-[#1a191d] font-medium hover:bg-[#b584ae]/10"}
      `}
    >
      <span className="text-base md:text-[24px] tracking-[-0.48px] capitalize">
        {label}
      </span>
    </button>
  );
}
```

### Step 2: Buat Reusable Component `ServiceCard`
Jangan hardcode tinggi gambar menjadi `h-[632px]`. Buat aspect-ratio atau responsive height.

```tsx
// Komponen Card
interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
}

export function ServiceCard({ title, description, image }: ServiceCardProps) {
  return (
    <div className="flex flex-col gap-4 w-full group cursor-pointer">
      {/* Image Container */}
      <div className="w-full h-[350px] md:h-[500px] lg:h-[632px] rounded-[20px] overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
        />
      </div>
      {/* Content */}
      <div className="flex flex-col gap-2">
        <h3 className="font-medium text-2xl md:text-[32px] tracking-[-0.64px] text-[#1a191d]">
          {title}
        </h3>
        <p className="font-normal text-lg md:text-[24px] tracking-[-0.48px] text-[#1a191d]">
          {description}
        </p>
      </div>
    </div>
  );
}
```

### Step 3: Susun Main Section (`ServicesSection.tsx`)
Gunakan perulangan pada data `TABS` dan `SERVICES` untuk mematuhi prinsip DRY.

```tsx
export function ServicesSection() {
  const [activeTab, setActiveTab] = useState("Nails"); // State UI

  return (
    <section className="bg-[#fef8fc] flex flex-col items-center w-full px-4 md:px-[52px] py-16 md:py-[60px]">
      
      {/* 1. Header (Our Services) */}
      <div className="flex flex-col items-center text-center gap-2 mb-8 md:mb-[100px] max-w-4xl">
        <span className="text-[#ac83c3] text-xl md:text-[28px] font-medium tracking-[-0.56px]">
          Our Services
        </span>
        <h2 className="text-[#1a191d] text-3xl md:text-[40px] tracking-[-0.8px] leading-tight">
          Perawatan profesional untuk <br className="hidden md:block" />
          <span className="font-['Canela_Text_Trial'] italic font-medium">rambut dan kecantikan</span>
        </h2>
      </div>

      {/* 2. Tabs Horizontal Scroll (Mobile) / Flex Wrap (Desktop) */}
      <div className="flex w-full overflow-x-auto no-scrollbar gap-4 md:gap-[30px] md:justify-center mb-10 md:mb-[100px] pb-4">
        {TABS.map((tab) => (
          <ServiceTabItem 
            key={tab} 
            label={tab} 
            isActive={activeTab === tab} 
            onClick={() => setActiveTab(tab)} 
          />
        ))}
      </div>

      {/* 3. Service Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-[30px] w-full max-w-[1640px] mb-12 md:mb-[100px]">
        {SERVICES.map((service, index) => (
          <ServiceCard key={index} {...service} />
        ))}
      </div>

      {/* 4. Action Button (Lihat Semua) */}
      <button className="flex items-center justify-center gap-2 border-2 border-[#1a191d] rounded-[30px] px-6 py-3 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300">
        <span className="uppercase text-[#1a191d] font-medium text-sm md:text-[16px]">
          Lihat Semua Service
        </span>
        <svg /* Insert the arrow vector SVG here, use proper Lucide React icon if possible like ArrowUpRight */ />
      </button>

    </section>
  );
}
```

---

## 6. Verifikasi & Checklist Akhir
Sebelum mengirimkan Pull Request / menyelesaikan Task, periksa poin-poin berikut:

- [ ] **Mobile Responsive**: Periksa di layar *DevTools mobile* (mis. iPhone 12/14, lebar `390px`). Apakah teks terpotong? Apakah Tabs bisa di-*scroll horizontal*? Apakah layout kartu ditumpuk atas-bawah dengan rapi?
- [ ] **Desktop Parity**: Bandingkan dengan tangkapan layar (screenshot) Figma Desktop. Jarak antar elemen (`gap-[100px]`, `gap-[30px]`) harus serupa dengan referensi.
- [ ] **No Junk CSS Classes**: Tidak ada kelas dari Figma yang tidak berguna (seperti `shrink-0 relative` yang berlebihan) di dalam kode.
- [ ] **Interactivity**: Tab berubah warna ketika ditekan. Tombol "Lihat Semua" memiliki efek hover animasi kecil. Gambar memiliki efek transisi halus saat `hover`.
- [ ] **Lint & Build**: Jalankan `npm run dev` dan pastikan tidak ada warning atau code smell dari ESLint maupun TypeScript.
