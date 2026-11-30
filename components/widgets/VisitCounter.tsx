"use client";

import { useEffect, useState } from "react";
import { Users } from "lucide-react";

export function VisitCounter() {
  const [counts, setCounts] = useState<{ total: number; today: number } | null>(
    null
  );
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/visit", { method: "POST" })
      .then((res) => {
        if (!res.ok) throw new Error("Failed");
        return res.json();
      })
      .then((data) => {
        if (active) {
          setCounts({ total: data.total ?? 1, today: data.today ?? 1 });
        }
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => {
      active = false;
    };
  }, []);

  if (error) {
    return (
      <p className="text-xs text-ink-600">
        Statistik kunjungan sementara tidak tersedia.
      </p>
    );
  }

  if (!counts) {
    return (
      <div className="grid grid-cols-2 gap-3">
        <div className="h-16 rounded-2xl skeleton-shimmer" />
        <div className="h-16 rounded-2xl skeleton-shimmer" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="rounded-2xl bg-mint-50 dark:bg-teal-900/40 p-3 text-center border border-[var(--line)]">
        <p className="font-display text-2xl font-bold text-teal-700 dark:text-teal-500 tabular-nums">
          {counts.total.toLocaleString("id-ID")}
        </p>
        <p className="text-xs font-semibold text-ink-600 flex items-center justify-center gap-1 mt-0.5">
          <Users className="h-3.5 w-3.5" aria-hidden="true" />
          Total Kunjungan
        </p>
      </div>
      <div className="rounded-2xl bg-coral-100/50 dark:bg-coral-500/15 p-3 text-center border border-coral-500/20">
        <p className="font-display text-2xl font-bold text-coral-500 tabular-nums">
          {counts.today.toLocaleString("id-ID")}
        </p>
        <p className="text-xs font-semibold text-ink-600 mt-0.5">Hari Ini</p>
      </div>
    </div>
  );
}
