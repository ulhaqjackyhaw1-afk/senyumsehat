"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { ease, spring } from "@/lib/motion";
import { TranslateWidget } from "@/components/widgets/TranslateWidget";

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/tentang", label: "Tentang" },
  { href: "/hobi", label: "Hobi" },
  { href: "/kesehatan-gigi", label: "Kesehatan Gigi" },
  { href: "/kontak", label: "Kontak" },
];

interface NavbarProps {
  onOpenSearch: () => void;
}

export function Navbar({ onOpenSearch }: NavbarProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const reduceMotion = useReducedMotion();

  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("ssn-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = saved ? saved === "dark" : prefersDark;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("ssn-theme", next ? "dark" : "light");
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 40);
    if (latest > 180 && latest > prev && !mobileOpen) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const transparentMode = isHome && !scrolled;

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden && !reduceMotion ? "-100%" : "0%" }}
        transition={{ duration: 0.3, ease }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          transparentMode
            ? "h-[76px] bg-transparent text-white"
            : "h-[64px] bg-white/90 dark:bg-[#0e2d2b]/90 backdrop-blur-xl text-teal-900 dark:text-mint-50 shadow-sm2 border-b border-[var(--line)]"
        }`}
      >
        <div className="fluid-container flex h-full items-center justify-between gap-2 sm:gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-2.5 min-w-0 rounded-xl focus-visible:outline-coral-500"
            aria-label="Beranda Senyum Sehat Nusantara"
          >
            <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white shadow-sm2">
              <svg viewBox="0 0 64 64" className="h-6 w-6 sm:h-7 sm:w-7" fill="none" aria-hidden="true">
                <path
                  d="M32 15c-8.2 0-14 5-14 13 0 5.8 2.4 9.8 3.6 15.6 1.1 5.2 1.6 11.4 5.2 11.4 2.6 0 3.3-5.4 5.2-5.4s2.6 5.4 5.2 5.4c3.6 0 4.1-6.2 5.2-11.4C43.6 37.8 46 33.8 46 28c0-8-5.8-13-14-13Z"
                  fill="#FFFFFF"
                />
                <path
                  d="M25.5 28.5c1.8 2 4 3 6.5 3s4.7-1 6.5-3"
                  stroke="#F97362"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="font-display text-sm sm:text-base md:text-lg font-bold tracking-tight leading-tight truncate">
              Senyum Sehat{" "}
              <span className={transparentMode ? "text-coral-100" : "text-coral-500"}>
                Nusantara
              </span>
            </span>
          </Link>

          <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-1">
            {navLinks.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-3.5 py-2 text-sm font-bold transition-colors ${
                    active
                      ? transparentMode
                        ? "text-white"
                        : "text-teal-700 dark:text-teal-500"
                      : transparentMode
                        ? "text-white/85 hover:text-white"
                        : "text-ink-600 hover:text-teal-700 dark:hover:text-mint-200"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={spring}
                      className="absolute bottom-0 left-3 right-3 h-[3px] rounded-full bg-coral-500"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Cari artikel (Ctrl+K)"
              className={`inline-flex h-11 w-11 sm:w-auto items-center justify-center gap-2 rounded-full sm:px-3.5 text-sm font-semibold transition-colors ${
                transparentMode
                  ? "bg-white/15 text-white hover:bg-white/25"
                  : "bg-mint-200/70 text-teal-900 hover:bg-mint-200 dark:bg-teal-900/60 dark:text-mint-50"
              }`}
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Cari</span>
              <kbd className="hidden xl:inline-block rounded bg-black/10 px-1.5 py-0.5 text-[11px] font-bold">
                Ctrl+K
              </kbd>
            </button>

            <div className="hidden md:flex items-center gap-2">
              <TranslateWidget transparent={transparentMode} />

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={dark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
                className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors ${
                  transparentMode
                    ? "bg-white/15 text-white hover:bg-white/25"
                    : "bg-mint-200/70 text-teal-900 hover:bg-mint-200 dark:bg-teal-900/60 dark:text-mint-50"
                }`}
              >
                {dark ? (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Buka menu navigasi"
              aria-expanded={mobileOpen}
              className={`inline-flex h-11 items-center justify-center gap-1.5 rounded-full px-3 text-xs font-bold lg:hidden transition-colors ${
                transparentMode
                  ? "bg-white/20 text-white hover:bg-white/30"
                  : "bg-teal-700 text-white hover:bg-teal-900"
              }`}
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[90] bg-teal-900/60 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease }}
              aria-label="Menu seluler"
              className="fixed top-0 right-0 bottom-0 z-[100] w-[82vw] max-w-sm bg-[var(--white)] p-6 shadow-lg2 lg:hidden flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
                  <span className="font-display text-lg font-bold text-teal-900 dark:text-mint-50">
                    Menu Navigasi
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Tutup menu"
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-mint-200 text-teal-900"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-2">
                  {navLinks.map((item, idx) => {
                    const active =
                      item.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(item.href);
                    return (
                      <motion.div
                        key={item.href}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05 * idx, duration: 0.25 }}
                      >
                        <Link
                          href={item.href}
                          className={`flex min-h-[48px] items-center rounded-2xl px-4 font-display text-base font-semibold transition-colors ${
                            active
                              ? "bg-teal-700 text-white"
                              : "text-ink-900 hover:bg-mint-200/60 dark:hover:bg-teal-900/50"
                          }`}
                        >
                          {item.label}
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--line)] p-3">
                  <span className="text-xs font-bold text-ink-600">
                    Bahasa &amp; Tampilan
                  </span>
                  <div className="flex items-center gap-2">
                    <TranslateWidget />
                    <button
                      type="button"
                      onClick={toggleTheme}
                      aria-label={dark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-mint-200/70 text-teal-900 dark:bg-teal-900/60 dark:text-mint-50"
                    >
                      {dark ? (
                        <Sun className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Moon className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
                <div className="rounded-2xl bg-mint-200/50 dark:bg-teal-900/40 p-4 text-xs text-ink-600">
                  Catatan seorang tenaga kesehatan gigi untuk Indonesia yang lebih sehat.
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
