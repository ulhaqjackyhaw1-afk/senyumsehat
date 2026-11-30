import { ExternalLink } from "lucide-react";
import { blogRollLinks } from "@/lib/links";

export function BlogRoll() {
  return (
    <ul className="space-y-2.5">
      {blogRollLinks.map((item) => (
        <li key={item.url}>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start justify-between gap-2 rounded-xl p-2 -mx-2 hover:bg-mint-50 dark:hover:bg-teal-900/40 transition-colors"
          >
            <div>
              <p className="text-sm font-bold text-teal-900 dark:text-mint-50 group-hover:text-coral-500 transition-colors">
                {item.title}
              </p>
              <p className="text-xs text-ink-600 line-clamp-1">{item.description}</p>
            </div>
            <ExternalLink
              className="mt-1 h-4 w-4 shrink-0 text-teal-700 group-hover:text-coral-500 transition-colors"
              aria-hidden="true"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
