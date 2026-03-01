"use client";

import { motion } from "framer-motion";

export function CTAButton({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.a
      href="/start"
      className={
        "inline-flex items-center justify-center rounded-full bg-[var(--color-ink)] px-8 py-4 text-base font-semibold text-[var(--color-paper)] no-underline transition-all duration-200 hover:bg-[#1a1f26] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-offset-2 btn-cta " +
        className
      }
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.a>
  );
}
