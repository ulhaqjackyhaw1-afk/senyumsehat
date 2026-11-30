"use client";

import { useEffect, useState } from "react";

const DAYS = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

export function CalendarWidget() {
  const [today, setToday] = useState<Date | null>(null);

  useEffect(() => {
    setToday(new Date());
  }, []);

  if (!today) {
    return (
      <div className="h-[220px] rounded-2xl skeleton-shimmer" aria-hidden="true" />
    );
  }

  const year = today.getFullYear();
  const month = today.getMonth();
  const currentDay = today.getDate();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthLabel = new Intl.DateTimeFormat("id-ID", {
    month: "long",
    year: "numeric",
  }).format(today);

  const cells: (number | null)[] = [
    ...Array.from({ length: firstDay }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div>
      <div className="rounded-xl bg-teal-700 px-3 py-2 text-center font-display text-sm font-semibold text-white capitalize">
        {monthLabel}
      </div>
      <div className="mt-3 grid grid-cols-7 gap-1 text-center text-xs font-bold text-ink-600">
        {DAYS.map((d) => (
          <div key={d} className="py-1">
            {d}
          </div>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1 text-center text-xs">
        {cells.map((day, i) => {
          const isToday = day === currentDay;
          return (
            <div
              key={i}
              className={`flex h-8 w-8 mx-auto items-center justify-center rounded-full font-semibold ${
                day === null
                  ? ""
                  : isToday
                    ? "bg-coral-500 text-white font-bold shadow-sm2"
                    : "text-ink-900 hover:bg-mint-200/60 dark:hover:bg-teal-900/50"
              }`}
              aria-current={isToday ? "date" : undefined}
            >
              {day ?? ""}
            </div>
          );
        })}
      </div>
    </div>
  );
}
