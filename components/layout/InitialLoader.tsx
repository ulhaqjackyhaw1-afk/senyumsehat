"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ease } from "@/lib/motion";

export function InitialLoader() {
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    try {
      const seen = sessionStorage.getItem("ssn-loader-seen");
      if (!seen) {
        setVisible(true);
        sessionStorage.setItem("ssn-loader-seen", "1");
        const timer = setTimeout(() => setVisible(false), 1500);
        return () => clearTimeout(timer);
      }
    } catch {
      // Ignore storage errors
    }
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.6, ease }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-teal-900 text-white"
        >
          <svg
            viewBox="0 0 200 200"
            className="h-24 w-24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <motion.path
              d="M100 32c-24 0-42 14-42 38 0 17 7 29 10.5 46 3.2 15.5 4.8 36 15 36 7.8 0 9.8-16.5 16.5-16.5s8.7 16.5 16.5 16.5c10.2 0 11.8-20.5 15-36C135 99 142 87 142 70c0-24-18-38-42-38Z"
              stroke="#CCFBF1"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="420"
              initial={{ strokeDashoffset: 420 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 0.9, ease }}
            />
            <motion.path
              d="M80 74c5.5 6 12.5 9 20 9s14.5-3 20-9"
              stroke="#F97362"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="60"
              initial={{ strokeDashoffset: 60 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 0.5, delay: 0.45, ease }}
            />
          </svg>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="mt-4 font-display text-lg font-bold tracking-wide text-mint-200"
          >
            Senyum Sehat Nusantara
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
