"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { PostMeta } from "@/lib/post-utils";
import { siteMeta } from "@/lib/links";
import { ease } from "@/lib/motion";
import { ClockWidget } from "./ClockWidget";
import { CalendarWidget } from "./CalendarWidget";
import { TagCloud } from "./TagCloud";
import { LatestPosts } from "./LatestPosts";
import { BlogRoll } from "./BlogRoll";
import { VisitCounter } from "./VisitCounter";
import { MapEmbed } from "./MapEmbed";

interface SidebarProps {
  posts: PostMeta[];
  tags: { name: string; count: number }[];
}

function WidgetCard({
  title,
  children,
  delay = 0,
}: {
  title: string;
  children: React.ReactNode;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={reduceMotion ? undefined : { opacity: 0, x: 20 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay, ease }}
      className="rounded-card border border-[var(--line)] bg-[var(--white)] p-5 shadow-sm2"
    >
      <div className="mb-4">
        <h3 className="font-display text-base font-bold text-teal-900 dark:text-mint-50">
          {title}
        </h3>
        <motion.div
          initial={reduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
          className="mt-1.5 h-1 w-12 origin-left rounded-full bg-teal-500"
        />
      </div>
      {children}
    </motion.section>
  );
}

export function Sidebar({ posts, tags }: SidebarProps) {
  return (
    <aside aria-label="Sidebar widget blog" className="space-y-6">
      <WidgetCard title="Profil Penulis" delay={0}>
        <div className="flex items-center gap-4">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-mint-200 bg-mint-50">
            <Image
              src="/images/profile/foto_profil_ismiya.jpeg"
              alt={`Foto profil ${siteMeta.author}`}
              fill
              sizes="64px"
              className="object-cover object-top"
            />
          </div>
          <div className="min-w-0">
            <p className="font-display text-base font-bold text-teal-900 dark:text-mint-50 truncate">
              {siteMeta.author}
            </p>
            <p className="text-xs font-semibold text-teal-700 dark:text-teal-500">
              {siteMeta.role}
            </p>
            <p className="text-xs text-ink-600 truncate">{siteMeta.institution}</p>
          </div>
        </div>
        <p className="mt-3 text-xs text-ink-600 leading-relaxed">
          Berbagi catatan pelayanan poli gigi, edukasi masyarakat, dan isu
          kesehatan gigi terkini.
        </p>
        <Link
          href="/tentang"
          className="mt-3 inline-block text-xs font-bold text-coral-500 hover:underline"
        >
          Baca profil lengkap →
        </Link>
      </WidgetCard>

      <WidgetCard title="Waktu Sekarang (WIB)" delay={0.05}>
        <ClockWidget />
      </WidgetCard>

      <WidgetCard title="Kalender" delay={0.1}>
        <CalendarWidget />
      </WidgetCard>

      <WidgetCard title="Artikel Terbaru" delay={0.15}>
        <LatestPosts posts={posts} />
      </WidgetCard>

      <WidgetCard title="Cloud Tag" delay={0.2}>
        <TagCloud tags={tags} />
      </WidgetCard>

      <WidgetCard title="Statistik Kunjungan" delay={0.25}>
        <VisitCounter />
      </WidgetCard>

      <WidgetCard title="Blogroll &amp; Tautan Resmi" delay={0.3}>
        <BlogRoll />
      </WidgetCard>

      <WidgetCard title="Lokasi Praktik" delay={0.35}>
        <MapEmbed />
      </WidgetCard>
    </aside>
  );
}
