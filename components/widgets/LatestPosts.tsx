import Link from "next/link";
import Image from "next/image";
import type { PostMeta } from "@/lib/post-utils";
import { formatIndonesianDate } from "@/lib/post-utils";

export function LatestPosts({ posts }: { posts: PostMeta[] }) {
  return (
    <ul className="space-y-3">
      {posts.slice(0, 5).map((post) => (
        <li key={post.slug}>
          <Link
            href={`/blog/${post.slug}`}
            className="group flex items-center gap-3 rounded-xl p-1.5 -mx-1.5 hover:bg-mint-50 dark:hover:bg-teal-900/40 transition-all hover:translate-x-1"
          >
            <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-xl bg-mint-200">
              <Image
                src={post.cover}
                alt={post.coverAlt}
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-teal-900 dark:text-mint-50 line-clamp-2 group-hover:text-coral-500 transition-colors">
                {post.title}
              </p>
              <p className="mt-0.5 text-xs text-ink-600">
                {formatIndonesianDate(post.date)}
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
