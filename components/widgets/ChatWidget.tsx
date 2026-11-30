"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MessageCircle, Send, X } from "lucide-react";
import { spring } from "@/lib/motion";

export function ChatWidget() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [sent, setSent] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    setSent(true);
    setQuestion("");
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={spring}
            role="dialog"
            aria-label="Tanya seputar kesehatan gigi"
            className="mb-3 w-[320px] sm:w-[350px] rounded-card border border-[var(--line)] bg-[var(--white)] shadow-lg2 overflow-hidden"
          >
            <div className="flex items-center justify-between bg-teal-700 px-4 py-3.5 text-white">
              <div>
                <p className="font-display text-sm font-bold">
                  Tanya Senyum Sehat
                </p>
                <p className="text-xs text-mint-200">
                  Pertanyaan singkat atau saran artikel
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup kotak chat"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 text-sm space-y-3">
              <div className="rounded-2xl bg-mint-50 dark:bg-teal-900/40 p-3 text-xs text-ink-600 leading-relaxed">
                Halo! Ada pertanyaan seputar perawatan gigi atau topik artikel
                yang ingin dibahas? Anda juga bisa membaca{" "}
                <Link
                  href="/kesehatan-gigi"
                  onClick={() => setOpen(false)}
                  className="font-bold text-teal-700 underline"
                >
                  Panduan Kesehatan Gigi
                </Link>
                .
              </div>

              {sent ? (
                <div className="rounded-2xl bg-mint-200/60 p-3 text-xs font-semibold text-teal-900">
                  Terima kasih! Pertanyaan Anda sudah dicatat sebagai pratinjau
                  lokal. Untuk pesan langsung, silakan gunakan halaman{" "}
                  <Link
                    href="/kontak"
                    onClick={() => setOpen(false)}
                    className="underline font-bold"
                  >
                    Kontak
                  </Link>
                  .
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-2.5">
                  <label htmlFor="chat-quick-msg" className="sr-only">
                    Tulis pertanyaan Anda
                  </label>
                  <textarea
                    id="chat-quick-msg"
                    rows={3}
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Tulis pertanyaan Anda di sini..."
                    className="w-full rounded-2xl border border-[var(--line)] bg-transparent p-3 text-sm focus:outline-none focus:border-teal-700"
                  />
                  <button
                    type="submit"
                    className="inline-flex w-full min-h-[44px] items-center justify-center gap-2 rounded-full bg-coral-500 px-4 py-2 text-sm font-bold text-white hover:opacity-95 transition-opacity"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Kirim Pertanyaan
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        initial={reduceMotion ? { opacity: 1 } : { scale: 0, opacity: 0 }}
        animate={reduceMotion ? { opacity: 1 } : { scale: 1, opacity: 1 }}
        transition={spring}
        aria-label={open ? "Tutup obrolan" : "Buka tanya kesehatan gigi"}
        aria-expanded={open}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-coral-500 text-white shadow-lg2 hover:bg-teal-700 transition-colors chat-pulse"
      >
        {open ? (
          <X className="h-6 w-6" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        )}
      </motion.button>
    </div>
  );
}
