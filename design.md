# Design System — Senyum Sehat Nusantara

Panduan desain visual dan tata letak blog kesehatan gigi (Blogspot). Konsep: **bersih, segar, ramah, terpercaya** — seperti klinik modern yang hangat.

---

## 1. Konsep & Karakter

- **Nuansa:** segar (seperti mint/air), bersih (putih), hangat (aksen koral/peach).
- **Kepribadian:** profesional tetapi ramah, mudah dibaca semua usia, tidak "menakutkan" seperti kesan klinik.
- **Prinsip:**
  1. Ruang putih lega, kartu dengan sudut membulat.
  2. Satu aksen warna hangat untuk tombol dan tautan penting.
  3. Gambar besar dan manusiawi (senyum, aktivitas nyata).
  4. Hierarki jelas: judul besar, subjudul, isi.

---

## 2. Palet Warna

| Peran | Nama | Hex | Penggunaan |
|---|---|---|---|
| Primer | Teal Dalam | `#0F766E` | Header, tautan, judul bagian |
| Primer gelap | Teal Malam | `#134E4A` | Footer, teks judul |
| Sekunder | Mint Segar | `#CCFBF1` | Latar kartu, label, highlight |
| Latar halaman | Putih Gading | `#F8FFFE` | Latar utama |
| Permukaan | Putih | `#FFFFFF` | Kartu, widget |
| Aksen | Koral Hangat | `#F97362` | Tombol, hover, label penting |
| Aksen lembut | Peach | `#FFE4DE` | Kotak catatan/tips |
| Teks utama | Abu Gelap | `#1F2937` | Isi artikel |
| Teks sekunder | Abu Sedang | `#4B5563` | Meta, tanggal |
| Garis | Abu Muda | `#E5E7EB` | Border, pemisah |

Kontras: teks `#1F2937` di atas `#FFFFFF`/`#F8FFFE` lolos WCAG AA; tombol koral gunakan teks gelap `#7A1F14` atau putih tebal ukuran besar.

---

## 3. Tipografi

| Elemen | Font | Ukuran | Berat |
|---|---|---|---|
| Judul blog | Poppins | 36–44px | 700 |
| H1 artikel | Poppins | 32px | 700 |
| H2 | Poppins | 24px | 600 |
| H3 | Poppins | 20px | 600 |
| Isi | Nunito | 17px, line-height 1.75 | 400 |
| Meta/tanggal | Nunito | 14px | 600 |
| Tombol | Poppins | 15px | 600 |

Font Google: `Poppins` dan `Nunito`. Fallback: `system-ui, -apple-system, "Segoe UI", sans-serif`.

---

## 4. Spasi, Radius, Bayangan

- Skala spasi: 4 / 8 / 16 / 24 / 32 / 48 px.
- Radius: kartu 16px, tombol 999px (pil), gambar 12px.
- Bayangan kartu: `0 4px 16px rgba(15, 118, 110, 0.08)`.
- Lebar konten maksimum: 1120px; kolom artikel ±720px; sidebar 300px.

---

## 5. Tata Letak

### 5.1 Desktop (≥ 1024px)

```
┌──────────────────────────────────────────────────────┐
│ HEADER: Logo + Nama Blog     [Search]  [Translate]   │
│ NAV: Beranda | Tentang | Hobi | Kesehatan Gigi | Kontak│
├──────────────────────────────────────────────────────┤
│ HERO: foto senyum + tagline + tombol "Baca Artikel"  │
├───────────────────────────────┬──────────────────────┤
│ KONTEN UTAMA (posting)        │ SIDEBAR              │
│  ┌─────────────────────────┐  │  - Profil mini       │
│  │ Kartu posting + gambar  │  │  - Jam (waktu)       │
│  └─────────────────────────┘  │  - Kalender          │
│  ┌─────────────────────────┐  │  - Artikel terbaru   │
│  │ Kartu posting + gambar  │  │  - Cloud tag         │
│  └─────────────────────────┘  │  - Blogroll          │
│  [Pagination]                 │  - Statistik/Counter │
│                               │  - Google Map        │
├───────────────────────────────┴──────────────────────┤
│ FOOTER: tautan halaman, medsos, hak cipta   [Chat ●] │
└──────────────────────────────────────────────────────┘
```

### 5.2 Mobile (< 768px)
- Satu kolom; menu menjadi hamburger.
- Sidebar pindah ke bawah konten utama (urutan: Artikel terbaru, Cloud tag, Jam, Kalender, Blogroll, Peta, Statistik).
- Tombol Chat tetap di pojok kanan bawah (ukuran 56px).

---

## 6. Komponen

### 6.1 Header & Navigasi
- Latar putih, garis bawah mint 2px; saat scroll tetap menempel (sticky).
- Menu: teks teal; item aktif diberi garis bawah koral 3px.
- Hover: teks koral.

### 6.2 Hero (Beranda)
- Gambar `hero-senyum-sehat.jpg` dengan overlay gradien teal transparan 55%.
- Judul putih 44px, subjudul 18px, tombol koral "Baca Artikel Terbaru".

### 6.3 Kartu Posting
- Gambar atas rasio 16:9, judul H2 teal malam, meta (tanggal + label) abu, ringkasan 2–3 baris, tombol teks "Baca selengkapnya →".
- Hover: naik 4px dan bayangan menebal.

### 6.4 Label Kategori (chip)
- Latar mint, teks teal malam, radius pil, 13px.
- Warna per kategori: Profil Pelayanan = mint; Wacana Kesehatan = peach; Peminatan = biru muda `#DBEAFE`.

### 6.5 Tombol
- Primer: latar koral, teks putih tebal, radius pil, padding 12×24.
- Sekunder: border teal 2px, teks teal, latar transparan.

### 6.6 Kotak Informasi
- **Tips:** latar peach, border kiri koral 4px, ikon 💡.
- **Fakta:** latar mint, border kiri teal 4px, ikon 🦷.
- **Peringatan:** latar `#FEF3C7`, border kiri `#F59E0B`.

### 6.7 Widget Sidebar
- Setiap widget: kartu putih, radius 16px, judul widget H3 dengan garis mint di bawahnya.
- **Jam:** angka besar font Poppins 32px teal, tanggal di bawah.
- **Kalender:** header teal, hari ini ditandai lingkaran koral.
- **Cloud Tag:** chip mint dengan ukuran font bervariasi; hover koral.
- **Statistik:** angka besar teal dengan label kecil.
- **Peta:** iframe tinggi 220px, radius 12px.
- **Chat:** tombol bulat koral dengan ikon percakapan.

### 6.8 Footer
- Latar teal malam, teks putih/mint; tiga kolom: Tentang, Tautan Halaman, Media Sosial.
- Baris bawah: "© 2026 Senyum Sehat Nusantara. Konten bersifat edukasi, bukan pengganti konsultasi dokter gigi."

---

## 7. Desain Tiap Halaman

### 7.1 Beranda (Dinamis)
1. Hero.
2. Strip tiga ikon cepat: *Profil Pelayanan*, *Wacana Kesehatan*, *Peminatan* (mengarah ke label).
3. Daftar kartu posting terbaru.
4. Sidebar widget lengkap.

### 7.2 Tentang Saya & Blog (Statis 1)
- Bagian atas: foto profil bulat 180px di kiri, biodata di kanan.
- Blok "Tentang Blog Ini": visi, target pembaca.
- Tombol menuju *Hobi* dan *Kesehatan Gigi & Mulut*.
- Peta lokasi praktik/PKL.

### 7.3 Hobi (Statis 2)
- Galeri 3 foto (grid 3 kolom di desktop, 1 kolom di ponsel) dengan keterangan.
- Cerita hobi dalam kartu bergantian kiri-kanan (zig-zag).
- Tombol "Kembali ke Beranda".

### 7.4 Kesehatan Gigi & Mulut (Statis 3)
- Daftar isi melekat di atas (tautan anchor ke bagian).
- Setiap bagian: judul H2 dengan ikon, ilustrasi, kotak Fakta/Tips.
- Infografis menyikat gigi di tengah halaman.
- Akordion FAQ mitos vs fakta.
- Tautan ke artikel wacana.

### 7.5 Halaman Artikel (Posting)
- Judul H1, meta (penulis, tanggal, label, estimasi baca).
- Gambar fitur lebar penuh, isi 720px, kutipan dengan garis kiri koral.
- Kotak "Baca juga" (artikel terkait) dan daftar pustaka di akhir.

---

## 8. Ikon & Ilustrasi
- Gaya: ikon garis (outline) 2px, sudut membulat, warna teal.
- Sumber: Lucide, Heroicons, atau emoji sederhana (🦷 🪥 🤰 👶 🍎 📍).
- Ilustrasi: datar (flat) dengan palet yang sama.

---

## 9. Interaksi & Animasi
- Transisi 200ms ease-out untuk hover.
- Kartu muncul dengan fade-up halus saat di-scroll (opsional).
- Hormati `prefers-reduced-motion`.

---

## 10. Aksesibilitas
- Alt text pada semua gambar.
- Fokus keyboard terlihat: outline koral 3px.
- Target sentuh minimal 44×44px.
- Heading berurutan (H1 → H2 → H3), satu H1 per halaman.
- Tautan bergaris bawah di dalam isi artikel.

---

## 11. Implementasi di Blogspot

Langkah: *Tema → Sesuaikan → Edit HTML*, lalu tambahkan CSS pada bagian `<b:skin>` atau melalui *Tema → Sesuaikan → Lanjutan → Tambahkan CSS*.

```css
/* Google Fonts: tambahkan di <head> tema */
/* <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600&family=Poppins:wght@600;700&display=swap" rel="stylesheet"> */

:root {
  --teal: #0F766E;
  --teal-dark: #134E4A;
  --mint: #CCFBF1;
  --bg: #F8FFFE;
  --surface: #FFFFFF;
  --coral: #F97362;
  --peach: #FFE4DE;
  --text: #1F2937;
  --muted: #4B5563;
  --line: #E5E7EB;
  --radius: 16px;
  --shadow: 0 4px 16px rgba(15, 118, 110, 0.08);
}

body {
  background: var(--bg);
  color: var(--text);
  font-family: "Nunito", system-ui, sans-serif;
  font-size: 17px;
  line-height: 1.75;
}

h1, h2, h3, .widget h3 {
  font-family: "Poppins", system-ui, sans-serif;
  color: var(--teal-dark);
}

a { color: var(--teal); }
a:hover { color: var(--coral); }

.post, .widget {
  background: var(--surface);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 24px;
  margin-bottom: 24px;
}

.post-outer:hover .post { transform: translateY(-4px); transition: 200ms ease-out; }

.post img { border-radius: 12px; max-width: 100%; height: auto; }

.widget h3 {
  border-bottom: 3px solid var(--mint);
  padding-bottom: 8px;
  margin-bottom: 16px;
}

.btn {
  display: inline-block;
  background: var(--coral);
  color: #fff;
  font-family: "Poppins", sans-serif;
  font-weight: 600;
  padding: 12px 24px;
  border-radius: 999px;
  text-decoration: none;
}

.tip  { background: var(--peach); border-left: 4px solid var(--coral); padding: 16px; border-radius: 12px; }
.fact { background: var(--mint);  border-left: 4px solid var(--teal);  padding: 16px; border-radius: 12px; }

.cloud-label-widget-content .label-size a {
  background: var(--mint);
  padding: 4px 12px;
  border-radius: 999px;
  text-decoration: none;
}

footer, .footer-outer { background: var(--teal-dark); color: #fff; }

@media (max-width: 768px) {
  body { font-size: 16px; }
  .post, .widget { padding: 16px; }
}
```

**Template HTML kotak tips/fakta (dipakai di posting):**
```html
<div class="tip">💡 <b>Tips:</b> Sikat gigi 2× sehari dengan pasta berfluor.</div>
<div class="fact">🦷 <b>Fakta:</b> Karies adalah penyakit yang bisa dicegah.</div>
```

---

## 12. Logo & Identitas
- Logo: ikon gigi sederhana dengan daun/senyum, warna teal + koral, teks "Senyum Sehat Nusantara".
- Favicon: ikon gigi di lingkaran teal, 512×512 PNG.
- Detail file ada di `daftar-gambar.md`.
