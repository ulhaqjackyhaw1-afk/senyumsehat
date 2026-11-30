# Design System v2.0 — Senyum Sehat Nusantara

Desain ulang untuk **Next.js + Tailwind + Motion**. Fokus: **tampilan desktop full-width**, banyak transisi dan animasi, tetap bersih dan mudah dibaca.

**Konsep:** *Fresh Clinic Editorial* — segar seperti klinik modern, rapi seperti majalah, hidup seperti situs interaktif.

---

## 0. Perbaikan Masalah: Kenapa Desktop Terlihat "Cuma di Tengah"?

**Penyebab:** wadah konten memakai `max-width` kecil (± 1100 px) dan seluruh section, termasuk hero, terkurung di dalamnya. Di layar 1920 px, sekitar 400 px di kiri dan kanan kosong.

**Solusi di desain ini:**

| Masalah | Solusi |
|---|---|
| Hero terkurung di wadah | Hero **full-bleed** (100% lebar layar), isi hero tetap di dalam grid fluid |
| Wadah terlalu sempit | Wadah fluid: lebar penuh dengan *gutter* responsif, maksimum **1680 px** |
| Latar section terpotong | Latar warna/gambar dipasang di `<section>` penuh, wadah hanya untuk isi |
| Sidebar tipis | Sidebar fluid `clamp(300px, 22vw, 400px)`, lengket (sticky) |
| Layar sangat lebar (≥ 2200 px) | Latar tetap penuh, isi berhenti di 1680 px dan dikelilingi dekorasi |

**Aturan emas:** *latar selalu penuh, isi mengikuti grid.*

---

## 1. Prinsip Desain

1. **Full-bleed dulu, baru isi** — section memenuhi layar, konten mengikuti grid.
2. **Gerak dengan makna** — animasi memandu mata dan memberi umpan balik, bukan sekadar hiasan.
3. **Ritme visual** — berselang-seling antara section terang, band teal, dan gambar besar.
4. **Ramah** — sudut membulat, warna segar, foto manusia dan senyum.
5. **Aksesibel** — kontras AA, fokus jelas, `prefers-reduced-motion` dihormati.

---

## 2. Token Desain

### 2.1 Warna

| Token | Hex | Penggunaan |
|---|---|---|
| `--teal-900` | `#0B3B38` | Footer, latar gelap, judul |
| `--teal-700` | `#0F766E` | Primer: tautan, band, ikon |
| `--teal-500` | `#14B8A6` | Aksen terang, gradien |
| `--mint-200` | `#CCFBF1` | Chip, latar kartu |
| `--mint-50` | `#F0FDFA` | Latar halaman |
| `--coral-500` | `#F97362` | CTA, hover, penanda aktif |
| `--coral-100` | `#FFE4DE` | Kotak tips |
| `--sky-100` | `#DBEAFE` | Label Peminatan |
| `--ink-900` | `#1F2937` | Teks utama |
| `--ink-600` | `#4B5563` | Teks sekunder |
| `--line` | `#E5E7EB` | Garis |
| `--white` | `#FFFFFF` | Kartu |

**Gradien:**
- `--grad-hero`: `linear-gradient(110deg, rgba(11,59,56,.92) 0%, rgba(15,118,110,.75) 45%, rgba(15,118,110,0) 100%)`
- `--grad-cta`: `linear-gradient(135deg, #0F766E, #14B8A6)`
- `--grad-warm`: `linear-gradient(135deg, #F97362, #FDBA74)`

**Mode gelap (opsional):** latar `#071F1E`, kartu `#0E2D2B`, teks `#E6FFFB`, aksen tetap.

### 2.2 Tipografi (fluid)

| Elemen | Font | Ukuran |
|---|---|---|
| Display (hero) | Poppins 700 | `clamp(2.5rem, 5.2vw, 5.5rem)` |
| H1 | Poppins 700 | `clamp(2rem, 3.6vw, 3.5rem)` |
| H2 | Poppins 600 | `clamp(1.5rem, 2.4vw, 2.25rem)` |
| H3 | Poppins 600 | `clamp(1.15rem, 1.5vw, 1.5rem)` |
| Isi | Nunito 400 | `clamp(1rem, 0.35vw + 0.95rem, 1.1875rem)`, line-height 1.75 |
| Meta/Chip | Nunito 700 | 0.8125–0.875rem |

### 2.3 Spasi, Radius, Bayangan

- Spasi: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128.
- Jarak antar section: `clamp(64px, 8vw, 128px)`.
- Radius: kartu 24px, gambar 20px, tombol/chip 999px.
- Bayangan: `--shadow-sm: 0 2px 8px rgba(15,118,110,.08)`; `--shadow-md: 0 12px 32px rgba(15,118,110,.14)`; `--shadow-lg: 0 24px 64px rgba(11,59,56,.22)`.

### 2.4 Gerak (Motion Tokens)

| Token | Nilai |
|---|---|
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` |
| `--dur-fast` | 200 ms |
| `--dur-base` | 400 ms |
| `--dur-slow` | 700 ms |
| `--stagger` | 60–80 ms |
| Spring | `{ type: "spring", stiffness: 260, damping: 24 }` |

---

## 3. Sistem Tata Letak (Full-Width)

### 3.1 Breakpoint

| Nama | Lebar | Kolom | Gutter |
|---|---|---|---|
| `sm` | ≥ 640 | 4 | 20px |
| `md` | ≥ 768 | 8 | 28px |
| `lg` | ≥ 1024 | 12 | 40px |
| `xl` | ≥ 1280 | 12 | 56px |
| `2xl` | ≥ 1536 | 12 | 72px |
| `3xl` | ≥ 1920 | 12 | 72px (isi maks 1680px) |

### 3.2 Wadah dan Grid (CSS)

```css
:root {
  --gutter: clamp(16px, 4vw, 72px);
  --container: 1680px;
  --sidebar: clamp(300px, 22vw, 400px);
}

/* Section = penuh lebar layar, untuk latar */
.section {
  width: 100%;
  padding-block: clamp(64px, 8vw, 128px);
  position: relative;
  overflow: clip;
}

/* Container = isi, fluid, rata tengah */
.container {
  width: 100%;
  max-width: calc(var(--container) + var(--gutter) * 2);
  margin-inline: auto;
  padding-inline: var(--gutter);
}

/* Konten utama + sidebar */
.layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) var(--sidebar);
  gap: clamp(24px, 3vw, 56px);
  align-items: start;
}
.layout > aside { position: sticky; top: 96px; }

@media (max-width: 1023px) {
  .layout { grid-template-columns: 1fr; }
  .layout > aside { position: static; }
}
```

Tailwind: tambahkan di `tailwind.config` → `theme.extend.maxWidth.container = '1680px'` dan gunakan kelas `mx-auto w-full max-w-container px-[var(--gutter)]`.

### 3.3 Wireframe Desktop (1920 px)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ NAVBAR (penuh)  Logo   Beranda Tentang Hobi KesehatanGigi Kontak  🔍 ID/EN ◐│
├─────────────────────────────────────────────────────────────────────────────┤
│ HERO FULL-BLEED (foto + gradien teal, tinggi ±92vh)                         │
│   ┌────────────── isi 7 kolom ──────────┐   ┌──── kartu melayang 5 kol ───┐ │
│   │ Senyum Sehat untuk Indonesia        │   │ ⭐ Artikel unggulan          │ │
│   │ subjudul · [Baca Artikel] [Profil]  │   │ 🕒 Jam   📅 Kalender mini   │ │
│   └─────────────────────────────────────┘   └─────────────────────────────┘ │
│   ~~~~~~~~~~~~~~~~~~~~~~~ wave divider ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ │
├─────────────────────────────────────────────────────────────────────────────┤
│ MARQUEE (penuh): Pelayanan • Edukasi • Stunting • KIA • Senyum Sehat • …    │
├─────────────────────────────────────────────────────────────────────────────┤
│ KATEGORI: [Profil Pelayanan] [Wacana Kesehatan] [Peminatan]  (3 kartu besar)│
├─────────────────────────────────────────────────────────────────────────────┤
│ BAND STATISTIK TEAL (penuh): 12 Artikel · 1.2K Pengunjung · 3 Kegiatan · …  │
├─────────────────────────────────────────────────────────────────────────────┤
│ ARTIKEL TERBARU  [Semua][Profil][Wacana][Peminatan]       │ SIDEBAR STICKY  │
│ ┌──────────── unggulan besar ─────────┐ ┌────┐ ┌────┐     │ Profil Penulis   │
│ │                                     │ │    │ │    │     │ Cari             │
│ └─────────────────────────────────────┘ └────┘ └────┘     │ Jam · Kalender   │
│ ┌────┐ ┌────┐ ┌────┐ ┌────┐   (bento grid 12 kolom)       │ Cloud Tag        │
│                                                           │ Blogroll         │
│                                                           │ Peta · Statistik │
├─────────────────────────────────────────────────────────────────────────────┤
│ CTA BAND (gradien): "Rawat gigi ibu & anak…" [Pelajari Kesehatan Gigi]      │
├─────────────────────────────────────────────────────────────────────────────┤
│ FOOTER GELAP (penuh) + wave atas + 4 kolom                         [💬 Chat]│
└─────────────────────────────────────────────────────────────────────────────┘
```

### 3.4 Mobile (< 768 px)
Satu kolom, hamburger menu dengan panel geser penuh, hero tinggi 80svh dengan gambar portrait, sidebar pindah ke bawah, bento menjadi daftar kartu satu kolom, tombol chat 56px.

---

## 4. Komponen

### 4.1 Navbar
- Penuh lebar, tinggi 76px → mengecil jadi 64px saat scroll.
- Awal: transparan di atas hero (teks putih). Setelah scroll 40px: latar kaca (`backdrop-blur-xl`, putih 80%), bayangan halus, teks teal.
- Tersembunyi saat scroll turun, muncul saat scroll naik (A6).
- Indikator menu aktif: garis koral yang **meluncur** antar item (`layoutId="nav-underline"`) (A7).
- Kanan: kotak cari (buka dialog `Ctrl/⌘+K`), pemilih bahasa, tombol mode gelap.
- Mobile: panel menu menyapu dari kanan, item muncul bertahap.

### 4.2 Hero Full-Bleed
- Gambar `hero-senyum-sehat.jpg` mengisi seluruh area (`object-cover`) dengan gradien `--grad-hero` di kiri agar teks terbaca.
- Isi: lencana kecil ("Blog Kesehatan Gigi 2026"), **Display title** dengan kata bergradien koral, subjudul, dua tombol (primer koral, sekunder garis putih).
- Kanan (≥ 1280 px): **kartu kaca melayang** berisi artikel unggulan dan mini-statistik, bergerak naik-turun pelan.
- Dekorasi: blob mint buram, ikon gigi/sikat melayang, wave divider di dasar.
- Indikator scroll: panah kecil bergerak ("Gulir").

### 4.3 Marquee
Pita teks berjalan tanpa henti (kiri → kanan), jeda saat di-hover. Latar mint-200, teks teal tebal dengan ikon pemisah 🦷.

### 4.4 Kartu Kategori (3 kolom)
- Kartu besar dengan ikon 64px, judul, deskripsi, panah.
- Hover: kartu naik 8px, ikon miring 6°, latar bergradien lembut, panah bergeser.
- Menjadi pintu masuk filter label.

### 4.5 Band Statistik
- Latar `--grad-cta` penuh lebar dengan pola gigi transparan.
- 4 angka besar (Poppins 700, 4rem) naik dari 0 saat terlihat (A9).
- Isi: Artikel, Kegiatan, Pengunjung, Tahun pengalaman.

### 4.6 Kartu Posting (Bento Grid)
- Grid 12 kolom: **unggulan** (7 kolom × 2 baris), sisanya 5/4/4/4 kolom.
- Gambar rasio 16:9, zoom 1.06 saat hover; chip label melayang di atas gambar.
- Meta: tanggal, estimasi baca, penulis.
- Hover: kartu naik 6px + bayangan `--shadow-md`, judul berubah koral, panah "Baca" bergeser 6px.
- Skeleton shimmer saat memuat.

### 4.7 Filter Label
Pil berderet; yang aktif memiliki latar teal yang **meluncur** di antara pil (`layoutId`). Saat filter berganti, kartu **menyusun ulang dengan animasi** (A13).

### 4.8 Detail Posting
- Bilah progress baca di atas layar (A8).
- Gambar fitur lebar penuh dengan parallax, judul mengambang di atasnya (atau di bawah).
- Kolom artikel 720px di tengah, daftar isi lengket di kiri (≥ 1280px), bagikan di kanan.
- Kutipan: garis kiri koral, huruf miring; kotak Tips/Fakta/Peringatan.
- Akhir: "Baca juga" (3 kartu), daftar pustaka.

### 4.9 Widget (kartu sidebar)
Kartu putih radius 24px, judul H3 dengan garis mint animasi menggambar. Muncul bertahap (A16).

| Widget | Desain |
|---|---|
| Jam | Angka besar 40px, detik berdenyut, tanggal Indonesia di bawah |
| Kalender | Header teal, hari ini lingkaran koral berdenyut halus |
| Cloud Tag | Chip mint beragam ukuran, hover → koral dan membesar |
| Artikel terbaru | Thumbnail 64px + judul, hover geser kanan |
| Blogroll | Daftar dengan ikon tautan keluar |
| Statistik | Angka beranimasi, label kecil |
| Peta | Iframe radius 16px, muncul *lazy* |
| Translate | Pil pilihan bahasa |
| Chat | Tombol bulat koral di pojok, muncul dengan pegas, denyut cincin |

### 4.10 Tombol
- **Primer:** `--coral-500`, teks putih, pil. Hover: naik 2px, bayangan koral, kilau menyapu (shine).
- **Sekunder:** garis 2px teal. Hover: terisi dari kiri.
- **Magnetik** (hero): bergerak sedikit mengikuti kursor.
- Ditekan: skala 0.97.

### 4.11 Kotak Informasi
Tips (peach + 💡), Fakta (mint + 🦷), Peringatan (kuning + ⚠️). Masuk dengan geser dari kiri.

### 4.12 Footer
Latar `--teal-900` dengan wave di atas. 4 kolom: Tentang, Halaman, Label, Kontak/Medsos. Baris bawah: hak cipta + disclaimer edukasi. Tombol "ke atas" melingkar dengan progress scroll.

---

## 5. Desain Tiap Halaman

### 5.1 Beranda (Dinamis)
Urutan: Loader → Navbar → Hero → Marquee → Kategori → Band Statistik → Artikel Terbaru + Sidebar → CTA → Footer.

### 5.2 `/tentang`
- Hero kecil bergradien (tinggi 40vh) dengan judul.
- Bagian profil: foto bulat besar dalam bingkai blob animasi di kiri, biodata dan visi di kanan.
- Timeline pendidikan/pengalaman (garis vertikal yang tergambar saat scroll).
- Peta lokasi praktik + tombol ke `/hobi` dan `/kesehatan-gigi`.

### 5.3 `/hobi`
- Judul besar, galeri **zig-zag**: foto dan teks bergantian kiri-kanan, foto bergerak parallax.
- Kartu foto miring 2° dan menjadi lurus saat hover.
- Kaitan hobi dengan profesi dalam kotak Fakta.
- Tombol kembali ke Beranda.

### 5.4 `/kesehatan-gigi`
- Hero dengan ilustrasi anatomi gigi.
- **Daftar isi lengket** di kiri (item aktif menyala saat scroll) (A15).
- Bagian: Anatomi (hotspot interaktif yang menampilkan keterangan saat disentuh), Masalah umum (kartu flip), Cara menyikat gigi (langkah bernomor, muncul berurutan), Makanan (dua kolom "Sahabat Gigi" vs "Musuh Gigi"), Per usia (tab), Tanda bahaya (kartu peringatan), FAQ Mitos vs Fakta (akordion) (A12).
- Penutup: CTA ke artikel wacana.

---

## 6. Katalog Animasi (Selaras dengan PRD A1–A18)

| ID | Animasi | Detail | Durasi |
|---|---|---|---|
| A1 | **Transisi halaman** | Keluar: fade + geser atas 16px; masuk: fade + naik. Opsional tirai teal menyapu layar | 250 / 450 ms |
| A2 | **Loader** | Logo gigi tergambar (stroke SVG), teks nama muncul, tirai terbuka ke atas | 1.6 s (sekali per sesi) |
| A3 | **Hero berurutan** | Lencana → judul per kata (stagger 60ms, masking naik) → subjudul → tombol; gambar zoom-out 1.12 → 1 | 1.2 s |
| A4 | **Reveal scroll** | Fade-up 28px, sekali saja, `viewport={{ once: true, margin: "-80px" }}` | 600 ms |
| A5 | **Hover kartu** | Naik 6px, bayangan, gambar zoom 1.06, panah bergeser | 300 ms |
| A6 | **Navbar adaptif** | Sembunyi saat turun, muncul saat naik; kaca setelah scroll | 300 ms |
| A7 | **Garis menu meluncur** | `layoutId` antar item | spring |
| A8 | **Progress baca** | `scaleX` mengikuti `scrollYProgress` | real-time |
| A9 | **Counter** | 0 → nilai, easing out | 1.8 s |
| A10 | **Parallax** | Gambar bergerak ±40px dibanding scroll | real-time |
| A11 | **Smooth scroll** | Lenis, `lerp: 0.1` | — |
| A12 | **Akordion** | Tinggi animasi + ikon + berputar 45° | 350 ms |
| A13 | **Filter layout** | `layout` + `AnimatePresence mode="popLayout"` | spring |
| A14 | **Tombol** | Magnetik, kilau (shine), tekan 0.97 | 200 ms |
| A15 | **TOC aktif** | `IntersectionObserver`, item menyala + bar bergeser | 250 ms |
| A16 | **Widget bertahap** | Stagger 80ms dari kanan | 500 ms |
| A17 | **Dekorasi melayang** | Ikon/blob naik-turun, rotasi lambat | 6–10 s loop |
| A18 | **Tombol chat** | Muncul pegas setelah 3 detik, cincin berdenyut | spring |
| A19 | **Marquee** | Berjalan tanpa henti, jeda saat hover | 30 s loop |
| A20 | **Gradient mesh bergerak** | Blob warna di latar hero bergeser pelan | 20 s loop |
| A21 | **Garis tergambar** | Garis bawah judul widget / timeline menggambar saat terlihat | 700 ms |
| A22 | **Kursor kustom** (opsional, desktop) | Lingkaran mengikuti kursor, membesar di atas tautan | real-time |
| A23 | **Teks mengetik** (opsional) | Kata bergilir di hero: "Ibu", "Anak", "Keluarga" | 3 s/kata |
| A24 | **Back-to-top progress** | Cincin melingkar terisi sesuai scroll | real-time |

### 6.1 Kode Inti

**Variasi umum (`lib/motion.ts`)**
```ts
export const ease = [0.22, 1, 0.36, 1] as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

export const stagger = (delay = 0.08) => ({
  hidden: {},
  show: { transition: { staggerChildren: delay, delayChildren: 0.1 } },
});

export const spring = { type: "spring", stiffness: 260, damping: 24 } as const;
```

**Transisi masuk halaman (`app/template.tsx`)**
```tsx
"use client";
import { motion } from "motion/react";
import { ease } from "@/lib/motion";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease }}
    >
      {children}
    </motion.main>
  );
}
```

**Tirai transisi (overlay keluar → masuk)**
```tsx
// components/layout/PageCurtain.tsx — dipicu sebelum router.push
<motion.div
  className="fixed inset-0 z-[100] bg-[--teal-700]"
  initial={{ y: "100%" }}
  animate={{ y: "0%" }}
  exit={{ y: "-100%" }}
  transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
/>
```

**Reveal saat scroll**
```tsx
export function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease }}
    >
      {children}
    </motion.div>
  );
}
```

**Judul hero per kata**
```tsx
const words = "Senyum Sehat untuk Indonesia".split(" ");
<motion.h1 variants={stagger(0.06)} initial="hidden" animate="show" className="display">
  {words.map((w, i) => (
    <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.25em]">
      <motion.span className="inline-block" variants={{
        hidden: { y: "110%" }, show: { y: 0, transition: { duration: 0.7, ease } }
      }}>{w}</motion.span>
    </span>
  ))}
</motion.h1>
```

**Progress baca & navbar**
```tsx
const { scrollYProgress } = useScroll();
const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
<motion.div style={{ scaleX }} className="fixed top-0 left-0 right-0 h-1 origin-left bg-[--coral-500] z-50" />
```

**Parallax**
```tsx
const ref = useRef(null);
const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
const y = useTransform(scrollYProgress, [0, 1], [-40, 40]);
<div ref={ref} className="overflow-hidden rounded-[20px]"><motion.img style={{ y, scale: 1.15 }} /></div>
```

**Counter**
```tsx
function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const c = animate(0, to, { duration: 1.8, ease,
      onUpdate: v => { ref.current!.textContent = Math.round(v).toLocaleString("id-ID"); } });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>0</span>;
}
```

**CSS murni (loop dan hover)**
```css
@keyframes float { 0%,100% { transform: translateY(0) rotate(0) } 50% { transform: translateY(-14px) rotate(4deg) } }
@keyframes marquee { to { transform: translateX(-50%) } }
@keyframes shimmer { to { background-position: -200% 0 } }
@keyframes pulse-ring { 0% { box-shadow: 0 0 0 0 rgba(249,115,98,.55) } 100% { box-shadow: 0 0 0 18px rgba(249,115,98,0) } }
@keyframes mesh { 0%,100% { transform: translate(0,0) scale(1) } 50% { transform: translate(6%,-4%) scale(1.15) } }

.float   { animation: float 7s ease-in-out infinite; }
.marquee { display: flex; width: max-content; animation: marquee 30s linear infinite; }
.marquee:hover { animation-play-state: paused; }
.skeleton { background: linear-gradient(90deg,#e8f5f3 25%,#f6fffd 50%,#e8f5f3 75%); background-size: 200% 100%; animation: shimmer 1.4s infinite; }
.chat-btn { animation: pulse-ring 2s infinite; }
.blob { filter: blur(60px); animation: mesh 20s ease-in-out infinite; }

.btn-primary { position: relative; overflow: hidden; }
.btn-primary::after { content:""; position:absolute; inset:0; transform: translateX(-120%) skewX(-20deg);
  background: linear-gradient(90deg,transparent,rgba(255,255,255,.45),transparent); transition: transform .7s var(--ease-out); }
.btn-primary:hover::after { transform: translateX(120%) skewX(-20deg); }
```

### 6.2 Aksesibilitas Gerak (Wajib)

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```
Di React gunakan `useReducedMotion()`: matikan parallax, marquee, dan Lenis; ganti semua gerak spasial dengan fade sederhana.

### 6.3 Anggaran Kinerja
- Animasi hanya pada `transform` dan `opacity`.
- Parallax, kursor kustom, dan GSAP dimuat dinamis (`next/dynamic`) hanya di desktop.
- Gambar hero memakai `priority`; sisanya `loading="lazy"`.
- CLS ≤ 0.05: semua gambar punya `width`/`height` atau `aspect-ratio`.

---

## 7. Ikon & Ilustrasi
- Ikon garis (outline) 2px, radius membulat: Lucide React.
- Ilustrasi kategori: gaya *flat* dengan palet teal-koral-mint.
- Dekorasi SVG: blob, gelombang, pola gigi, ikon melayang (daftar di `daftar-gambar.md`).

---

## 8. Aksesibilitas
- Kontras teks ≥ 4.5:1; teks putih di hero selalu di atas gradien gelap.
- Fokus keyboard: `outline: 3px solid var(--coral-500); outline-offset: 3px`.
- Target sentuh ≥ 44×44px.
- Hierarki heading berurutan, satu H1 per halaman.
- Tautan "Lewati ke konten" di awal halaman.
- Semua gambar punya alt text; dekorasi memakai `alt=""` dan `aria-hidden`.
- Animasi tidak berkedip lebih dari 3 kali per detik.

---

## 9. Konfigurasi Tailwind (Ringkas)

```ts
// tailwind.config.ts
export default {
  theme: {
    extend: {
      colors: {
        teal: { 900: "#0B3B38", 700: "#0F766E", 500: "#14B8A6" },
        mint: { 200: "#CCFBF1", 50: "#F0FDFA" },
        coral: { 500: "#F97362", 100: "#FFE4DE" },
        ink: { 900: "#1F2937", 600: "#4B5563" },
      },
      maxWidth: { container: "1680px" },
      borderRadius: { card: "24px" },
      boxShadow: {
        sm2: "0 2px 8px rgba(15,118,110,.08)",
        md2: "0 12px 32px rgba(15,118,110,.14)",
        lg2: "0 24px 64px rgba(11,59,56,.22)",
      },
      fontFamily: {
        display: ["var(--font-poppins)", "system-ui", "sans-serif"],
        body: ["var(--font-nunito)", "system-ui", "sans-serif"],
      },
    },
  },
};
```

---

## 10. Checklist Desain

- [ ] Hero menyentuh tepi kiri dan kanan layar
- [ ] Latar section penuh lebar, isi memakai container 1680px
- [ ] Sidebar lengket di desktop, turun ke bawah di ponsel
- [ ] Transisi halaman berjalan (A1)
- [ ] Reveal, hover, counter, marquee, progress baca berjalan
- [ ] `prefers-reduced-motion` diuji
- [ ] Tampilan diuji di 1366, 1536, 1920, dan 2560 px
- [ ] Kontras dan fokus keyboard lolos
