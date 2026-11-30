import Image from "next/image";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="pt-32 pb-24">
      <div className="fluid-container max-w-2xl text-center">
        <div className="relative mx-auto aspect-[4/3] w-full max-w-md">
          <Image
            src="/images/halaman/ilustrasi-404.svg"
            alt="Ilustrasi halaman tidak ditemukan"
            fill
            sizes="448px"
            className="object-contain"
          />
        </div>
        <h1 className="h1-fluid mt-6 text-teal-900 dark:text-mint-50">
          Halaman Tidak Ditemukan
        </h1>
        <p className="mt-3 text-ink-600">
          Maaf, tautan yang Anda tuju mungkin sudah dipindahkan atau belum
          tersedia. Mari kembali ke halaman utama untuk membaca artikel terbaru.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button href="/" variant="primary">
            Kembali ke Beranda
          </Button>
          <Button href="/kesehatan-gigi" variant="secondary">
            Panduan Kesehatan Gigi
          </Button>
        </div>
      </div>
    </section>
  );
}
