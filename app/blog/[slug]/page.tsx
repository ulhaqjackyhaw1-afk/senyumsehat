import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import {
  formatIndonesianDate,
  getAllPosts,
  getPostBySlug,
} from "@/lib/posts";
import { ReadingProgress } from "@/components/layout/ReadingProgress";
import { InfoBox } from "@/components/ui/InfoBox";
import { Button } from "@/components/ui/Button";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Artikel Tidak Ditemukan" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const related = getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  return (
    <>
      <ReadingProgress />

      <article className="pt-24 pb-16">
        <div className="fluid-container">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs md:text-sm font-semibold text-ink-600"
          >
            <Link href="/" className="hover:text-teal-700">
              Beranda
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href={`/label/${encodeURIComponent(post.label[0])}`}
              className="hover:text-teal-700"
            >
              {post.label[0]}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-teal-900 dark:text-mint-50 truncate max-w-[260px] sm:max-w-md">
              {post.title}
            </span>
          </nav>

          <header className="mt-6 max-w-4xl">
            <div className="flex flex-wrap gap-2">
              {post.label.map((lbl) => (
                <Link
                  key={lbl}
                  href={`/label/${encodeURIComponent(lbl)}`}
                  className="rounded-full bg-mint-200 px-3.5 py-1 text-xs font-bold text-teal-900 hover:bg-coral-500 hover:text-white transition-colors"
                >
                  {lbl}
                </Link>
              ))}
            </div>

            <h1 className="h1-fluid mt-4 text-teal-900 dark:text-mint-50">
              {post.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-ink-600">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-4 w-4 text-teal-700" aria-hidden="true" />
                {post.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-teal-700" aria-hidden="true" />
                {formatIndonesianDate(post.date)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-teal-700" aria-hidden="true" />
                {post.readingTime}
              </span>
            </div>
          </header>

          {/* Featured image */}
          <div className="mt-8 relative aspect-video w-full max-w-5xl overflow-hidden rounded-card border border-[var(--line)] bg-mint-50 shadow-md2">
            <Image
              src={post.cover}
              alt={post.coverAlt}
              fill
              priority
              sizes="(min-width: 1280px) 1024px, 100vw"
              className="object-cover"
            />
          </div>

          {/* Article body */}
          <div className="mt-10 max-w-3xl prose prose-lg prose-teal dark:prose-invert prose-headings:font-display prose-headings:text-teal-900 dark:prose-headings:text-mint-50 prose-a:text-teal-700 dark:prose-a:text-teal-500 prose-blockquote:border-coral-500">
            <MDXRemote
              source={post.content}
              components={{ InfoBox }}
              options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
            />
          </div>

          {/* Tags */}
          {post.tags.length > 0 && (
            <div className="mt-10 max-w-3xl flex flex-wrap items-center gap-2 border-t border-[var(--line)] pt-6">
              <span className="text-sm font-bold text-ink-600 mr-2">Tag:</span>
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/?q=${encodeURIComponent(tag)}#artikel-terbaru`}
                  className="rounded-full bg-mint-200/70 px-3 py-1 text-xs font-bold text-teal-900 hover:bg-coral-500 hover:text-white transition-colors"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          )}

          <div className="mt-8">
            <Button href="/" variant="secondary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Kembali ke Beranda
            </Button>
          </div>

          {/* Related posts */}
          <section className="mt-16 border-t border-[var(--line)] pt-12">
            <h2 className="h2-fluid text-teal-900 dark:text-mint-50">
              Baca Juga
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="group rounded-card border border-[var(--line)] bg-[var(--white)] overflow-hidden shadow-sm2 hover:-translate-y-1 hover:shadow-md2 transition-all"
                >
                  <div className="relative aspect-video w-full bg-mint-50">
                    <Image
                      src={item.cover}
                      alt={item.coverAlt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-bold text-coral-500">
                      {item.label[0]}
                    </p>
                    <h3 className="mt-1.5 font-display text-base font-bold text-teal-900 dark:text-mint-50 group-hover:text-coral-500 transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
