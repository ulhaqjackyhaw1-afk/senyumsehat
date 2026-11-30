"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, Check, X as XIcon } from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { InfoBox } from "@/components/ui/InfoBox";
import { Reveal } from "@/components/ui/Reveal";

const tocItems = [
  { id: "anatomi", label: "1. Anatomi Gigi" },
  { id: "masalah", label: "2. Masalah Umum Gigi & Gusi" },
  { id: "menyikat", label: "3. Cara Menyikat Gigi" },
  { id: "makanan", label: "4. Sahabat vs Musuh Gigi" },
  { id: "usia", label: "5. Perawatan per Kelompok Usia" },
  { id: "tanda-bahaya", label: "6. Tanda Bahaya ke Dokter Gigi" },
  { id: "faq", label: "7. FAQ Mitos vs Fakta" },
];

const anatomyParts = [
  {
    id: "email",
    name: "Email (Enamel)",
    desc: "Lapisan terluar mahkota gigi yang paling keras, melindungi gigi dari gesekan kunyah dan asam makanan.",
  },
  {
    id: "dentin",
    name: "Dentin",
    desc: "Lapisan di bawah email berwarna kekuningan dengan saluran mikroskopis menuju saraf. Jika terbuka, gigi terasa ngilu.",
  },
  {
    id: "pulpa",
    name: "Pulpa",
    desc: "Ruang di tengah gigi berisi pembuluh darah dan saraf yang memberi nutrisi serta sensasi pada gigi.",
  },
  {
    id: "gusi",
    name: "Gusi (Gingiva)",
    desc: "Jaringan lunak merah muda yang membungkus leher gigi dan tulang rahang, menjaga kestabilan gigi.",
  },
  {
    id: "akar",
    name: "Akar & Sementum",
    desc: "Bagian gigi yang tertanam di tulang rahang dan dilapisi sementum untuk melekatkan serat penyangga gigi.",
  },
];

const problems = [
  {
    name: "Karies (Gigi Berlubang)",
    summary:
      "Kerusakan jaringan keras gigi akibat asam yang dihasilkan bakteri plak dari sisa gula.",
    prevention: "Kurangi camilan manis lengket dan sikat gigi dengan pasta berfluoride.",
  },
  {
    name: "Gingivitis (Radang Gusi)",
    summary:
      "Gusi tampak merah, bengkak, dan mudah berdarah saat menyikat gigi akibat penumpukan plak.",
    prevention: "Sikat gigi lembut di batas gusi dan bersihkan sela gigi secara rutin.",
  },
  {
    name: "Periodontitis",
    summary:
      "Peradangan lanjutan yang merusak jaringan penyangga dan tulang di sekitar gigi hingga gigi goyang.",
    prevention: "Tangani radang gusi sejak dini dan lakukan scaling berkala.",
  },
  {
    name: "Karang Gigi (Kalkulus)",
    summary:
      "Plak yang mengeras karena mineral air liur; tidak bisa hilang hanya dengan menyikat gigi.",
    prevention: "Kontrol ke poli gigi tiap 6 bulan untuk pembersihan karang gigi (scaling).",
  },
  {
    name: "Gigi Sensitif",
    summary:
      "Ngilu tajam singkat saat minum dingin, panas, atau asam akibat terbukanya lapisan dentin.",
    prevention: "Gunakan sikat berbulu lembut dan hindari menyikat gigi terlalu keras.",
  },
];

const ageGroups = [
  {
    id: "bumil",
    label: "Ibu Hamil",
    points: [
      "Periksa gigi minimal 1 kali selama kehamilan (ideal pada trimester kedua).",
      "Jaga kebersihan mulut untuk mencegah gingivitis kehamilan.",
      "Setelah mual muntah, berkumur air putih dahulu dan tunggu 30 menit sebelum menyikat gigi.",
    ],
  },
  {
    id: "balita",
    label: "Bayi & Balita",
    points: [
      "Bersihkan gusi bayi dengan kain kasa lembap bersih setelah menyusu.",
      "Begitu gigi pertama tumbuh, sikat dengan sikat khusus bayi berbulu lembut.",
      "Hindari kebiasaan menidurkan anak sambil mengisap botol susu manis.",
    ],
  },
  {
    id: "anak",
    label: "Anak Sekolah",
    points: [
      "Sikat gigi 2 kali sehari selama 2 menit dengan pengawasan orang tua.",
      "Biasakan minum air putih setelah mengonsumsi makanan manis.",
      "Ikuti penjaringan kesehatan gigi UKGS dan periksa rutin tiap 6 bulan.",
    ],
  },
  {
    id: "dewasa",
    label: "Dewasa & Lansia",
    points: [
      "Bersihkan sela gigi dengan benang gigi (dental floss) atau sikat interdental.",
      "Lakukan pembersihan karang gigi (scaling) secara berkala.",
      "Rawat gigi tiruan dengan membersihkannya setiap hari dan melepasnya saat tidur malam.",
    ],
  },
];

const faqItems = [
  {
    question: "Mitos atau Fakta: Ibu hamil tidak boleh periksa atau merawat gigi?",
    answer:
      "Mitos. Pemeriksaan dan perawatan gigi dasar justru dianjurkan selama kehamilan, terutama pada trimester kedua, agar infeksi mulut tidak mengganggu kesehatan ibu maupun janin.",
  },
  {
    question: "Mitos atau Fakta: Gigi susu berlubang tidak perlu dirawat karena nanti tanggal?",
    answer:
      "Mitos. Gigi susu berfungsi untuk mengunyah makanan bergizi, membantu bicara, dan menjaga ruang bagi gigi tetap. Kerusakan dini dapat memicu nyeri, infeksi, dan mengganggu pertumbuhan gigi pengganti.",
  },
  {
    question: "Mitos atau Fakta: Menyikat gigi lebih keras membuat gigi lebih bersih?",
    answer:
      "Mitos. Tekanan berlebihan justru mengikis lapisan email dan membuat gusi turun (resesi), yang memicu gigi sensitif. Gunakan sikat berbulu lembut dengan gerakan memutar pelan.",
  },
  {
    question: "Mitos atau Fakta: Scaling (pembersihan karang gigi) menipiskan email gigi?",
    answer:
      "Mitos. Alat scaler bekerja dengan getaran ultrasonik untuk melepaskan karang gigi yang menempel di permukaan gigi, bukan mengikis struktur email yang sehat.",
  },
];

export function KesehatanGigiClient() {
  const [activeId, setActiveId] = useState("anatomi");
  const [selectedPart, setSelectedPart] = useState(anatomyParts[0]);
  const [activeAge, setActiveAge] = useState(ageGroups[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-25% 0px -60% 0px" }
    );

    for (const item of tocItems) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const currentAgeGroup =
    ageGroups.find((g) => g.id === activeAge) ?? ageGroups[0];

  return (
    <>
      <section
        className="w-full pt-32 pb-16 text-white"
        style={{ background: "var(--grad-cta)" }}
      >
        <div className="fluid-container">
          <p className="text-xs font-bold uppercase tracking-wider text-mint-200">
            Halaman Statis 3 • Pusat Edukasi
          </p>
          <h1 className="h1-fluid mt-2 text-white">
            Panduan Kesehatan Gigi &amp; Mulut
          </h1>
          <p className="mt-3 max-w-2xl text-mint-50/90">
            Referensi praktis untuk memahami anatomi gigi, mencegah gigi
            berlubang dan radang gusi, serta merawat senyum sehat di setiap tahap
            usia.
          </p>
        </div>
      </section>

      <section className="section-band">
        <div className="fluid-container grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Sticky TOC */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24 rounded-card border border-[var(--line)] bg-[var(--white)] p-5 shadow-sm2">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-teal-700">
              Daftar Isi
            </h2>
            <nav aria-label="Daftar isi panduan" className="mt-3 space-y-1">
              {tocItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`block rounded-xl px-3 py-2 text-xs md:text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-teal-700 text-white"
                        : "text-ink-600 hover:bg-mint-50 hover:text-teal-900"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-9 space-y-16">
            {/* 1. Anatomi */}
            <section id="anatomi" className="scroll-mt-24">
              <Reveal>
                <h2 className="h2-fluid text-teal-900 dark:text-mint-50">
                  1. Mengenal Anatomi Gigi
                </h2>
                <p className="mt-2 text-ink-600">
                  Pilih bagian gigi di bawah ini untuk membaca fungsi masing-masing
                  lapisan.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12 items-center rounded-card border border-[var(--line)] bg-[var(--white)] p-6 shadow-sm2">
                  <div className="md:col-span-7 relative aspect-[5/4] w-full overflow-hidden rounded-2xl bg-mint-50">
                    <Image
                      src="/images/halaman/anatomi-gigi.svg"
                      alt="Ilustrasi anatomi gigi dan bagian-bagiannya"
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-contain"
                    />
                  </div>
                  <div className="md:col-span-5 space-y-3">
                    <div className="flex flex-wrap gap-2">
                      {anatomyParts.map((part) => (
                        <button
                          key={part.id}
                          type="button"
                          onClick={() => setSelectedPart(part)}
                          className={`min-h-[40px] rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                            selectedPart.id === part.id
                              ? "bg-coral-500 text-white"
                              : "bg-mint-200/70 text-teal-900 hover:bg-mint-200"
                          }`}
                        >
                          {part.name}
                        </button>
                      ))}
                    </div>
                    <div className="rounded-2xl bg-mint-50 dark:bg-teal-900/40 p-4 border border-[var(--line)]">
                      <h3 className="font-display text-base font-bold text-teal-900 dark:text-mint-50">
                        {selectedPart.name}
                      </h3>
                      <p className="mt-1.5 text-sm text-ink-600 leading-relaxed">
                        {selectedPart.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </section>

            {/* 2. Masalah Umum */}
            <section id="masalah" className="scroll-mt-24">
              <Reveal>
                <h2 className="h2-fluid text-teal-900 dark:text-mint-50">
                  2. Masalah Umum Gigi &amp; Gusi
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {problems.map((prob) => (
                    <div
                      key={prob.name}
                      className="rounded-card border border-[var(--line)] bg-[var(--white)] p-5 shadow-sm2"
                    >
                      <h3 className="font-display text-base font-bold text-teal-900 dark:text-mint-50">
                        {prob.name}
                      </h3>
                      <p className="mt-1.5 text-sm text-ink-600">{prob.summary}</p>
                      <p className="mt-3 rounded-xl bg-mint-50 dark:bg-teal-900/40 px-3 py-2 text-xs font-semibold text-teal-700 dark:text-mint-200">
                        Pencegahan: {prob.prevention}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </section>

            {/* 3. Cara Menyikat Gigi */}
            <section id="menyikat" className="scroll-mt-24">
              <Reveal>
                <h2 className="h2-fluid text-teal-900 dark:text-mint-50">
                  3. Cara Menyikat Gigi yang Benar (2 Menit)
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12 items-center">
                  <div className="md:col-span-6 relative aspect-[4/5] w-full overflow-hidden rounded-card border border-[var(--line)] bg-[var(--white)] shadow-sm2">
                    <Image
                      src="/images/halaman/cara-menyikat-gigi.svg"
                      alt="Infografis langkah menyikat gigi yang benar"
                      fill
                      sizes="(min-width: 768px) 40vw, 100vw"
                      className="object-contain p-2"
                    />
                  </div>
                  <div className="md:col-span-6 space-y-4">
                    <InfoBox type="tips" title="Aturan Emas 2×2">
                      Sikat gigi <strong>2 kali sehari</strong> (pagi setelah
                      sarapan dan malam sebelum tidur) selama{" "}
                      <strong>2 menit</strong> dengan pasta gigi berfluoride.
                    </InfoBox>
                    <p className="text-sm text-ink-600 leading-relaxed">
                      Setelah menyikat gigi, cukup ludahkan sisa busa tanpa
                      berkumur air terlalu banyak agar kandungan fluoride dapat
                      bekerja lebih lama melindungi permukaan email gigi. Ganti
                      sikat gigi setiap 3 bulan atau bila bulu sikat sudah mekar.
                    </p>
                  </div>
                </div>
              </Reveal>
            </section>

            {/* 4. Makanan */}
            <section id="makanan" className="scroll-mt-24">
              <Reveal>
                <h2 className="h2-fluid text-teal-900 dark:text-mint-50">
                  4. Sahabat Gigi vs Musuh Gigi
                </h2>
                <div className="mt-6 relative aspect-video w-full overflow-hidden rounded-card border border-[var(--line)] bg-[var(--white)] shadow-sm2">
                  <Image
                    src="/images/halaman/makanan-sehat-gigi.svg"
                    alt="Perbandingan makanan sahabat gigi dan makanan yang perlu dibatasi"
                    fill
                    sizes="(min-width: 1024px) 70vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="rounded-card border border-teal-500/30 bg-mint-50 dark:bg-teal-900/30 p-6">
                    <h3 className="font-display text-lg font-bold text-teal-900 dark:text-mint-50 flex items-center gap-2">
                      <Check className="h-5 w-5 text-teal-700" aria-hidden="true" />
                      Sahabat Gigi
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-ink-600">
                      <li>• Sayur dan buah berserat renyah (apel, wortel, pir)</li>
                      <li>• Sumber kalsium dan fosfor (susu, keju, ikan, tempe)</li>
                      <li>• Air putih untuk membantu pembilasan alami rongga mulut</li>
                    </ul>
                  </div>
                  <div className="rounded-card border border-coral-500/30 bg-coral-100/40 dark:bg-coral-500/10 p-6">
                    <h3 className="font-display text-lg font-bold text-teal-900 dark:text-mint-50 flex items-center gap-2">
                      <XIcon className="h-5 w-5 text-coral-500" aria-hidden="true" />
                      Perlu Dibatasi
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-ink-600">
                      <li>• Permen lengket, cokelat manis, dan kue manis di sela makan</li>
                      <li>• Minuman bersoda, teh/kopi kemasan tinggi gula</li>
                      <li>• Kebiasaan ngemil manis larut malam sebelum tidur</li>
                    </ul>
                  </div>
                </div>
              </Reveal>
            </section>

            {/* 5. Per Kelompok Usia */}
            <section id="usia" className="scroll-mt-24">
              <Reveal>
                <h2 className="h2-fluid text-teal-900 dark:text-mint-50">
                  5. Perawatan per Kelompok Usia
                </h2>
                <div
                  className="mt-5 flex flex-wrap gap-2"
                  role="tablist"
                  aria-label="Pilih kelompok usia"
                >
                  {ageGroups.map((group) => (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={activeAge === group.id}
                      onClick={() => setActiveAge(group.id)}
                      className={`min-h-[44px] rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                        activeAge === group.id
                          ? "bg-teal-700 text-white"
                          : "bg-[var(--white)] border border-[var(--line)] text-ink-600 hover:text-teal-900"
                      }`}
                    >
                      {group.label}
                    </button>
                  ))}
                </div>
                <div className="mt-4 rounded-card border border-[var(--line)] bg-[var(--white)] p-6 shadow-sm2">
                  <h3 className="font-display text-lg font-bold text-teal-900 dark:text-mint-50">
                    Fokus Perawatan: {currentAgeGroup.label}
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-ink-600">
                    {currentAgeGroup.points.map((pt) => (
                      <li key={pt}>• {pt}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </section>

            {/* 6. Tanda Bahaya */}
            <section id="tanda-bahaya" className="scroll-mt-24">
              <Reveal>
                <h2 className="h2-fluid text-teal-900 dark:text-mint-50 flex items-center gap-2">
                  <AlertTriangle className="h-6 w-6 text-coral-500" aria-hidden="true" />
                  6. Tanda Bahaya untuk Segera ke Dokter Gigi
                </h2>
                <InfoBox type="peringatan" title="Jangan Tunggu Parah">
                  Segera periksakan diri ke poli gigi atau fasilitas kesehatan
                  apabila mengalami nyeri gigi berdenyut yang mengganggu tidur,
                  pembengkakan pipi atau gusi bernanah, gusi terus berdarah,
                  atau sariawan yang tidak kunjung sembuh lebih dari 2 minggu.
                </InfoBox>
              </Reveal>
            </section>

            {/* 7. FAQ Mitos vs Fakta */}
            <section id="faq" className="scroll-mt-24">
              <Reveal>
                <h2 className="h2-fluid text-teal-900 dark:text-mint-50 mb-5">
                  7. FAQ: Mitos vs Fakta Kesehatan Gigi
                </h2>
                <Accordion items={faqItems} />
              </Reveal>
            </section>

            {/* CTA to Wacana article */}
            <div
              className="rounded-card p-7 md:p-10 text-white flex flex-col gap-5 md:flex-row md:items-center md:justify-between shadow-md2"
              style={{ background: "var(--grad-cta)" }}
            >
              <div>
                <h2 className="h3-fluid text-white">
                  Pelajari Kaitan Kesehatan Gigi dengan Pencegahan Stunting
                </h2>
                <p className="mt-1.5 text-sm text-mint-50/90">
                  Baca artikel wacana lengkap tentang peran kesehatan mulut ibu
                  hamil dan balita pada 1.000 Hari Pertama Kehidupan.
                </p>
              </div>
              <div className="shrink-0 flex flex-wrap gap-3">
                <Button
                  href="/blog/dari-mulut-ibu-untuk-tumbuh-kembang-anak"
                  variant="primary"
                >
                  Baca Artikel Wacana
                </Button>
                <Link
                  href="/"
                  className="inline-flex min-h-[44px] items-center rounded-full border border-white/60 px-5 py-2.5 text-sm font-bold text-white hover:bg-white hover:text-teal-900 transition-colors"
                >
                  Beranda
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
