"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { blogRollLinks, siteMeta } from "@/lib/links";

export function Footer() {
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (h > 0) {
        setScrollPct(Math.min(100, Math.round((window.scrollY / h) * 100)));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (scrollPct / 100) * circumference;

  return (
    <footer className="relative mt-12 bg-teal-900 text-white pt-16 pb-24 lg:pb-10 overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 -translate-y-[1px] text-[var(--mint-50)] pointer-events-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1920 80"
          className="w-full h-10 md:h-16 rotate-180"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0 32C240 80 480 80 720 44C960 8 1200 8 1440 44C1680 80 1800 68 1920 44V80H0V32Z" />
        </svg>
      </div>

      <div className="fluid-container">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700">
                <svg viewBox="0 0 64 64" className="h-7 w-7" fill="none" aria-hidden="true">
                  <path
                    d="M32 15c-8.2 0-14 5-14 13 0 5.8 2.4 9.8 3.6 15.6 1.1 5.2 1.6 11.4 5.2 11.4 2.6 0 3.3-5.4 5.2-5.4s2.6 5.4 5.2 5.4c3.6 0 4.1-6.2 5.2-11.4C43.6 37.8 46 33.8 46 28c0-8-5.8-13-14-13Z"
                    fill="#FFFFFF"
                  />
                  <path
                    d="M25.5 28.5c1.8 2 4 3 6.5 3s4.7-1 6.5-3"
                    stroke="#F97362"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="font-display text-lg font-bold">
                Senyum Sehat <span className="text-coral-500">Nusantara</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-mint-200/85 leading-relaxed">
              {siteMeta.tagline}
            </p>
            <p className="mt-3 text-xs text-mint-200/70">
              Penulis: {siteMeta.author} ({siteMeta.institution})
            </p>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-white">
              Halaman Blog
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-mint-200/85">
              <li>
                <Link href="/" className="hover:text-coral-500 transition-colors">
                  Beranda (Daftar Artikel)
                </Link>
              </li>
              <li>
                <Link href="/tentang" className="hover:text-coral-500 transition-colors">
                  Tentang Saya &amp; Blog
                </Link>
              </li>
              <li>
                <Link href="/hobi" className="hover:text-coral-500 transition-colors">
                  Hobi &amp; Cerita
                </Link>
              </li>
              <li>
                <Link
                  href="/kesehatan-gigi"
                  className="hover:text-coral-500 transition-colors"
                >
                  Panduan Kesehatan Gigi &amp; Mulut
                </Link>
              </li>
              <li>
                <Link href="/kontak" className="hover:text-coral-500 transition-colors">
                  Kontak &amp; Masukan
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-white">
              Label Artikel
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-mint-200/85">
              <li>
                <Link
                  href="/label/Profil%20Pelayanan"
                  className="hover:text-coral-500 transition-colors"
                >
                  Profil Pelayanan
                </Link>
              </li>
              <li>
                <Link
                  href="/label/Wacana%20Kesehatan"
                  className="hover:text-coral-500 transition-colors"
                >
                  Wacana Kesehatan 2026
                </Link>
              </li>
              <li>
                <Link
                  href="/label/Peminatan"
                  className="hover:text-coral-500 transition-colors"
                >
                  Peminatan Keprofesian
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-white">
              Tautan Rujukan
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-mint-200/85">
              {blogRollLinks.slice(0, 4).map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-coral-500 transition-colors"
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 text-xs text-mint-200/75 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Senyum Sehat Nusantara. Dibuat untuk edukasi
            kesehatan gigi dan mulut.
          </p>
          <p>
            Disclaimer: Konten bersifat edukatif dan tidak menggantikan pemeriksaan
            langsung oleh dokter gigi atau tenaga kesehatan gigi.
          </p>
        </div>
      </div>

      {scrollPct > 12 && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Kembali ke atas halaman"
          className="fixed bottom-24 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-teal-900/90 text-white shadow-md2 hover:bg-coral-500 transition-colors"
        >
          <svg
            className="absolute inset-0 h-12 w-12 -rotate-90"
            viewBox="0 0 48 48"
            aria-hidden="true"
          >
            <circle
              cx="24"
              cy="24"
              r={radius}
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="3"
              fill="none"
            />
            <circle
              cx="24"
              cy="24"
              r={radius}
              stroke="#F97362"
              strokeWidth="3"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
            />
          </svg>
          <ArrowUp className="relative h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </footer>
  );
}
