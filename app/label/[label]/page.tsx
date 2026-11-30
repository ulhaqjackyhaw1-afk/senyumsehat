import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  formatIndonesianDate,
  getAllLabels,
  getPostsByLabel,
} from "@/lib/posts";
import { Button } from "@/components/ui/Button";

interface LabelPageProps {
  params: Promise<{ label: string }>;
}

export async function generateStaticParams() {
  return getAllLabels().map((l) => ({ label: encodeURIComponent(l.name) }));
}

export async function generateMetadata({
  params,
}: LabelPageProps): Promise<Metadata> {
  const { label } = await params;
  const decoded = decodeURIComponent(label);
  return {
    title: `Label: ${decoded}`,
    description: `Kumpulan artikel dengan label ${decoded} di Senyum Sehat Nusantara.`,
  };
}

export default async function LabelPage({ params }: LabelPageProps) {
  const { label } = await params;
  const decoded = decodeURIComponent(label);
  const posts = getPostsByLabel(label);

  return (
    <section className="pt-28 pb-20">
      <div className="fluid-container">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-coral-500">
            Arsip Label
          </p>
          <h1 className="h1-fluid mt-2 text-teal-900 dark:text-mint-50">
            {decoded}
          </h1>
          <p className="mt-2 text-ink-600">
            Menampilkan {posts.length} artikel dalam kategori {decoded}.
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="mt-10 rounded-card border border-[var(--line)] bg-[var(--white)] p-10 text-center">
            <p className="font-display text-lg font-bold text-teal-900 dark:text-mint-50">
              Belum ada artikel untuk label ini.
            </p>
            <div className="mt-5">
              <Button href="/" variant="secondary">
                Kembali ke Beranda
              </Button>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="group rounded-card border border-[var(--line)] bg-[var(--white)] overflow-hidden shadow-sm2 hover:-translate-y-1.5 hover:shadow-md2 transition-all flex flex-col"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="relative aspect-video w-full bg-mint-50"
                >
                  <Image
                    src={post.cover}
                    alt={post.coverAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-semibold text-ink-600">
                      {formatIndonesianDate(post.date)} • {post.readingTime}
                    </p>
                    <h2 className="mt-2 font-display text-lg font-bold text-teal-900 dark:text-mint-50 group-hover:text-coral-500 transition-colors">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p className="mt-2 text-sm text-ink-600 line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 hover:text-coral-500"
                  >
                    Baca artikel
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="mt-10">
          <Button href="/" variant="secondary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali ke Beranda
          </Button>
        </div>
      </div>
    </section>
  );
}
