import type { Metadata } from "next";
import Image from "next/image";
import { GraduationCap, Heart, Mail, MapPin, Sparkles, Stethoscope } from "lucide-react";
import { siteMeta } from "@/lib/links";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { InfoBox } from "@/components/ui/InfoBox";
import { MapEmbed } from "@/components/widgets/MapEmbed";

export const metadata: Metadata = {
  title: "Tentang Saya & Blog",
  description:
    "Profil Ismiya Sari Dewi, Mahasiswa Jurusan Kesehatan Gigi Poltekkes Kemenkes Semarang, penulis blog Senyum Sehat Nusantara.",
};

const timeline = [
  {
    period: "Pendidikan",
    title: "Program Studi Kesehatan / Keperawatan Gigi",
    detail:
      "Mendalami promosi kesehatan rongga mulut, pelayanan asuhan kesehatan gigi dan mulut, serta komunikasi edukatif bagi masyarakat.",
  },
  {
    period: "Peminatan",
    title: "Kesehatan Ibu & Anak, Rekam Medis Digital, dan PPI",
    detail:
      "Fokus pada integrasi kesehatan gigi dengan 1.000 Hari Pertama Kehidupan, dokumentasi digital yang aman, serta sterilisasi standar.",
  },
  {
    period: "Praktik Lapangan",
    title: "Poli Gigi & Program UKGS/UKGMD",
    detail:
      "Terlibat dalam penyuluhan siswa sekolah dasar, pemeriksaan gigi dasar, dan edukasi kader Posyandu.",
  },
];

export default function TentangPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="w-full pt-32 pb-16 text-white"
        style={{ background: "var(--grad-cta)" }}
      >
        <div className="fluid-container">
          <p className="text-xs font-bold uppercase tracking-wider text-mint-200">
            Halaman Statis 1 • Profil
          </p>
          <h1 className="h1-fluid mt-2 text-white">Tentang Saya &amp; Blog</h1>
          <p className="mt-3 max-w-2xl text-mint-50/90">
            Mengenal penulis di balik Senyum Sehat Nusantara, visi edukasi,
            serta ruang lingkup pelayanan kesehatan gigi.
          </p>
        </div>
      </section>

      {/* Profile section */}
      <section className="section-band">
        <div className="fluid-container grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-5 flex justify-center">
            <div className="relative h-72 w-72 md:h-80 md:w-80">
              <img
                src="/images/dekorasi/blob-mint.svg"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full scale-110"
              />
              <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-white shadow-lg2">
                <Image
                  src="/images/profile/foto_profil_ismiya.jpeg"
                  alt={`Foto profil ${siteMeta.author}`}
                  fill
                  sizes="320px"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <h2 className="h2-fluid text-teal-900 dark:text-mint-50">
              {siteMeta.author}
            </h2>
            <p className="mt-1 font-display text-base font-semibold text-coral-500">
              {siteMeta.role} • {siteMeta.institution}
            </p>
            <p className="mt-4 text-ink-600 leading-relaxed">
              Selamat datang di <strong>Senyum Sehat Nusantara</strong>. Blog
              ini hadir sebagai ruang berbagi catatan lapangan dari poli gigi,
              materi penyuluhan kesehatan rongga mulut yang mudah dipahami
              keluarga, serta ulasan isu strategis kesehatan nasional.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--white)] p-4">
                <p className="flex items-center gap-2 font-display text-sm font-bold text-teal-900 dark:text-mint-50">
                  <Heart className="h-4 w-4 text-coral-500" aria-hidden="true" />
                  Visi Blog
                </p>
                <p className="mt-1 text-xs text-ink-600">
                  Menjadikan edukasi kesehatan gigi dan mulut terasa ramah,
                  praktis, dan dekat dengan kehidupan keluarga Indonesia.
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--white)] p-4">
                <p className="flex items-center gap-2 font-display text-sm font-bold text-teal-900 dark:text-mint-50">
                  <Stethoscope className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  Target Pembaca
                </p>
                <p className="mt-1 text-xs text-ink-600">
                  Masyarakat umum, ibu hamil dan orang tua balita, siswa sekolah,
                  serta sejawat mahasiswa dan tenaga kesehatan gigi.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/hobi" variant="primary">
                Kenali Hobi Saya
              </Button>
              <Button href="/kesehatan-gigi" variant="secondary">
                Panduan Kesehatan Gigi
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Fun Facts */}
      <section className="section-band pt-0">
        <div className="fluid-container max-w-4xl">
          <Reveal>
            <div className="rounded-card border border-[var(--line)] bg-[var(--white)] p-6 md:p-8 shadow-sm2">
              <h2 className="h2-fluid text-teal-900 dark:text-mint-50 flex items-center gap-2.5">
                <Sparkles className="h-6 w-6 text-coral-500" aria-hidden="true" />
                Fun Facts tentang Ismiya
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {siteMeta.funFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="rounded-2xl border border-[var(--line)] bg-mint-50/60 dark:bg-teal-900/30 p-4"
                  >
                    <p className="font-display text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-mint-200">
                      {fact.label}
                    </p>
                    <p className="mt-1.5 text-sm text-ink-900 dark:text-mint-50 leading-relaxed">
                      {fact.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-band pt-0">
        <div className="fluid-container max-w-4xl">
          <Reveal>
            <h2 className="h2-fluid text-teal-900 dark:text-mint-50 flex items-center gap-2.5">
              <GraduationCap className="h-7 w-7 text-teal-700" aria-hidden="true" />
              Perjalanan Pendidikan &amp; Praktik
            </h2>
          </Reveal>

          <div className="mt-8 space-y-6 border-l-2 border-teal-500/40 pl-6">
            {timeline.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.08}>
                <div className="relative rounded-card border border-[var(--line)] bg-[var(--white)] p-6 shadow-sm2">
                  <span
                    className="absolute -left-[33px] top-7 h-4 w-4 rounded-full border-2 border-white bg-coral-500"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                    {item.period}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-teal-900 dark:text-mint-50">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-600 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10">
            <InfoBox type="peringatan" title="Disclaimer Edukasi">
              Seluruh tulisan pada blog ini disusun untuk tujuan edukasi dan
              dokumentasi pembelajaran. Informasi di situs ini tidak
              menggantikan pemeriksaan klinis, diagnosis, maupun rencana
              perawatan langsung dari dokter gigi.
            </InfoBox>
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section className="section-band pt-0">
        <div className="fluid-container max-w-4xl">
          <div className="rounded-card border border-[var(--line)] bg-[var(--white)] p-6 md:p-8 shadow-sm2">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 items-center">
              <div>
                <h2 className="h3-fluid text-teal-900 dark:text-mint-50">
                  Lokasi Praktik &amp; Kontak
                </h2>
                <p className="mt-3 flex items-start gap-2 text-sm text-ink-600">
                  <MapPin className="h-4 w-4 text-coral-500 shrink-0 mt-1" aria-hidden="true" />
                  <span>{siteMeta.location}</span>
                </p>
                <p className="mt-2 flex items-center gap-2 text-sm text-ink-600">
                  <Mail className="h-4 w-4 text-teal-700 shrink-0" aria-hidden="true" />
                  <span>{siteMeta.email}</span>
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button href="/kontak" variant="secondary">
                    Kirim Pesan
                  </Button>
                  <Button href="/" variant="primary">
                    Kembali ke Beranda
                  </Button>
                </div>
              </div>
              <MapEmbed />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
