export const ease = [0.22, 1, 0.36, 1] as const;

export const spring = {
  type: "spring",
  stiffness: 260,
  damping: 24,
} as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease },
  },
};

export const stagger = (delay = 0.08) => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: delay,
      delayChildren: 0.1,
    },
  },
});
