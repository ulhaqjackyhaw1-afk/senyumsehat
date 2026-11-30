"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline-white";
  children: ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
}

export function Button({
  href,
  onClick,
  variant = "primary",
  children,
  className = "",
  type = "button",
  disabled = false,
  ariaLabel,
}: ButtonProps) {
  const reduceMotion = useReducedMotion();

  const base =
    "inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-full font-bold text-sm md:text-base transition-all duration-200 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-coral-500";

  const variants = {
    primary:
      "bg-coral-500 text-white shadow-sm2 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(249,115,98,0.35)] btn-shine",
    secondary:
      "border-2 border-teal-700 text-teal-700 dark:text-teal-500 dark:border-teal-500 hover:bg-teal-700 hover:text-white",
    "outline-white":
      "border-2 border-white/85 text-white hover:bg-white hover:text-teal-900",
  };

  const classes = `${base} ${variants[variant]} ${disabled ? "opacity-50 pointer-events-none" : ""} ${className}`;

  if (href) {
    return (
      <motion.div
        className="inline-block"
        whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      >
        <Link href={href} className={classes} aria-label={ariaLabel}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      className={classes}
    >
      {children}
    </motion.button>
  );
}
