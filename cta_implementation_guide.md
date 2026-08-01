# Panduan Implementasi Komponen CTA (Call to Action)

Dokumen ini adalah panduan langkah demi langkah yang sangat detail untuk mengimplementasikan seksi **CTA-3 (Figma Node: 168-1298)** ke dalam proyek `bali_beauty`. Panduan ini dirancang agar mudah diikuti oleh Junior Developer atau AI model.

---

## 1. Persiapan Aset (Assets)

Sebelum menulis kode komponen, kita perlu mengunduh aset gambar dan ikon yang digunakan pada desain CTA.
Terdapat 3 aset yang perlu diunduh berdasarkan respons Figma MCP:
1. **Background Image** (Rectangle 59)
2. **Garis Dekorasi** (Line 13)
3. **Ikon Panah** pada tombol "Book via WhatsApp"

Buat dan jalankan *script* Node.js berikut di root direktori untuk mengunduh aset tersebut ke folder `public/cta/`:

```javascript
// download_cta_assets.js
import fs from 'fs';
import https from 'http'; // MCP menggunakan HTTP localhost
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIR = path.join(__dirname, 'public', 'cta');

if (!fs.existsSync(DIR)) {
  fs.mkdirSync(DIR, { recursive: true });
}

const assets = [
  { url: 'http://localhost:3845/assets/d5d73aed391d43967e57ec00b979e2fee0b30247.png', filename: 'cta-bg.png' },
  { url: 'http://localhost:3845/assets/1b2888745dcabfd7f7b6ac39816230603b5efa93.svg', filename: 'cta-line.svg' },
  { url: 'http://localhost:3845/assets/f4f88888d49fb249c433f711dafcf9bc6b684091.svg', filename: 'arrow-diagonal.svg' }
];

assets.forEach(asset => {
  const file = fs.createWriteStream(path.join(DIR, asset.filename));
  https.get(asset.url, response => {
    response.pipe(file);
    file.on('finish', () => {
      file.close();
      console.log(`Berhasil mengunduh: ${asset.filename}`);
    });
  }).on('error', err => {
    fs.unlink(asset.filename, () => {});
    console.error(`Gagal mengunduh ${asset.filename}:`, err.message);
  });
});
```

Jalankan script dengan: `node download_cta_assets.js`

---

## 2. Struktur Komponen (Mobile-First)

Buat file baru di `src/components/Cta.tsx`.

Gunakan prinsip **Mobile-First**. Artinya, kita akan mendesain *layout* dasar untuk layar *smartphone* terlebih dahulu menggunakan class Tailwind standar, lalu menambahkan breakpoint `md:` dan `lg:` untuk menyesuaikan ukurannya agar 1:1 dengan desain Figma desktop.

### Aturan Desain Proyek:
- Warna teks gelap: `text-brand-dark` (`#1a191d`)
- Warna latar kotak CTA: `bg-[#f6ebdd]` (bisa menggunakan `bg-[rgba(246,235,221,1)]` atau var yang ada)
- Teks miring / serif: Gunakan `font-accent` dan `italic`.
- Typography: Gunakan `font-sans` untuk font utama (Plus Jakarta Sans).

---

## 3. Langkah Implementasi (Step-by-Step)

### Step 3.1: Buat Struktur Wrapper Utama
Gunakan gambar latar belakang dengan efek *overlay* gelap.

```tsx
import { cn } from "@/lib/utils";

export default function Cta() {
  return (
    <section className="relative w-full overflow-hidden flex items-center justify-center py-16 md:py-32 lg:h-[989px]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/cta/cta-bg.png" 
          alt="Salon Background" 
          className="w-full h-full object-cover"
        />
        {/* Dark Overlay (sesuai Figma: rgba(82,73,80,0.53)) */}
        <div className="absolute inset-0 bg-[#524950]/55" />
      </div>

      {/* Konten akan dimasukkan di sini (Step 3.2) */}
    </section>
  );
}
```

### Step 3.2: Buat Kotak CTA (The Card)
Di dalam `section` di atas, tambahkan kontainer untuk kartu pemesanan.

```tsx
      {/* CTA Card (Z-index agar di atas background) */}
      <div className="relative z-10 w-[90%] max-w-[727px] bg-[#f6ebdd] rounded-[20px] px-6 py-10 md:px-[30px] md:py-[60px] flex flex-col items-center text-center shadow-2xl">
        {/* Typografi (Step 3.3) */}
      </div>
```

### Step 3.3: Struktur Typografi Judul
Perhatikan komposisi teks "Book your hair", garis lurus, "moment", dan "today". Di mobile kita gunakan font lebih kecil, sedangkan di desktop (`lg:`) kita gunakan ukuran spesifik Figma (`64px`).

Masukkan ini ke dalam CTA Card:

```tsx
        {/* Baris 1: Book your hair */}
        <h2 className="font-sans font-medium text-4xl lg:text-[64px] text-brand-dark tracking-[-1.28px] leading-tight lg:leading-[81px] capitalize m-0">
          Book your hair
        </h2>

        {/* Baris 2: Garis + Moment + Today */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 lg:gap-[10px] mt-0 lg:mt-0">
          {/* Garis Horizontal (hanya tampil di desktop/tablet atau dikecilkan di mobile) */}
          <div className="hidden sm:block w-[100px] lg:w-[205px]">
            <img src="/cta/cta-line.svg" alt="" className="w-full" />
          </div>
          
          <div className="flex gap-2 text-4xl lg:text-[64px] tracking-[-1.28px] leading-tight lg:leading-[81px]">
            <span className="font-sans font-medium text-brand-dark capitalize">
              moment
            </span>
            <span className="font-accent italic font-medium text-[#524950] capitalize">
              today
            </span>
          </div>
        </div>
```

### Step 3.4: Deskripsi & Tombol WhatsApp
Tepat di bawah judul, tambahkan deskripsi dan tombol `Book via WhatsApp`.

```tsx
        {/* Deskripsi */}
        <p className="font-sans font-normal text-base md:text-[28px] text-brand-dark tracking-[-0.56px] leading-relaxed lg:leading-normal max-w-[667px] mt-6 lg:mt-[50px] mb-8 lg:mb-[50px]">
          Booking hanya butuh 1 menit. Tim kami siap bantu rekomendasikan treatment terbaik untuk kamu.
        </p>

        {/* Button WhatsApp */}
        <a 
          href="https://wa.me/6281234567890" // Ganti dengan nomor asli nanti
          target="_blank"
          rel="noreferrer"
          className="group flex items-center justify-center gap-2 px-6 py-3 lg:pl-[28px] lg:pr-[24px] lg:py-[14px] border-2 border-brand-dark rounded-[30px] text-brand-dark hover:bg-brand-dark hover:text-[#f6ebdd] transition-colors duration-300 shadow-[0px_2px_6px_0px_rgba(181,132,174,0.08),0px_6px_16px_0px_rgba(181,132,174,0.12)] cursor-pointer"
        >
          <span className="font-sans font-medium text-sm lg:text-[16px] uppercase whitespace-nowrap">
            Book via WhatsApp
          </span>
          <img 
            src="/cta/arrow-diagonal.svg" 
            alt="Arrow" 
            className="w-5 h-5 lg:w-[22px] lg:h-[22px] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 brightness-0 group-hover:brightness-0 group-hover:invert"
          />
        </a>
```

*(Perhatikan trik `brightness-0` dan `invert` pada panah agar ikon berubah menjadi putih saat tombol di-hover jika latar menjadi gelap).*

---

## 4. Validasi Akhir (Checklist)
Junior dev atau AI agent wajib memvalidasi hal-hal berikut setelah menulis kode di atas:
- [ ] Buka halaman utama dan lihat apakah seksi CTA muncul dengan benar.
- [ ] Bandingkan secara visual komponen di resolusi layar 1728px dengan *screenshot* referensi dari `get_screenshot`. Margin dan padding vertikal/horizontal harus sangat mirip.
- [ ] Uji responsivitas dengan mengecilkan layar ke resolusi *mobile* (misal iPhone 12/14 di DevTools). Teks tidak boleh terpotong dan padding harus menyusut dengan proporsional.
- [ ] Uji efek *hover* pada tombol pemesanan WhatsApp (teks & ikon panah harus merespons interaksi kursor).
- [ ] Pastikan tidak ada pesan error/peringatan pada console linting `eslint` maupun `tsc`.
