"use client";

import { motion } from "framer-motion";

const questions = [
  "Should I build savings first?",
  "Should I attack debt?",
  "How much should I move?",
  "Am I doing this right?",
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1 },
};

export function ProblemLoopVisual() {
  return (
    <motion.div
      className="relative max-w-2xl mx-auto"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={container}
    >
      {/* Animated loop path (SVG) — draws on load, then marching ants */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none text-[#6366F1]/50"
        viewBox="0 0 400 320"
        fill="none"
        aria-hidden
      >
        <motion.path
          d="M 80 80 L 320 80 L 320 240 L 80 240 Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="10 8"
          strokeLinecap="round"
          fill="none"
          initial={{ pathLength: 0, opacity: 0.7 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: "easeOut" }}
        />
        <motion.path
          d="M 80 80 L 320 80 L 320 240 L 80 240 Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="10 8"
          strokeLinecap="round"
          fill="none"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.5 }}
          viewport={{ once: true }}
          transition={{
            delay: 1.6,
            duration: 0.3,
            strokeDashoffset: { delay: 1.9, duration: 1.4, repeat: Infinity, ease: "linear" },
          }}
          animate={{ strokeDashoffset: [0, -18] }}
        />
      </svg>

      {/* Four question bubbles */}
      <div className="relative grid grid-cols-2 gap-6 md:gap-8 px-4 py-6">
        <motion.div
          variants={item}
          className="flex flex-col items-center justify-center"
        >
          <div className="w-full max-w-[200px] rounded-2xl bg-amber-50 border-2 border-amber-200/60 px-5 py-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-700/80 mb-1">Save?</p>
            <p className="text-[#1F2937] font-semibold text-sm leading-snug">&ldquo;{questions[0]}&rdquo;</p>
          </div>
        </motion.div>
        <motion.div
          variants={item}
          className="flex flex-col items-center justify-center"
        >
          <div className="w-full max-w-[200px] rounded-2xl bg-indigo-50 border-2 border-indigo-200/60 px-5 py-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700/80 mb-1">Debt?</p>
            <p className="text-[#1F2937] font-semibold text-sm leading-snug">&ldquo;{questions[1]}&rdquo;</p>
          </div>
        </motion.div>
        <motion.div
          variants={item}
          className="flex flex-col items-center justify-center"
        >
          <div className="w-full max-w-[200px] rounded-2xl bg-rose-50 border-2 border-rose-200/60 px-5 py-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-rose-700/80 mb-1">How much?</p>
            <p className="text-[#1F2937] font-semibold text-sm leading-snug">&ldquo;{questions[2]}&rdquo;</p>
          </div>
        </motion.div>
        <motion.div
          variants={item}
          className="flex flex-col items-center justify-center"
        >
          <div className="w-full max-w-[200px] rounded-2xl bg-slate-100 border-2 border-slate-200 px-5 py-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">Right?</p>
            <p className="text-[#1F2937] font-semibold text-sm leading-snug">&ldquo;{questions[3]}&rdquo;</p>
          </div>
        </motion.div>
      </div>

      {/* "Stuck in a loop" label below the grid */}
      <motion.p
        className="text-center text-xs font-semibold uppercase tracking-wider text-[#6B7280] mt-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.9 }}
      >
        <motion.span
          className="inline-block mr-1.5"
          animate={{ rotate: [0, 8, -8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 0.5 }}
        >
          ↻
        </motion.span>
        Stuck in a loop
      </motion.p>
    </motion.div>
  );
}
