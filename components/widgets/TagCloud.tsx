import Link from "next/link";

export function TagCloud({ tags }: { tags: { name: string; count: number }[] }) {
  if (tags.length === 0) {
    return <p className="text-xs text-ink-600">Belum ada tag artikel.</p>;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => {
        const isPopular = tag.count > 1;
        return (
          <Link
            key={tag.name}
            href={`/?q=${encodeURIComponent(tag.name)}#artikel-terbaru`}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-bold transition-all hover:bg-coral-500 hover:text-white hover:scale-105 ${
              isPopular
                ? "bg-teal-700 text-white text-sm"
                : "bg-mint-200/80 text-teal-900 text-xs dark:bg-teal-900/60 dark:text-mint-50"
            }`}
          >
            <span>#{tag.name}</span>
            <span className="opacity-70 text-[11px]">({tag.count})</span>
          </Link>
        );
      })}
    </div>
  );
}
