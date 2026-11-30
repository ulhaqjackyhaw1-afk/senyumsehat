"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Fuse from "fuse.js";
import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import type { PostMeta } from "@/lib/post-utils";
import { ease } from "@/lib/motion";

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
  posts: PostMeta[];
}

export function SearchDialog({ open, onClose, posts }: SearchDialogProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const fuse = useMemo(
    () =>
      new Fuse(posts, {
        keys: ["title", "excerpt", "label", "tags"],
        threshold: 0.35,
      }),
    [posts]
  );

  const results = useMemo(() => {
    if (!query.trim()) return posts.slice(0, 4);
    return fuse.search(query).map((r) => r.item);
  }, [fuse, posts, query]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery("");
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[110] flex items-start justify-center pt-[10vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Pencarian artikel blog"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-teal-900/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease }}
            className="relative z-10 w-full max-w-2xl rounded-card bg-[var(--white)] border border-[var(--line)] shadow-lg2 overflow-hidden"
          >
            <div className="flex items-center gap-3 border-b border-[var(--line)] px-5 py-4">
              <Search className="h-5 w-5 text-teal-700 shrink-0" aria-hidden="true" />
              <label htmlFor="blog-search-input" className="sr-only">
                Cari artikel kesehatan gigi
              </label>
              <input
                ref={inputRef}
                id="blog-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari artikel, misalnya: stunting, sikat gigi, sterilisasi..."
                className="w-full bg-transparent text-base text-ink-900 placeholder:text-ink-600/70 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup pencarian"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-mint-200/70 text-teal-900 hover:bg-coral-500 hover:text-white transition-colors"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-4">
              {results.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="font-display font-semibold text-teal-900 dark:text-mint-50">
                    Tidak ada artikel yang cocok dengan &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-sm text-ink-600">
                    Coba kata kunci lain seperti ibu hamil, UKGS, atau rekam medis.
                  </p>
                </div>
              ) : (
                <ul className="space-y-2">
                  {results.map((post) => (
                    <li key={post.slug}>
                      <Link
                        href={`/blog/${post.slug}`}
                        onClick={onClose}
                        className="block rounded-2xl p-3.5 hover:bg-mint-50 dark:hover:bg-teal-900/40 transition-colors"
                      >
                        <div className="flex items-center gap-2 text-xs font-bold text-coral-500">
                          <span>{post.label[0]}</span>
                          <span>•</span>
                          <span className="text-ink-600">{post.readingTime}</span>
                        </div>
                        <p className="mt-1 font-display text-base font-semibold text-teal-900 dark:text-mint-50">
                          {post.title}
                        </p>
                        <p className="mt-0.5 text-xs text-ink-600 line-clamp-1">
                          {post.excerpt}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
