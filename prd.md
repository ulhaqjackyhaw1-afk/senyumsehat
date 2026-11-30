# PRD v2.0 — Blog Kesehatan Gigi & Mulut (Next.js + Animasi)

**Nama Blog:** Senyum Sehat Nusantara
**Tagline:** Catatan seorang tenaga kesehatan gigi tentang pelayanan, edukasi, dan senyum sehat untuk Indonesia
**Pendekatan:** Blog custom-coded, bukan Blogspot
**Versi:** 2.0 | **Tanggal:** 30 November 2026
**Penulis:** [Nama Anda] | **Institusi:** [Nama Puskesmas / RS / Klinik / Kampus]

> **Perubahan dari v1.0:** platform pindah dari Blogspot ke situs buatan sendiri (Next.js) agar bisa memakai animasi, transisi antar halaman, dan widget kustom. Seluruh ketentuan tugas tetap dipenuhi.

---

## 1. Latar Belakang & Tujuan

Tugas meminta weblog dengan 1 halaman dinamis, 3 halaman statis, hyperlink antar halaman, minimal 3 gambar, minimal 3 widget (lebih banyak = bonus), dan promosi. Tugas menyebut Blogspot, WordPress, Multiply, Google Sites "dll", sehingga situs custom pada dasarnya diperbolehkan. **Konfirmasikan ke dosen** bahwa blog berbasis kode (Next.js) diterima, dan siapkan cadangan (lihat Risiko).

**Tujuan:**
1. Memenuhi semua ketentuan tugas.
2. Tampilan modern dengan animasi halus dan transisi halaman yang mulus.
3. Menjadi media edukasi kesehatan gigi yang terhubung dengan isu strategis kesehatan 2026.
4. Mendapat nilai bonus lewat widget lebih dari 3 macam dan promosi yang terdokumentasi.

**Indikator keberhasilan:**

| Indikator | Target |
|---|---|
| Kelengkapan ketentuan tugas | 100% |
| Widget aktif | ≥ 9 |
| Gambar | ≥ 12 |
| Posting di halaman dinamis | ≥ 5 |
| Skor Lighthouse (Performance / Accessibility / SEO) | ≥ 90 / ≥ 95 / ≥ 95 |
| Pageview 2 minggu setelah promosi | ≥ 200 |
| Platform promosi | ≥ 4 |

---

## 2. Target Pengguna

| Persona | Kebutuhan | Konten |
|---|---|---|
| Dosen/Penilai | Cek kelengkapan cepat, tampilan menarik | Semua halaman, menu jelas |
| Masyarakat umum | Info gigi sehat praktis | Halaman Kesehatan Gigi & Mulut |
| Ibu hamil & orang tua | Rawat gigi ibu dan anak | Artikel isu stunting & kematian ibu |
| Sejawat & mahasiswa | Referensi, jejaring | Profil pelayanan, blogroll |

---

## 3. Pilihan Teknologi

### 3.1 Perbandingan

| Opsi | Kelebihan | Kekurangan | Cocok jika |
|---|---|---|---|
| **Next.js + Motion (rekomendasi)** | Ekosistem React besar, animasi sangat fleksibel, MDX untuk artikel, deploy gratis di Vercel, banyak referensi | Transisi *exit* antar halaman di App Router butuh trik khusus | Ingin portofolio React yang kuat |
| Astro + Swup | Sangat ringan dan cepat, Swup memberi transisi halaman siap pakai, cocok untuk blog konten | Widget interaktif perlu "island" React/Preact | Ingin transisi halaman paling mudah dan situs cepat |
| Vite React + React Router | Sederhana | SEO dan routing konten lebih manual | Tidak butuh SEO kuat |

**Keputusan:** **Next.js (App Router) + TypeScript + Tailwind CSS + Motion (library Framer Motion)**, dengan artikel ditulis di **MDX**.

> Jika di tengah jalan transisi halaman Next.js terasa rumit, **Astro + Swup** adalah jalur cadangan yang konten dan desainnya bisa dipindah dengan mudah (MDX dan Tailwind sama-sama didukung).

### 3.2 Stack Lengkap

| Kebutuhan | Library / Layanan |
|---|---|
| Framework | Next.js (App Router), React, TypeScript |
| Styling | Tailwind CSS + CSS variables (lihat `design.md`) |
| Animasi komponen & transisi halaman | Motion (`motion/react`, sebelumnya framer-motion) |
| Animasi scroll lanjutan (opsional) | GSAP + ScrollTrigger |
| Smooth scroll | Lenis |
| Animasi angka (counter) | `motion` (animate) atau `react-countup` |
| Konten artikel | MDX (`@next/mdx` atau `next-mdx-remote`) + frontmatter |
| Pencarian | Fuse.js (pencarian di sisi klien) |
| Kalender | `react-day-picker` |
| Ikon | Lucide React |
| Gambar | `next/image` (otomatis WebP, lazy load) |
| Font | `next/font` (Poppins, Nunito) |
| Penghitung kunjungan | Supabase (tabel `visits`) atau layanan counter gratis; cadangan: StatCounter |
| Chat | Tawk.to (skrip embed) |
| Terjemahan | Google Translate widget (embed) |
| Peta | Google Maps embed (iframe) |
| Analitik | Vercel Analytics atau Google Analytics 4 |
| Hosting | Vercel (gratis) + subdomain `.vercel.app` atau domain sendiri |
| Versi kode | Git + GitHub |

### 3.3 Versi Statis atau Dinamis?
Artikel disimpan sebagai file MDX di repositori (tanpa database) sehingga cepat, gratis, dan aman. Dinamis di sini berarti **halaman Beranda dibangun otomatis dari daftar posting** (urut tanggal, filter label, pencarian, paginasi). Hanya penghitung kunjungan yang memakai layanan eksternal.

---

## 4. Struktur Informasi & Rute

```
/                      Beranda (halaman DINAMIS: daftar posting)
/blog/[slug]           Detail posting (dari MDX)
/label/[label]         Filter posting per label
/tentang               Halaman statis 1: Profil Saya & Blog
/hobi                  Halaman statis 2: Hobi
/kesehatan-gigi        Halaman statis 3: Kesehatan Gigi & Mulut
/kontak                (opsional) Kontak
/sitemap.xml  /robots.txt   (otomatis)
```

**Hyperlink antar halaman (wajib):**
- Navbar dan footer menautkan semua halaman.
- Tentang → Hobi & Kesehatan Gigi; Hobi → Beranda; Kesehatan Gigi → artikel wacana; artikel wacana → Kesehatan Gigi.
- Tombol "Kembali ke Beranda" dan "Baca juga" di setiap halaman.
- Breadcrumb pada halaman detail posting.

---

## 5. Kebutuhan Konten

### 5.1 Halaman Dinamis (Beranda + Posting)

**A. Profil / Kegiatan Pelayanan Kesehatan Gigi** (label `Profil Pelayanan`)
- *Profil Poli Gigi [Nama Tempat]*: alamat, jam layanan, tenaga, jenis layanan (pemeriksaan, tambal, cabut, scaling, rujukan), program UKGS/UKGMD/Posyandu, alur layanan, pembelajaran PKL.
- *Kegiatan Terkini*: penyuluhan atau kegiatan terbaru.

**B. Artikel Wacana: Dukungan Isu Strategis Kesehatan 2026** (label `Wacana Kesehatan`)
Isu utama: **Pencegahan Stunting dan Kematian Ibu** (isu no. 6).

*Judul:* **"Dari Mulut Ibu untuk Tumbuh Kembang Anak: Peran Kesehatan Gigi dalam Pencegahan Stunting dan Kematian Ibu"**

Kerangka (±800–1.200 kata):
1. Pendahuluan: isu strategis kesehatan 2026.
2. Hubungan kesehatan gigi dan stunting (karies parah menurunkan asupan makan, infeksi kronis membebani gizi).
3. Kesehatan gigi ibu hamil (gingivitis kehamilan, periodontitis dikaitkan dengan persalinan prematur dan BBLR, erosi akibat mual muntah).
4. Peran tenaga kesehatan gigi: integrasi dengan ANC, Posyandu, 1.000 HPK.
5. Rekomendasi aksi: pemeriksaan gigi ibu hamil, kader Posyandu, sikat gigi 2× dengan pasta berfluor, kontrol 6 bulan.
6. Penutup dan tautan ke `/kesehatan-gigi`.
7. Daftar pustaka.

> Verifikasi semua angka (prevalensi stunting, AKI, SKI) dari sumber resmi terbaru sebelum tayang.

**C. Artikel Peminatan** (label `Peminatan`), pilih satu atau lebih:
- *Rekam Medis Gigi Digital dan Keamanan Data Pasien* (isu no. 3)
- *Pencegahan Penyakit Menular di Poli Gigi: Sterilisasi dan Kewaspadaan Standar* (isu no. 2)
- *Produk Kesehatan Gigi Buatan Dalam Negeri* (isu no. 5)

**Format frontmatter tiap posting (MDX):**
```yaml
---
title: "Judul Artikel"
slug: "judul-artikel"
date: "2026-12-01"
label: ["Wacana Kesehatan"]
tags: ["stunting", "ibu hamil", "gigi"]
cover: "/images/posting/ibu-hamil-periksa-gigi.jpg"
coverAlt: "Ibu hamil memeriksakan kesehatan gigi"
excerpt: "Ringkasan 1–2 kalimat."
---
```

### 5.2 Halaman Statis 1 — `/tentang`
Foto profil, biodata, pendidikan, peminatan, visi blog, target pembaca, kontak, disclaimer, peta lokasi praktik/PKL, tombol ke `/hobi` dan `/kesehatan-gigi`.

### 5.3 Halaman Statis 2 — `/hobi`
2–3 hobi dengan foto dan cerita singkat (zig-zag), kaitan hobi dengan profesi, tombol kembali ke Beranda dan Tentang.

### 5.4 Halaman Statis 3 — `/kesehatan-gigi`
Anatomi gigi, masalah umum (karies, gingivitis, periodontitis, karang gigi, gigi sensitif), cara menyikat gigi yang benar, makanan penyebab dan penjaga, kontrol 6 bulan, per kelompok usia, tanda bahaya, FAQ mitos vs fakta, tautan ke artikel wacana. Daftar isi lengket (sticky) dengan highlight bagian aktif saat scroll.

---

## 6. Kebutuhan Animasi & Transisi

### 6.1 Prinsip
- Animasi harus **bermakna** (memandu mata, memberi umpan balik), bukan sekadar hiasan.
- Durasi 200–600 ms, easing halus `cubic-bezier(0.22, 1, 0.36, 1)`.
- Hanya animasikan `transform` dan `opacity` agar tetap 60 fps.
- **Wajib menghormati `prefers-reduced-motion`**: animasi dimatikan atau disederhanakan menjadi fade.

### 6.2 Katalog Animasi

| ID | Animasi | Lokasi | Detail | Library |
|---|---|---|---|---|
| A1 | **Transisi halaman** | Semua rute | Halaman lama fade-out + geser ke atas 16px (250 ms), halaman baru fade-in + naik (400 ms); overlay tirai warna teal menyapu layar (opsional) | Motion + `template.tsx` |
| A2 | **Loading awal** | Pertama kali dibuka | Logo gigi menggambar garis (SVG stroke) lalu layar terbuka | Motion |
| A3 | **Hero berurutan** | Beranda | Judul muncul per kata (stagger 60 ms), subjudul dan tombol menyusul, gambar hero zoom-out pelan (1.1 → 1) | Motion |
| A4 | **Reveal saat scroll** | Kartu, judul, gambar | Fade-up 24px saat masuk viewport (sekali saja) | `whileInView` |
| A5 | **Kartu posting hover** | Daftar posting | Naik 6px, bayangan menebal, gambar zoom 1.05, panah "Baca" bergeser | Motion / CSS |
| A6 | **Navbar adaptif** | Header | Tersembunyi saat scroll turun, muncul saat scroll naik; berubah menjadi kaca (blur) setelah scroll | Motion `useScroll` |
| A7 | **Indikator menu aktif** | Navbar | Garis bawah koral meluncur antar menu (`layoutId`) | Motion |
| A8 | **Progress baca** | Detail posting | Bilah tipis di atas layar sesuai persentase scroll | `useScroll` |
| A9 | **Counter angka** | Widget statistik, ringkasan | Angka naik dari 0 saat terlihat | Motion `animate` |
| A10 | **Parallax ringan** | Hero dan gambar fitur | Gambar bergerak lebih lambat dari scroll (maks 40px) | `useTransform` |
| A11 | **Smooth scroll** | Global | Gulir halus dan inersia | Lenis |
| A12 | **Akordion FAQ** | Kesehatan Gigi | Tinggi dan ikon + berputar mulus | `AnimatePresence` |
| A13 | **Tab/filter label** | Beranda | Kartu bergeser dan menyusun ulang saat filter diganti | `layout` + `AnimatePresence` |
| A14 | **Micro-interaction tombol** | Semua tombol | Efek magnetik halus/skala 0.97 saat ditekan | Motion |
| A15 | **Daftar isi aktif** | Kesehatan Gigi | Item aktif menyala mengikuti scroll | `IntersectionObserver` |
| A16 | **Widget masuk** | Sidebar | Muncul bertahap (stagger 80 ms) | Motion |
| A17 | **Dekorasi mengambang** | Hero | Ikon gigi/gelembung bergerak naik-turun pelan | CSS keyframes |
| A18 | **Tombol chat** | Pojok kanan bawah | Muncul dengan pegas (spring) setelah 3 detik | Motion |

### 6.3 Pola Transisi Halaman (Next.js App Router)
- **Masuk:** `app/template.tsx` membungkus anak dengan `motion.div` (`initial → animate`). Template dirender ulang tiap navigasi sehingga animasi masuk berjalan otomatis.
- **Keluar:** gunakan salah satu pendekatan:
  1. *Overlay tirai*: komponen overlay menutup layar sebelum `router.push`, lalu terbuka setelah halaman baru siap (paling stabil).
  2. *View Transitions API* (`document.startViewTransition`) untuk crossfade bawaan browser dengan fallback fade-in biasa.
- **Cadangan:** jika transisi keluar terlalu rumit, cukup transisi masuk (A1 versi sederhana). Ini sudah terlihat mulus bagi pengguna.

### 6.4 Anggaran Kinerja
- Total JS awal ≤ 200 KB gzip; animasi berat (GSAP, parallax) dimuat dinamis (`next/dynamic`).
- Tidak ada layout shift (CLS ≤ 0.05): semua gambar punya ukuran tetap.
- Animasi dimatikan pada perangkat dengan `prefers-reduced-motion`.

---

## 7. Kebutuhan Widget

Minimum tugas: 3. **Target: 10** (bonus).

| No | Widget | Fungsi | Implementasi | Lokasi | Prioritas |
|---|---|---|---|---|---|
| 1 | **Statistik / Counter kunjungan** | Total pengunjung dan hari ini, angka beranimasi | Route handler `/api/visit` + Supabase (tabel `visits`); cadangan: StatCounter embed | Sidebar bawah/footer | Wajib |
| 2 | **Search** | Cari artikel secara instan | Fuse.js pada indeks JSON yang dibuat saat build; dialog `Ctrl/⌘+K` dengan animasi | Navbar | Wajib |
| 3 | **Cloud Tag** | Kumpulan label dengan ukuran sesuai frekuensi | Komponen React dari `tags` frontmatter; chip beranimasi | Sidebar | Wajib |
| 4 | **Artikel terbaru** | 5 posting terbaru | Komponen server membaca MDX | Sidebar | Tinggi |
| 5 | **Blog Roll / Tautan** | Kemenkes, PDGI, PPGI, WHO Oral Health, blog teman | Daftar tautan di berkas `links.ts` | Sidebar/footer | Tinggi |
| 6 | **Waktu** | Jam digital WIB real-time | Komponen klien `Intl.DateTimeFormat` zona `Asia/Jakarta`, update per detik | Sidebar | Tinggi |
| 7 | **Kalender** | Kalender bulan berjalan, hari ini ditandai | `react-day-picker` | Sidebar | Sedang |
| 8 | **Translate** | Terjemah ke Inggris dan bahasa lain | Google Translate widget (skrip embed) dengan tombol kustom ID/EN | Navbar | Tinggi |
| 9 | **Google Map** | Lokasi praktik/PKL | Iframe Google Maps, muncul *lazy* | `/tentang` + footer | Tinggi |
| 10 | **Chat** | Pertanyaan pengunjung | Tawk.to embed, dimuat setelah interaksi pertama | Pojok kanan bawah | Bonus |

Opsional: formulir kontak, bagikan ke medsos, mode gelap, pengikut/subscribe.

> **Catatan teknis:** Widget pihak ketiga (Translate, Chat, Peta) dimuat dengan `next/script` strategi `lazyOnload` agar tidak memperlambat halaman. Widget yang mengambil tanggal/waktu dirender di klien untuk menghindari *hydration mismatch*.

---

## 8. Kebutuhan Gambar

Minimal tugas 3, **target 14**. Daftar nama file lengkap ada di `daftar-gambar.md`. Letakkan di `public/images/` sesuai struktur:

```
public/images/
├── identitas/   logo, favicon, hero
├── posting/     gambar tiap artikel
└── halaman/     profil, hobi, anatomi, infografis
```

Aturan: foto sendiri diutamakan, stok bebas royalti dengan sumber dicantumkan, alt text wajib, wajah pasien disamarkan atau berizin, ukuran ≤ 300 KB (diproses `next/image`).

---

## 9. Struktur Proyek

```
senyum-sehat-nusantara/
├── app/
│   ├── layout.tsx            font, navbar, footer, Lenis, widget global
│   ├── template.tsx          animasi masuk halaman (A1)
│   ├── page.tsx              Beranda dinamis
│   ├── blog/[slug]/page.tsx  detail posting
│   ├── label/[label]/page.tsx
│   ├── tentang/page.tsx
│   ├── hobi/page.tsx
│   ├── kesehatan-gigi/page.tsx
│   ├── api/visit/route.ts    penghitung kunjungan
│   └── sitemap.ts
├── components/
│   ├── layout/   Navbar, Footer, PageTransition, ProgressBar
│   ├── widgets/  Clock, Calendar, TagCloud, LatestPosts, BlogRoll, VisitCounter, SearchDialog, TranslateWidget, MapEmbed, ChatWidget
│   └── ui/       Button, Card, Chip, Accordion, Reveal
├── content/posts/*.mdx
├── lib/          posts.ts, search-index.ts, links.ts
├── public/images/
└── styles/globals.css        variabel desain dari design.md
```

---

## 10. Persyaratan Non-Fungsional

| Aspek | Persyaratan |
|---|---|
| Responsif | Mobile-first: 360px hingga desktop lebar |
| Kinerja | Lighthouse Performance ≥ 90 di ponsel |
| Aksesibilitas | WCAG 2.1 AA, navigasi keyboard, fokus terlihat, `prefers-reduced-motion` |
| SEO | Metadata per halaman, Open Graph, `sitemap.xml`, `robots.txt`, JSON-LD `BlogPosting`, URL bersih |
| Keamanan & privasi | Tidak ada data pasien; kunci API di environment variable; kebijakan privasi singkat untuk cookie widget |
| Etika | Disclaimer edukasi, sumber referensi, hak cipta gambar |
| Bahasa | Indonesia (dengan widget Translate) |
| Browser | Chrome, Edge, Firefox, Safari versi terbaru |

---

## 11. Deployment & Domain

1. Push repositori ke GitHub.
2. Hubungkan ke Vercel, deploy otomatis tiap `git push`.
3. Atur environment variable (kunci Supabase, ID Tawk.to, dll).
4. Domain: gunakan `namaanda.vercel.app` atau beli domain `.my.id`/`.com` (opsional).
5. Daftarkan ke Google Search Console dan kirim `sitemap.xml`.
6. Cadangan: Netlify atau GitHub Pages (jika memakai `output: 'export'`, penghitung kunjungan memakai layanan eksternal).

---

## 12. Rencana Promosi

| Kanal | Aksi | Waktu |
|---|---|---|
| WhatsApp | Bagikan tautan ke grup kelas, keluarga, alumni | Hari 1 |
| Instagram | Infografis + tautan bio, story berstiker tautan | Hari 1–3 |
| Facebook | Bagikan ke grup kesehatan/kampus | Hari 1–3 |
| TikTok/Reels | Video 30–60 detik "cara menyikat gigi" mengarah ke blog | Minggu 1 |
| X/Threads | Utas ringkas artikel wacana | Minggu 1 |
| LinkedIn | Tulisan pengalaman PKL | Minggu 1 |
| Google Search Console | Daftarkan dan kirim sitemap | Minggu 1 |
| Blogwalking & tukar tautan | Komentar di blog kesehatan lain, masuk blogroll | Minggu 1–2 |
| Komunitas | Grup kader, Posyandu, organisasi profesi | Minggu 2 |

Gunakan **Open Graph image** yang menarik agar tautan tampil bagus saat dibagikan. Simpan tangkapan layar sebagai bukti promosi.

---

## 13. Rencana Kerja (14 Hari)

| Hari | Kegiatan |
|---|---|
| 1 | Setup proyek (Next.js, Tailwind, font, Git), desain token dari `design.md` |
| 2 | Layout: navbar, footer, `template.tsx`, transisi halaman (A1), Lenis (A11) |
| 3 | Siapkan dan kompres gambar; komponen UI (Button, Card, Chip, Reveal) |
| 4 | Pipeline MDX, daftar posting dinamis, filter label (A13) |
| 5 | Halaman detail posting, progress baca (A8), parallax (A10) |
| 6 | Tulis 3 halaman statis |
| 7 | Tulis posting profil pelayanan dan artikel wacana |
| 8 | Widget: Clock, Calendar, TagCloud, LatestPosts, BlogRoll |
| 9 | Widget: Search, VisitCounter, Translate, Map, Chat |
| 10 | Animasi sisa (A2, A3, A5–A7, A9, A12, A14–A18) |
| 11 | Aksesibilitas, reduced motion, uji ponsel, Lighthouse |
| 12 | SEO, sitemap, Open Graph, deploy ke Vercel |
| 13 | Promosi dan Search Console |
| 14 | Kompilasi laporan: URL, tangkapan layar, bukti promosi |

---

## 14. Checklist Penilaian

**Struktur**
- [ ] 1 halaman dinamis (Beranda dengan daftar posting, filter, pencarian)
- [ ] Posting profil/kegiatan pelayanan kesehatan gigi
- [ ] Artikel wacana isu strategis kesehatan 2026
- [ ] Artikel peminatan
- [ ] Halaman statis: Tentang Saya & Blog
- [ ] Halaman statis: Hobi
- [ ] Halaman statis: Kesehatan Gigi & Mulut
- [ ] Hyperlink antar halaman berfungsi

**Visual & Animasi**
- [ ] ≥ 3 gambar relevan (target 14) dengan alt text
- [ ] Transisi halaman berjalan
- [ ] Animasi scroll/hover/loading berjalan
- [ ] `prefers-reduced-motion` dihormati

**Widget (≥ 3, bonus bila lebih)**
- [ ] Statistik/counter · [ ] Search · [ ] Kalender · [ ] Waktu · [ ] Cloud tag
- [ ] Blogroll · [ ] Artikel terbaru · [ ] Translate · [ ] Google Map · [ ] Chat

**Promosi**
- [ ] Dibagikan ke ≥ 4 platform + bukti
- [ ] Terdaftar di Google Search Console
- [ ] Situs live dan bisa diakses publik

---

## 15. Risiko & Mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Dosen hanya menerima platform blog tertentu | Nilai terancam | Konfirmasi di awal; cadangan: salin konten ke Blogspot/WordPress dan tautkan ke situs utama |
| Transisi keluar Next.js sulit | Jadwal molor | Mulai dari transisi masuk; tambahkan overlay atau View Transitions; cadangan Astro + Swup |
| Animasi berlebihan memperlambat situs | Skor kinerja turun | Hanya `transform`/`opacity`, muat animasi berat secara dinamis, uji Lighthouse |
| Widget pihak ketiga memblokir render | Halaman lambat | `lazyOnload`, muat setelah interaksi |
| Counter Supabase gagal | Widget kosong | Tampilkan nilai cadangan; cadangan StatCounter |
| Data statistik kedaluwarsa | Informasi keliru | Verifikasi sumber resmi terbaru |
| Hak cipta gambar & privasi pasien | Masalah etika | Foto sendiri, stok bebas royalti, samarkan wajah |
| Pengunjung sedikit | Promosi dinilai kurang | Jadwal promosi rutin, blogwalking, Open Graph menarik |
