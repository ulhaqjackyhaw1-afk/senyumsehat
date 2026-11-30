"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import type { PostMeta } from "@/lib/post-utils";
import { ease, spring, stagger } from "@/lib/motion";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Sidebar } from "@/components/widgets/Sidebar";

interface HomeClientProps {
  posts: PostMeta[];
  tags: { name: string; count: number }[];
}

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!inView || !ref.current) return;
    if (reduceMotion) {
      ref.current.textContent = to.toLocaleString("id-ID");
      return;
    }
    const controls = animate(0, to, {
      duration: 1.6,
      ease,
      onUpdate: (v) => {
        if (ref.current) {
          ref.current.textContent = Math.round(v).toLocaleString("id-ID");
        }
      },
    });
    return () => controls.stop();
  }, [inView, reduceMotion, to]);

  return <span ref={ref}>0</span>;
}

const categories = [
  {
    title: "Profil Pelayanan",
    description:
      "Alur layanan poli gigi, kegiatan UKGS di sekolah, dan catatan praktik lapangan.",
    label: "Profil Pelayanan",
    Icon: Stethoscope,
  },
  {
    title: "Wacana Kesehatan 2026",
    description:
      "Peran kesehatan gigi ibu hamil dan balita dalam mendukung pencegahan stunting.",
    label: "Wacana Kesehatan",
    Icon: HeartPulse,
  },
  {
    title: "Peminatan Keprofesian",
    description:
      "Rekam medis gigi digital, perlindungan data pasien, dan sterilisasi alat klinis.",
    label: "Peminatan",
    Icon: ShieldCheck,
  },
];

const marqueeItems = [
  "Pelayanan Poli Gigi",
  "Edukasi UKGS",
  "Pencegahan Stunting",
  "Kesehatan Ibu & Anak",
  "Kontrol 6 Bulan Sekali",
  "Sterilisasi Standar",
  "Senyum Sehat Nusantara",
];

export function HomeClient({ posts, tags }: HomeClientProps) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const [activeLabel, setActiveLabel] = useState<string>("Semua");
  const reduceMotion = useReducedMotion();

  const labels = useMemo(
    () => ["Semua", "Profil Pelayanan", "Wacana Kesehatan", "Peminatan"],
    []
  );

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchLabel =
        activeLabel === "Semua" || post.label.includes(activeLabel);
      const q = initialQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchLabel && matchQuery;
    });
  }, [activeLabel, initialQuery, posts]);

  const featuredPost = posts.find((p) => p.featured) ?? posts[0];
  const heroWords = "Senyum Sehat untuk Indonesia".split(" ");

  return (
    <>
      {/* FULL-BLEED HERO */}
      <section className="relative min-h-[76svh] md:min-h-[88vh] w-full flex items-center pt-24 pb-20 overflow-hidden bg-teal-900 text-white">
        <motion.div
          initial={reduceMotion ? undefined : { scale: 1.08 }}
          animate={reduceMotion ? undefined : { scale: 1 }}
          transition={{ duration: 1.2, ease }}
          className="absolute inset-0 z-0"
        >
          <Image
            src="/images/identitas/hero-senyum-sehat.svg"
            alt="Ilustrasi senyum sehat dan pelayanan kesehatan gigi"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{ background: "var(--grad-hero)" }}
            aria-hidden="true"
          />
        </motion.div>

        {/* Floating decorations */}
        <img
          src="/images/dekorasi/float-gigi.svg"
          alt=""
          aria-hidden="true"
          className="hidden xl:block absolute right-[8%] top-[18%] h-20 w-20 opacity-75 animate-float pointer-events-none"
        />
        <img
          src="/images/dekorasi/float-sikat.svg"
          alt=""
          aria-hidden="true"
          className="hidden xl:block absolute right-[24%] bottom-[18%] h-20 w-20 opacity-75 animate-float pointer-events-none"
        />

        <div className="fluid-container relative z-10 grid grid-cols-1 gap-10 xl:grid-cols-12 items-center">
          <div className="xl:col-span-7">
            <motion.p
              initial={reduceMotion ? undefined : { opacity: 0, y: 12 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease }}
              className="text-sm font-bold uppercase tracking-wider text-mint-200"
            >
              Blog Edukasi Kesehatan Gigi &amp; Mulut
            </motion.p>

            <motion.h1
              variants={stagger(0.06)}
              initial={reduceMotion ? "show" : "hidden"}
              animate="show"
              className="display-title mt-3 text-white"
            >
              {heroWords.map((word, idx) => (
                <span
                  key={idx}
                  className="inline-block overflow-hidden align-bottom mr-[0.26em]"
                >
                  <motion.span
                    className={`inline-block ${
                      word === "Indonesia" ? "text-coral-500" : ""
                    }`}
                    variants={{
                      hidden: { y: "110%" },
                      show: { y: 0, transition: { duration: 0.65, ease } },
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </motion.h1>

            <motion.p
              initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35, ease }}
              className="mt-5 max-w-2xl text-base md:text-lg text-mint-50/90 leading-relaxed"
            >
              Catatan lapangan tenaga kesehatan gigi tentang pelayanan poli,
              edukasi kesehatan mulut keluarga, serta peran kesehatan gigi dalam
              pencegahan stunting dan keselamatan ibu hamil.
            </motion.p>

            <motion.div
              initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5, ease }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Button href="#artikel-terbaru" variant="primary">
                Baca Artikel Terbaru
              </Button>
              <Button href="/kesehatan-gigi" variant="outline-white">
                Panduan Kesehatan Gigi
              </Button>
            </motion.div>
          </div>

          {featuredPost && (
            <motion.div
              initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease }}
              className="hidden xl:block xl:col-span-5"
            >
              <div className="rounded-card border border-white/25 bg-white/10 backdrop-blur-xl p-6 shadow-lg2">
                <span className="inline-block rounded-full bg-coral-500 px-3 py-1 text-xs font-bold text-white">
                  Artikel Unggulan
                </span>
                <h2 className="mt-3 font-display text-xl font-bold text-white leading-snug">
                  {featuredPost.title}
                </h2>
                <p className="mt-2 text-sm text-mint-50/85 line-clamp-3">
                  {featuredPost.excerpt}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-white/20 pt-4 text-xs text-mint-200">
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    {featuredPost.readingTime}
                  </span>
                  <Link
                    href={`/blog/${featuredPost.slug}`}
                    className="inline-flex items-center gap-1 font-bold text-white hover:text-coral-100"
                  >
                    Baca selengkapnya
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        <a
          href="#topik-utama"
          aria-label="Gulir ke topik utama"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 text-xs font-bold text-white hover:bg-white/25 transition-colors"
        >
          <span>Gulir</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>

        {/* Wave divider */}
        <div
          className="absolute bottom-0 left-0 right-0 text-mint-200 pointer-events-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1920 64"
            className="w-full h-8 md:h-12"
            preserveAspectRatio="none"
            fill="currentColor"
          >
            <path d="M0 24C320 64 640 64 960 32C1280 0 1600 0 1920 32V64H0V24Z" />
          </svg>
        </div>
      </section>

      {/* MARQUEE */}
      <div
        className="w-full overflow-hidden bg-mint-200 py-3.5 text-teal-900 border-b border-teal-700/10"
        aria-label="Topik utama blog"
      >
        <div
          className={
            reduceMotion
              ? "flex items-center gap-2 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              : "animate-marquee"
          }
        >
          {(reduceMotion ? marqueeItems : [...marqueeItems, ...marqueeItems]).map((item, idx) => (
            <span
              key={idx}
              className="mx-4 sm:mx-6 inline-flex shrink-0 items-center gap-3 font-display text-sm font-bold tracking-wide whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="h-2 w-2 rounded-full bg-coral-500" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      {/* CATEGORY CARDS */}
      <section id="topik-utama" className="section-band">
        <div className="fluid-container">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="h2-fluid text-teal-900 dark:text-mint-50">
                Tiga Pilar Topik Blog
              </h2>
              <p className="mt-2 text-ink-600">
                Pilih kategori untuk menelusuri catatan pelayanan, wacana isu
                strategis kesehatan, dan peminatan keprofesian.
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {categories.map((cat, idx) => (
              <Reveal key={cat.title} delay={idx * 0.08}>
                <button
                  type="button"
                  onClick={() => {
                    setActiveLabel(cat.label);
                    document
                      .getElementById("artikel-terbaru")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="group w-full h-full text-left rounded-card border border-[var(--line)] bg-[var(--white)] p-7 shadow-sm2 hover:-translate-y-2 hover:shadow-md2 transition-all duration-300"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-mint-200 text-teal-700 group-hover:bg-teal-700 group-hover:text-white group-hover:rotate-6 transition-all">
                    <cat.Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 h3-fluid text-teal-900 dark:text-mint-50 group-hover:text-coral-500 transition-colors">
                    {cat.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-600 leading-relaxed">
                    {cat.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 dark:text-teal-500 group-hover:translate-x-1.5 transition-transform">
                    Lihat artikel
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FULL-WIDTH TEAL STATS BAND (Real counts from repo) */}
      <section
        className="w-full py-14 text-white relative overflow-hidden"
        style={{
          background: "var(--grad-cta)",
        }}
      >
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage: "url(/images/dekorasi/pola-gigi.svg)",
            backgroundRepeat: "repeat",
          }}
          aria-hidden="true"
        />
        <div className="fluid-container relative z-10 grid grid-cols-2 gap-8 md:grid-cols-4 text-center">
          <div>
            <p className="font-display text-4xl md:text-5xl font-bold">
              <Counter to={posts.length} />
            </p>
            <p className="mt-1 text-sm font-semibold text-mint-200">
              Artikel Terbit
            </p>
          </div>
          <div>
            <p className="font-display text-4xl md:text-5xl font-bold">
              <Counter to={3} />
            </p>
            <p className="mt-1 text-sm font-semibold text-mint-200">
              Halaman Edukasi Statis
            </p>
          </div>
          <div>
            <p className="font-display text-4xl md:text-5xl font-bold">
              <Counter to={tags.length} />
            </p>
            <p className="mt-1 text-sm font-semibold text-mint-200">
              Topik &amp; Tag Aktif
            </p>
          </div>
          <div>
            <p className="font-display text-4xl md:text-5xl font-bold">
              <Counter to={10} />
            </p>
            <p className="mt-1 text-sm font-semibold text-mint-200">
              Widget Interaktif
            </p>
          </div>
        </div>
      </section>

      {/* DYNAMIC POSTS + STICKY SIDEBAR */}
      <section id="artikel-terbaru" className="section-band">
        <div className="fluid-container">
          <div className="blog-layout">
            <div>
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <h2 className="h2-fluid text-teal-900 dark:text-mint-50">
                    Artikel Terbaru
                  </h2>
                  {initialQuery && (
                    <p className="mt-1 text-sm text-coral-500 font-semibold">
                      Menampilkan hasil filter untuk: &ldquo;{initialQuery}&rdquo;{" "}
                      <Link href="/" className="underline text-teal-700 ml-2">
                        Reset
                      </Link>
                    </p>
                  )}
                </div>

                {/* Animated label filter pills (A13) */}
                <div
                  className="flex flex-wrap gap-2"
                  role="tablist"
                  aria-label="Filter label artikel"
                >
                  {labels.map((lbl) => {
                    const isActive = activeLabel === lbl;
                    return (
                      <button
                        key={lbl}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveLabel(lbl)}
                        className={`relative min-h-[44px] rounded-full px-4 py-2 text-xs md:text-sm font-bold transition-colors ${
                          isActive
                            ? "text-white"
                            : "bg-[var(--white)] border border-[var(--line)] text-ink-600 hover:text-teal-900"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="active-label-pill"
                            transition={spring}
                            className="absolute inset-0 rounded-full bg-teal-700"
                          />
                        )}
                        <span className="relative z-10">{lbl}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {filteredPosts.length === 0 ? (
                <div className="mt-8 rounded-card border border-[var(--line)] bg-[var(--white)] p-10 text-center">
                  <p className="font-display text-lg font-bold text-teal-900 dark:text-mint-50">
                    Belum ada artikel pada kategori ini
                  </p>
                  <p className="mt-2 text-sm text-ink-600">
                    Silakan pilih label lain atau reset pencarian.
                  </p>
                  <div className="mt-5">
                    <Button onClick={() => setActiveLabel("Semua")} variant="secondary">
                      Tampilkan Semua Artikel
                    </Button>
                  </div>
                </div>
              ) : (
                <motion.div
                  layout
                  className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2"
                >
                  <AnimatePresence mode="popLayout">
                    {filteredPosts.map((post, idx) => (
                      <motion.article
                        key={post.slug}
                        layout
                        initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
                        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                        exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.35, ease }}
                        className={`group rounded-card border border-[var(--line)] bg-[var(--white)] overflow-hidden shadow-sm2 hover:-translate-y-1.5 hover:shadow-md2 transition-all duration-300 flex flex-col ${
                          idx === 0 && activeLabel === "Semua" && !initialQuery
                            ? "md:col-span-2"
                            : ""
                        }`}
                      >
                        <Link
                          href={`/blog/${post.slug}`}
                          className="relative block aspect-video w-full overflow-hidden bg-mint-50"
                        >
                          <Image
                            src={post.cover}
                            alt={post.coverAlt}
                            fill
                            sizes="(min-width: 1024px) 45vw, 100vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <span className="absolute top-4 left-4 rounded-full bg-teal-900/85 px-3 py-1 text-xs font-bold text-white">
                            {post.label[0]}
                          </span>
                        </Link>

                        <div className="flex flex-1 flex-col justify-between p-6">
                          <div>
                            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-ink-600">
                              <span className="inline-flex items-center gap-1">
                                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                                {post.date}
                              </span>
                              <span>•</span>
                              <span className="inline-flex items-center gap-1">
                                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                                {post.readingTime}
                              </span>
                            </div>

                            <h3 className="mt-3 font-display text-xl font-bold text-teal-900 dark:text-mint-50 group-hover:text-coral-500 transition-colors leading-snug">
                              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                            </h3>

                            <p className="mt-2.5 text-sm text-ink-600 line-clamp-3 leading-relaxed">
                              {post.excerpt}
                            </p>
                          </div>

                          <div className="mt-5 flex items-center justify-between border-t border-[var(--line)] pt-4">
                            <span className="text-xs font-bold text-ink-600">
                              Oleh {post.author}
                            </span>
                            <Link
                              href={`/blog/${post.slug}`}
                              className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 dark:text-teal-500 group-hover:text-coral-500"
                            >
                              <span>Baca</span>
                              <ArrowRight
                                className="h-4 w-4 transition-transform group-hover:translate-x-1.5"
                                aria-hidden="true"
                              />
                            </Link>
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}
            </div>

            <Sidebar posts={posts} tags={tags} />
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="section-band pt-4">
        <div className="fluid-container">
          <Reveal>
            <div
              className="rounded-card p-8 md:p-14 text-white shadow-lg2 flex flex-col gap-6 md:flex-row md:items-center md:justify-between"
              style={{ background: "var(--grad-cta)" }}
            >
              <div className="max-w-2xl">
                <h2 className="h2-fluid text-white">
                  Rawat Gigi Ibu dan Anak Sejak 1.000 Hari Pertama Kehidupan
                </h2>
                <p className="mt-3 text-sm md:text-base text-mint-50/90">
                  Pelajari anatomi gigi, teknik menyikat gigi dua menit, dan
                  daftar makanan sahabat gigi di halaman panduan lengkap kami.
                </p>
              </div>
              <div className="shrink-0">
                <Button href="/kesehatan-gigi" variant="primary">
                  Buka Panduan Kesehatan Gigi
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
