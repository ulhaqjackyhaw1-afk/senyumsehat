"use client";

import { useEffect, useState } from "react";

export function ClockWidget() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!now) {
    return (
      <div className="h-[88px] rounded-2xl skeleton-shimmer" aria-hidden="true" />
    );
  }

  const timeStr = new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(now);

  const dateStr = new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(now);

  return (
    <div className="text-center py-2">
      <p
        className="font-display text-3xl md:text-4xl font-bold tracking-tight text-teal-700 dark:text-teal-500 tabular-nums"
        aria-live="off"
      >
        {timeStr} <span className="text-sm font-semibold text-coral-500">WIB</span>
      </p>
      <p className="mt-1 text-sm text-ink-600">{dateStr}</p>
    </div>
  );
}
