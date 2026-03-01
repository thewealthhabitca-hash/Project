"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function ProblemSectionVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 0.4], [0, 35]);
  const y2 = useTransform(scrollYProgress, [0.2, 0.6], [0, -20]);
  const y3 = useTransform(scrollYProgress, [0.4, 0.8], [15, 0]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {/* Gradient orbs — depth, parallax */}
      <motion.div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[min(100%,26rem)] aspect-square rounded-full opacity-[0.15]"
        style={{
          background: "radial-gradient(circle, #0d9488 0%, #6366f1 45%, transparent 70%)",
          y: y1,
        }}
      />
      <motion.div
        className="absolute top-1/3 -right-24 w-80 aspect-square rounded-full opacity-[0.09]"
        style={{
          background: "radial-gradient(circle, #6366f1 0%, transparent 65%)",
          y: y2,
        }}
      />
      <motion.div
        className="absolute bottom-1/5 -left-20 w-72 aspect-square rounded-full opacity-[0.09]"
        style={{
          background: "radial-gradient(circle, #ea580c 0%, transparent 65%)",
          y: y3,
        }}
      />
      {/* System motif: 3 dots (action, rule, check-in) — corner, subtle */}
      <motion.div
        className="absolute right-6 sm:right-12 bottom-12 sm:bottom-16 flex items-center gap-2 opacity-60"
        initial={{ opacity: 0, x: 8 }}
        whileInView={{ opacity: 0.6, x: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.span
          className="w-2.5 h-2.5 rounded-full bg-[#0d9488]"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7, type: "spring", stiffness: 200, damping: 15 }}
        />
        <span className="w-4 h-px bg-[#6366f1]/50" />
        <motion.span
          className="w-2.5 h-2.5 rounded-full bg-[#6366f1]"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.85, type: "spring", stiffness: 200, damping: 15 }}
        />
        <span className="w-4 h-px bg-[#ea580c]/50" />
        <motion.span
          className="w-2.5 h-2.5 rounded-full bg-[#ea580c]"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1, type: "spring", stiffness: 200, damping: 15 }}
        />
      </motion.div>
    </div>
  );
}
