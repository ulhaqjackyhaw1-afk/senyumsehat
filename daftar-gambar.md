# Daftar Gambar v2.0 — Senyum Sehat Nusantara

Diperbarui mengikuti **PRD v2.0 (Next.js + animasi)** dan **design.md v2.0 (full-width)**.

**Total: 30 file** → 9 identitas & hero, 6 dekorasi/animasi, 7 gambar posting, 8 gambar halaman statis. Minimum tugas hanya 3, jadi ini jauh melampaui syarat.

**Aturan nama file:** huruf kecil, tanpa spasi, pakai tanda hubung, tanpa karakter khusus.

---

## 0. Cara Memasang (Penting)

Next.js membaca gambar dari folder `public/`. Letakkan semua file persis seperti struktur ini:

```
public/images/
├── identitas/
├── dekorasi/
├── posting/
└── halaman/
```

Di kode, panggil dengan jalur yang diawali `/images/...`:

```tsx
import Image from "next/image";
<Image src="/images/identitas/hero-senyum-sehat.jpg" alt="..." width={1920} height={1080} priority />
```

> **Catatan dari screenshot Anda:** logo, gambar hero, gambar sampul artikel, dan foto profil tampil sebagai ikon gambar rusak. Itu artinya file belum ada di folder atau jalurnya salah. Jika Anda masih membuka `index.html` langsung dari folder (`file://`), pakai jalur relatif seperti `./images/identitas/logo-senyum-sehat-nusantara.svg`. Jalur yang diawali `/images/...` hanya berfungsi di server (Next.js/Vercel atau server lokal).
> Cek juga huruf besar-kecil dan ekstensi file (`.jpg` vs `.jpeg`) harus persis sama dengan yang ditulis di kode.

---

## A. Identitas & Hero (`public/images/identitas/`)

| No | Nama File | Ukuran (px) | Format | Deskripsi | Penempatan | Alt Text |
|---|---|---|---|---|---|---|
| 1 | `logo-senyum-sehat-nusantara.svg` | 360 × 100 | SVG | Logo ikon gigi + teks nama blog (teal & koral) | Navbar, footer | Logo blog Senyum Sehat Nusantara |
| 2 | `logo-gigi-line.svg` | 200 × 200 | SVG (hanya garis/stroke) | Ikon gigi berupa **garis kontur** agar bisa dianimasikan menggambar | Loader awal (A2) | *(dekoratif, `alt=""`)* |
| 3 | `favicon.svg` | 64 × 64 | SVG | Ikon gigi di lingkaran teal | Tab browser | Ikon Senyum Sehat Nusantara |
| 4 | `apple-touch-icon.png` | 180 × 180 | PNG | Ikon gigi latar teal tanpa transparansi | Layar utama iOS | *(tidak ditampilkan)* |
| 5 | `icon-512.png` | 512 × 512 | PNG | Ikon aplikasi untuk manifest/PWA | Metadata | *(tidak ditampilkan)* |
| 6 | `hero-senyum-sehat.jpg` | **2400 × 1350** | JPG | Foto senyum sehat/anak menyikat gigi/tenaga kesehatan gigi. **Subjek di sisi kanan**, sisi kiri relatif polos untuk teks. Cerah, bersih | Hero full-bleed Beranda | Anak tersenyum memperlihatkan gigi sehat |
| 7 | `hero-senyum-sehat-mobile.jpg` | 900 × 1400 | JPG | Potongan portrait dari foto hero (subjek di tengah) | Hero di ponsel | Anak tersenyum memperlihatkan gigi sehat |
| 8 | `og-image.jpg` | **1200 × 630** | JPG | Gambar pratinjau saat tautan dibagikan: logo + judul "Senyum Sehat Nusantara" + foto | Metadata Open Graph / promosi | Senyum Sehat Nusantara — blog kesehatan gigi dan mulut |
| 9 | `hero-bg-halaman.jpg` | 2400 × 800 | JPG | Latar lebar bertekstur lembut teal/mint untuk hero halaman dalam (Tentang, Hobi, Kesehatan Gigi) | Hero kecil halaman statis | *(dekoratif, `alt=""`)* |

---

## B. Dekorasi & Animasi (`public/images/dekorasi/`)

Semua berformat **SVG** agar ringan, tajam di layar lebar, dan mudah dianimasikan.

| No | Nama File | Ukuran | Deskripsi | Dipakai untuk |
|---|---|---|---|---|
| 10 | `blob-mint.svg` | 800 × 800 | Bentuk blob organik mint, tepi lembut | Latar hero dan bingkai foto profil (A17, A20) |
| 11 | `wave-divider.svg` | 1920 × 120 | Gelombang pemisah section (satu bentuk, dapat dibalik) | Dasar hero, atas footer |
| 12 | `pola-gigi.svg` | 120 × 120 (ubin ulang) | Pola ikon gigi tipis transparan | Latar band statistik & CTA |
| 13 | `float-gigi.svg` | 160 × 160 | Ikon gigi 3D datar/flat | Elemen melayang di hero (A17) |
| 14 | `float-sikat.svg` | 160 × 160 | Ikon sikat gigi dan pasta | Elemen melayang di hero (A17) |
| 15 | `float-bintang.svg` | 96 × 96 | Kilau bintang kecil | Elemen melayang, tombol, kartu |

> Semua dekorasi memakai `alt=""` dan `aria-hidden="true"`. Pakai warna dari design.md (teal `#0F766E`, mint `#CCFBF1`, koral `#F97362`).

---

## C. Gambar Posting (`public/images/posting/`)

Rasio **16:9**, ukuran **1600 × 900**, dipakai untuk kartu (unggulan & bento), sampul artikel, dan parallax (A10). Letakkan subjek utama di tengah agar aman saat dipotong kartu kecil.

| No | Nama File | Ukuran | Format | Deskripsi | Artikel | Alt Text |
|---|---|---|---|---|---|---|
| 16 | `poli-gigi-puskesmas.jpg` | 1600 × 900 | JPG | Foto ruang/poli gigi tempat Anda bekerja atau PKL (tanpa wajah pasien) | Profil Poli Gigi [Nama Tempat] | Ruang pelayanan poli gigi [Nama Tempat] |
| 17 | `kegiatan-penyuluhan-ukgs.jpg` | 1600 × 900 | JPG | Penyuluhan atau sikat gigi massal di sekolah/Posyandu (wajah disamarkan atau berizin) | Kegiatan Terkini | Penyuluhan menyikat gigi bersama siswa SD |
| 18 | `ibu-hamil-periksa-gigi.jpg` | 1600 × 900 | JPG | Ibu hamil memeriksakan gigi atau berkonsultasi (stok bebas royalti) | **Artikel wacana stunting & kematian ibu** | Ibu hamil memeriksakan kesehatan gigi |
| 19 | `infografis-stunting-gigi.png` | **1080 × 1350** | PNG | Infografis hubungan kesehatan gigi ibu, gizi anak, dan 1.000 HPK (buat di Canva). Dipakai juga untuk Instagram | Artikel wacana | Infografis hubungan kesehatan gigi dan pencegahan stunting |
| 20 | `rekam-medis-digital-gigi.jpg` | 1600 × 900 | JPG | Tablet rekam medis dengan ikon kunci/perlindungan data | Artikel peminatan: keamanan data | Rekam medis gigi digital dengan perlindungan data |
| 21 | `sterilisasi-alat-gigi.jpg` | 1600 × 900 | JPG | Alat gigi dalam proses sterilisasi/autoklaf | Artikel peminatan: pencegahan penyakit menular | Sterilisasi alat kesehatan gigi di klinik |
| 22 | `placeholder-artikel.jpg` | 1600 × 900 | JPG | Gambar cadangan netral (teal/mint dengan ikon gigi) bila artikel belum punya sampul | Cadangan semua kartu | Gambar sampul artikel |

---

## D. Gambar Halaman Statis (`public/images/halaman/`)

| No | Nama File | Ukuran | Format | Deskripsi | Halaman | Alt Text |
|---|---|---|---|---|---|---|
| 23 | `foto-profil.jpg` | 1000 × 1000 | JPG | Foto diri berseragam/rapi, latar bersih. Dipotong bulat dalam bingkai blob | `/tentang`, kartu Profil Penulis | Foto profil [Nama Anda] |
| 24 | `hobi-1.jpg` | 1400 × 933 | JPG | Foto kegiatan hobi utama | `/hobi` | [Nama hobi] kegiatan favorit saya |
| 25 | `hobi-2.jpg` | 1400 × 933 | JPG | Foto hobi kedua atau hasil karya | `/hobi` | [Keterangan hobi kedua] |
| 26 | `hobi-3.jpg` | 1400 × 933 | JPG | Foto hobi ketiga (opsional, zig-zag lebih seimbang) | `/hobi` | [Keterangan hobi ketiga] |
| 27 | `anatomi-gigi.svg` | 1000 × 800 | SVG | Ilustrasi penampang gigi berlabel (email, dentin, pulpa, akar, gusi). **Beri id tiap bagian** agar bisa dibuat interaktif (hotspot) | `/kesehatan-gigi` | Ilustrasi anatomi gigi dan bagian-bagiannya |
| 28 | `cara-menyikat-gigi.png` | 1080 × 1350 | PNG | Infografis langkah menyikat gigi yang benar (luar, dalam, kunyah, lidah, 2 menit) | `/kesehatan-gigi` | Infografis langkah menyikat gigi yang benar |
| 29 | `makanan-sehat-gigi.jpg` | 1600 × 900 | JPG | Foto "sahabat gigi" (buah, sayur, susu, air putih) berdampingan dengan "musuh gigi" (permen, minuman manis) | `/kesehatan-gigi` | Makanan baik dan buruk bagi kesehatan gigi |
| 30 | `ilustrasi-404.svg` | 800 × 600 | SVG | Ilustrasi gigi bingung/sikat gigi tersesat untuk halaman tidak ditemukan | `not-found.tsx` | Ilustrasi halaman tidak ditemukan |

---

## E. Ringkasan Struktur Akhir

```
public/images/
├── identitas/
│   ├── logo-senyum-sehat-nusantara.svg
│   ├── logo-gigi-line.svg
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   ├── icon-512.png
│   ├── hero-senyum-sehat.jpg
│   ├── hero-senyum-sehat-mobile.jpg
│   ├── og-image.jpg
│   └── hero-bg-halaman.jpg
├── dekorasi/
│   ├── blob-mint.svg
│   ├── wave-divider.svg
│   ├── pola-gigi.svg
│   ├── float-gigi.svg
│   ├── float-sikat.svg
│   └── float-bintang.svg
├── posting/
│   ├── poli-gigi-puskesmas.jpg
│   ├── kegiatan-penyuluhan-ukgs.jpg
│   ├── ibu-hamil-periksa-gigi.jpg
│   ├── infografis-stunting-gigi.png
│   ├── rekam-medis-digital-gigi.jpg
│   ├── sterilisasi-alat-gigi.jpg
│   └── placeholder-artikel.jpg
└── halaman/
    ├── foto-profil.jpg
    ├── hobi-1.jpg
    ├── hobi-2.jpg
    ├── hobi-3.jpg
    ├── anatomi-gigi.svg
    ├── cara-menyikat-gigi.png
    ├── makanan-sehat-gigi.jpg
    └── ilustrasi-404.svg
```

Total **30 file** (9 identitas + 6 dekorasi + 7 posting + 8 halaman statis).

---

## F. Prioritas Pembuatan

| Prioritas | Gambar | Alasan |
|---|---|---|
| **Wajib dulu** | 1, 3, 6, 8, 16, 18, 23, 27, 28 | Menampilkan situs utuh dan memenuhi syarat ≥ 3 gambar |
| **Penting** | 2, 10, 11, 17, 19, 24, 25, 29 | Animasi dan nilai visual |
| **Tambahan** | 4, 5, 7, 9, 12–15, 20, 21, 22, 26, 30 | Poles, SEO, kelengkapan |

---

## G. Sumber, Pembuatan & Etika

| Jenis | Nomor | Cara |
|---|---|---|
| **Foto sendiri (prioritas)** | 16, 17, 23, 24, 25, 26 | Ambil dengan ponsel, cahaya terang, izin tertulis/lisan; samarkan wajah pasien dan anak |
| **Stok bebas royalti** | 6, 7, 9, 18, 20, 21, 29 | Unsplash, Pexels, Pixabay. Cantumkan sumber, mis. *"Foto: Pexels/[nama fotografer]"* |
| **Desain sendiri (Canva/Figma)** | 1, 2, 3, 4, 5, 8, 19, 22, 28 | Pakai palet di design.md |
| **Ilustrasi vektor (SVG)** | 10–15, 27, 30 | Figma/Inkscape, atau SVG bebas lisensi (unDraw, SVG Repo, Lucide) |

Kata kunci pencarian stok: `dental clinic`, `child brushing teeth`, `smiling girl teeth`, `pregnant woman doctor`, `healthy food teeth`, `dental sterilization`, `digital health record`.

---

## H. Tips Teknis

1. **Kompres** sebelum dipakai: Squoosh atau TinyPNG. Target foto ≤ 300 KB, hero ≤ 400 KB. `next/image` otomatis membuat WebP/AVIF.
2. **Hero di layar lebar:** gunakan lebar 2400 px agar tetap tajam pada monitor 1920–2560 px.
3. **Isi atribut `sizes`** pada `next/image` agar browser tidak mengunduh gambar terlalu besar, contoh `sizes="(min-width:1280px) 50vw, 100vw"`.
4. **Hero** pakai `priority`, gambar lain dibiarkan lazy.
5. **Blur placeholder:** `placeholder="blur"` pada gambar lokal agar tidak ada lompatan layout (CLS).
6. **Alt text** wajib untuk gambar bermakna; dekorasi memakai `alt=""`.
7. **Satu foto, banyak ukuran:** simpan master berukuran besar di komputer; yang masuk `public/` cukup versi yang sudah dikompres.
8. **Open Graph:** setelah `og-image.jpg` terpasang, uji tautan dengan alat debug Facebook/WhatsApp supaya pratinjau tampil bagus saat promosi.
