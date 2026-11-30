"use client";

import { motion, useReducedMotion } from "motion/react";
import { ease } from "@/lib/motion";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.6, delay, ease }}
    >
      {children}
    </motion.div>
  );
}
