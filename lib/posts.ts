import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const postsDir = path.join(process.cwd(), "content", "posts");

export interface PostMeta {
  title: string;
  slug: string;
  date: string;
  label: string[];
  tags: string[];
  cover: string;
  coverAlt: string;
  excerpt: string;
  author: string;
  readingTime: string;
  featured?: boolean;
}

export interface PostItem extends PostMeta {
  content: string;
}

function estimateReadingTime(text: string): string {
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.max(2, Math.ceil(words / 200));
  return `${minutes} menit baca`;
}

export function getAllPosts(): PostItem[] {
  if (!fs.existsSync(postsDir)) return [];

  const files = fs
    .readdirSync(postsDir)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));

  const posts = files.map((fileName) => {
    const fullPath = path.join(postsDir, fileName);
    const raw = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(raw);

    const slug = (data.slug as string) || fileName.replace(/\.mdx?$/, "");

    return {
      title: (data.title as string) || "Tanpa Judul",
      slug,
      date: (data.date as string) || "2026-11-30",
      label: Array.isArray(data.label)
        ? (data.label as string[])
        : data.label
          ? [String(data.label)]
          : ["Umum"],
      tags: Array.isArray(data.tags) ? (data.tags as string[]) : [],
      cover: (data.cover as string) || "/images/posting/placeholder-artikel.svg",
      coverAlt: (data.coverAlt as string) || "Gambar sampul artikel",
      excerpt: (data.excerpt as string) || "",
      author: (data.author as string) || "[Nama Penulis]",
      readingTime: estimateReadingTime(content),
      featured: Boolean(data.featured),
      content,
    };
  });

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getPostBySlug(slug: string): PostItem | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function getPostsByLabel(label: string): PostItem[] {
  const normalized = decodeURIComponent(label).toLowerCase();
  return getAllPosts().filter((p) =>
    p.label.some((l) => l.toLowerCase() === normalized)
  );
}

export function getAllLabels(): { name: string; count: number }[] {
  const map = new Map<string, number>();
  for (const post of getAllPosts()) {
    for (const l of post.label) {
      map.set(l, (map.get(l) ?? 0) + 1);
    }
  }
  return Array.from(map.entries()).map(([name, count]) => ({ name, count }));
}

export function getAllTags(): { name: string; count: number }[] {
  const map = new Map<string, number>();
  for (const post of getAllPosts()) {
    for (const t of post.tags) {
      map.set(t, (map.get(t) ?? 0) + 1);
    }
  }
  return Array.from(map.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

export function formatIndonesianDate(dateStr: string): string {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}
