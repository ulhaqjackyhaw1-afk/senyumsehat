import type { Metadata } from "next";
import Image from "next/image";
import { ArrowLeft, Camera, Dumbbell, Palette } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { InfoBox } from "@/components/ui/InfoBox";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Hobi & Cerita",
  description:
    "Mengenal hobi fotografi edukasi, desain poster kesehatan, dan olahraga serta kaitannya dengan profesi tenaga kesehatan gigi.",
};

const hobbies = [
  {
    title: "Fotografi & Dokumentasi Kegiatan",
    description:
      "Mengabadikan momen kegiatan penyuluhan, suasana ruang kerja yang rapi, serta objek kecil di sekitar kampus dan fasilitas kesehatan. Kebiasaan ini melatih kepekaan visual dan ketelitian terhadap detail.",
    image: "/images/halaman/hobi-1.svg",
    alt: "Ilustrasi hobi fotografi dan dokumentasi edukasi",
    Icon: Camera,
  },
  {
    title: "Desain Poster & Infografis Edukasi",
    description:
      "Menyusun informasi kesehatan gigi yang padat menjadi poster atau infografis visual yang ringan dibaca oleh anak-anak, ibu hamil, dan orang tua di media sosial maupun ruang tunggu poli.",
    image: "/images/halaman/hobi-2.svg",
    alt: "Ilustrasi hobi desain poster dan infografis kesehatan",
    Icon: Palette,
  },
  {
    title: "Olahraga & Gaya Hidup Aktif",
    description:
      "Berjalan santai atau bersepeda ringan di akhir pekan membantu menjaga stamina tubuh. Pelayanan di kursi gigi menuntut postur tubuh yang baik dan fokus yang stabil sepanjang jam praktik.",
    image: "/images/halaman/hobi-3.svg",
    alt: "Ilustrasi hobi olahraga dan gaya hidup aktif",
    Icon: Dumbbell,
  },
];

export default function HobiPage() {
  return (
    <>
      <section
        className="w-full pt-32 pb-16 text-white"
        style={{ background: "var(--grad-cta)" }}
      >
        <div className="fluid-container">
          <p className="text-xs font-bold uppercase tracking-wider text-mint-200">
            Halaman Statis 2 • Sisi Personal
          </p>
          <h1 className="h1-fluid mt-2 text-white">Hobi &amp; Minat</h1>
          <p className="mt-3 max-w-2xl text-mint-50/90">
            Aktivitas di luar jam praktik yang menjaga keseimbangan hidup dan
            memperkaya cara menyampaikan edukasi kesehatan gigi.
          </p>
        </div>
      </section>

      <section className="section-band">
        <div className="fluid-container space-y-16">
          {hobbies.map((hobby, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <Reveal key={hobby.title} delay={0.05}>
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
                  <div
                    className={`lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}
                  >
                    <div className="group relative aspect-[3/2] w-full overflow-hidden rounded-card border border-[var(--line)] bg-[var(--white)] shadow-md2 transition-transform duration-300 rotate-1 hover:rotate-0">
                      <Image
                        src={hobby.image}
                        alt={hobby.alt}
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}
                  >
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-mint-200 text-teal-700">
                      <hobby.Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h2 className="mt-4 h2-fluid text-teal-900 dark:text-mint-50">
                      {hobby.title}
                    </h2>
                    <p className="mt-3 text-ink-600 leading-relaxed">
                      {hobby.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}

          <div className="max-w-4xl mx-auto pt-4">
            <InfoBox type="fakta" title="Kaitan Hobi dengan Profesi Kesehatan Gigi">
              Ketelitian saat memotret, kemampuan menyederhanakan pesan lewat
              desain infografis, serta kebugaran fisik dari berolahraga saling
              mendukung pekerjaan di poli gigi yang memerlukan koordinasi tangan
              halus, kesabaran, dan komunikasi promotif yang menarik.
            </InfoBox>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/" variant="primary">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Kembali ke Beranda
              </Button>
              <Button href="/tentang" variant="secondary">
                Lihat Profil Penulis
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
