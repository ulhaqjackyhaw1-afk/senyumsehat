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

export function formatIndonesianDate(dateStr: string): string {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}
