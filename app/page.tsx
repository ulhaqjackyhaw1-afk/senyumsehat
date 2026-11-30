import { Suspense } from "react";
import { getAllPosts, getAllTags } from "@/lib/posts";
import { HomeClient } from "@/components/home/HomeClient";

export default function HomePage() {
  const posts = getAllPosts().map(({ content: _content, ...meta }) => meta);
  const tags = getAllTags();

  return (
    <Suspense
      fallback={
        <div className="fluid-container pt-32 pb-20">
          <div className="h-64 rounded-card skeleton-shimmer" />
        </div>
      }
    >
      <HomeClient posts={posts} tags={tags} />
    </Suspense>
  );
}
