import { AlertTriangle, Info, Lightbulb } from "lucide-react";
import type { ReactNode } from "react";

interface InfoBoxProps {
  type?: "tips" | "fakta" | "peringatan";
  title?: string;
  children: ReactNode;
}

const config = {
  tips: {
    bg: "bg-coral-100/70 dark:bg-coral-500/15",
    border: "border-coral-500/30",
    iconBg: "bg-coral-500 text-white",
    defaultTitle: "Tips Praktis",
    Icon: Lightbulb,
  },
  fakta: {
    bg: "bg-mint-200/70 dark:bg-teal-700/25",
    border: "border-teal-700/30",
    iconBg: "bg-teal-700 text-white",
    defaultTitle: "Fakta Kesehatan Gigi",
    Icon: Info,
  },
  peringatan: {
    bg: "bg-amber-100/80 dark:bg-amber-500/15",
    border: "border-amber-500/40",
    iconBg: "bg-amber-600 text-white",
    defaultTitle: "Perhatian",
    Icon: AlertTriangle,
  },
};

export function InfoBox({ type = "tips", title, children }: InfoBoxProps) {
  const { bg, border, iconBg, defaultTitle, Icon } = config[type];

  return (
    <aside
      className={`my-6 rounded-[20px] border p-5 md:p-6 ${bg} ${border}`}
      role="note"
    >
      <div className="flex items-start gap-4">
        <span
          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${iconBg}`}
          aria-hidden="true"
        >
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-base font-semibold text-teal-900 dark:text-mint-50">
            {title ?? defaultTitle}
          </p>
          <div className="mt-1.5 text-sm md:text-base text-ink-900 dark:text-mint-50/90 leading-relaxed">
            {children}
          </div>
        </div>
      </div>
    </aside>
  );
}
