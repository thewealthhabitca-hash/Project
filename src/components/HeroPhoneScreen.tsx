"use client";

import { motion } from "framer-motion";

/** Hero phone preview: Latest action + pie chart(s) on theme — with live animations. */
const PIE_COLORS = {
  emergency: "#6366f1",
  debt: "#ea580c",
  buffer: "#0d9488",
};

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

export function HeroPhoneScreen() {
  const segments = [
    { label: "Emergency", value: 40, color: PIE_COLORS.emergency },
    { label: "Debt", value: 35, color: PIE_COLORS.debt },
    { label: "Buffer", value: 25, color: PIE_COLORS.buffer },
  ];
  const total = segments.reduce((s, d) => s + d.value, 0);
  const r = 14;
  const circumference = 2 * Math.PI * r;

  return (
    <div className="flex flex-col min-h-full bg-[#eef2ff]">
      {/* Status bar */}
      <div className="flex items-center justify-between px-4 pt-4 pb-1.5 text-[10px] font-medium text-[#475569] shrink-0">
        <span>9:41</span>
        <div className="flex items-center gap-0.5">●●●● 🔋</div>
      </div>

      <motion.div
        className="flex-1 overflow-auto px-3 pb-4 space-y-3 min-h-0"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {/* Latest action — hero focus + subtle pulse */}
        <motion.div
          variants={item}
          className="rounded-2xl bg-white p-4 shadow-lg border-2 border-[#c7d2fe]"
        >
          <motion.p
            className="text-[11px] font-semibold uppercase tracking-wider text-[#6366f1] mb-2"
            animate={{ opacity: [1, 0.85, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          >
            Your next move
          </motion.p>
          <div className="rounded-xl bg-[#eef2ff] border border-[#a5b4fc] p-3">
            <p className="text-[14px] font-bold text-[#1e1b4b]">Move $140 → Emergency Fund</p>
            <p className="text-[11px] text-[#6366f1] mt-1">or Pay $95 → Visa</p>
          </div>
          <p className="text-[11px] text-[#64748b] mt-2">AI suggested · 2 min</p>
        </motion.div>

        {/* Pie chart — draw-in animation */}
        <motion.div
          variants={item}
          className="rounded-2xl bg-white p-4 shadow-lg border border-[#e0e7ff]"
        >
          <p className="text-[13px] font-semibold text-[#0f172a] mb-3">This month</p>
          <div className="flex items-center gap-4">
            <div className="relative w-24 h-24 shrink-0">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90" aria-hidden>
                {segments.map(({ value, color }, i) => {
                  const ratio = value / total;
                  const dash = ratio * circumference;
                  const gap = circumference - dash;
                  const segOffset = segments
                    .slice(0, i)
                    .reduce((s, d) => s + (d.value / total) * circumference, 0);
                  return (
                    <motion.circle
                      key={i}
                      cx="18"
                      cy="18"
                      r={r}
                      fill="none"
                      stroke={color}
                      strokeWidth="5"
                      strokeDasharray={`${dash} ${gap}`}
                      strokeLinecap="round"
                      initial={{ strokeDashoffset: -(segOffset + dash) }}
                      animate={{ strokeDashoffset: -segOffset }}
                      transition={{
                        duration: 0.9,
                        delay: 0.5 + i * 0.12,
                        ease: "easeOut",
                      }}
                    />
                  );
                })}
              </svg>
            </div>
            <div className="flex-1 min-w-0 space-y-1.5">
              {segments.map(({ label, value, color }, i) => (
                <motion.div
                  key={label}
                  className="flex items-center justify-between gap-2"
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 + i * 0.08, duration: 0.35 }}
                >
                  <span className="flex items-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: color }}
                    />
                    <span className="text-[12px] text-[#334155]">{label}</span>
                  </span>
                  <span className="text-[12px] font-semibold text-[#0f172a]">{value}%</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Mini streak — progress bar fill animation */}
        <motion.div
          variants={item}
          className="rounded-2xl bg-gradient-to-br from-[#fef3c7] to-[#fde68a] p-3 border border-amber-200/60 flex items-center gap-3"
        >
          <span className="text-xl">🔥</span>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-semibold text-[#92400e]">4 week streak</p>
            <div className="mt-1.5 h-1.5 w-full rounded-full bg-amber-200/60 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-amber-500"
                initial={{ width: "0%" }}
                animate={{ width: "75%" }}
                transition={{ duration: 1.2, delay: 0.7, ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom nav */}
      <div className="flex items-center justify-around py-2.5 px-2 bg-white border-t border-[#e2e8f0] shrink-0">
        <button type="button" className="flex flex-col items-center gap-0.5 text-[#6366f1]">
          <span className="text-lg">●</span>
          <span className="text-[9px] font-medium">Home</span>
        </button>
        <button type="button" className="flex flex-col items-center gap-0.5 text-[#94a3b8]">
          <span className="text-lg">○</span>
          <span className="text-[9px] font-medium">Stats</span>
        </button>
        <button type="button" className="flex flex-col items-center gap-0.5 text-[#94a3b8]">
          <span className="text-lg">○</span>
          <span className="text-[9px] font-medium">Reflect</span>
        </button>
      </div>
    </div>
  );
}
