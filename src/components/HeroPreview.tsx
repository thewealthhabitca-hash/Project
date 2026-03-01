"use client";

import { motion } from "framer-motion";

const bufferColor = "#0d9488";
const debtColor = "#6366f1";
const streakColor = "#ea580c";

/* Progress line: single metric 0 → 100 over 12 weeks */
const progressLine = [0, 8, 18, 28, 38, 48, 58, 70, 80, 88, 95, 100];
const weeks = ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10", "W11", "W12"];

/* Donut segments: 45 days buffer, 12 weeks streak, 43 for debt-free — as % for visual */
const donutSegments = [
  { color: bufferColor, value: 45, label: "Buffer" },
  { color: streakColor, value: 12, label: "Streak" },
  { color: debtColor, value: 43, label: "Debt-free" },
];
const totalDonut = donutSegments.reduce((s, d) => s + d.value, 0);
const circumference = 2 * Math.PI * 14;

export function HeroPreview() {
  return (
    <motion.div
      className="w-full max-w-[22rem] mx-auto md:max-w-none"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      {/* Dashboard container — elevated with depth */}
      <div
        className="rounded-2xl bg-white border border-[var(--color-border)] overflow-hidden"
        style={{ boxShadow: "var(--shadow-elevated)" }}
      >
        {/* 1. Current reality */}
        <div className="p-4 border-b border-[var(--color-border)]">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-ink-muted)] mb-3">
            Current reality
          </p>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Buffer", value: "0 days", color: bufferColor },
              { label: "Debt-free", value: "Dec '27", color: debtColor },
              { label: "Streak", value: "0 wks", color: streakColor },
            ].map(({ label, value, color }, i) => (
              <motion.div
                key={label}
                className="rounded-lg border border-[var(--color-border)] bg-[var(--color-paper)] p-2.5"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.45 + i * 0.06 }}
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ backgroundColor: color }} />
                  <span className="text-[9px] font-medium text-[var(--color-ink-muted)] truncate">{label}</span>
                </div>
                <p className="text-xs font-semibold text-[var(--color-ink)] tabular-nums truncate">{value}</p>
                <div className="mt-2 h-1 w-full rounded-full bg-[var(--color-border)] overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: color }}
                    initial={{ width: "0%" }}
                    animate={{ width: "5%" }}
                    transition={{ duration: 0.4, delay: 0.7 + i * 0.05 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2. This week + 12-week arc (no "How we plan" title) */}
        <div className="p-4 border-b border-[var(--color-border)] bg-[var(--color-paper)]">
          <p className="text-[10px] text-[var(--color-ink-muted)] mb-2">This week</p>
          <motion.div
            className="rounded-lg border border-[var(--color-border)] bg-white px-3 py-3"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
          >
            <p className="text-sm font-semibold text-[var(--color-ink)]">Transfer $150 to Visa before Friday</p>
            <p className="text-sm font-semibold text-[var(--color-ink)] mt-2">No purchase above $75 without 24h wait</p>
            <p className="text-sm font-semibold text-[var(--color-ink)] mt-2">Complete Sunday 2-minute check-in</p>
            <p className="text-[10px] text-[var(--color-ink-muted)] mt-3 pt-2 border-t border-[var(--color-border)]">
              + Tip: Pay yourself first — transfer before you spend.
            </p>
          </motion.div>
          <p className="text-[10px] text-[var(--color-ink-muted)] mt-3 mb-2">Next 12 weeks</p>
          <div className="h-20 w-full">
            <svg viewBox="0 0 120 32" className="w-full h-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={bufferColor} />
                  <stop offset="50%" stopColor={debtColor} />
                  <stop offset="100%" stopColor={streakColor} />
                </linearGradient>
              </defs>
              {/* Area fill */}
              <motion.polygon
                fill="url(#progressGrad)"
                fillOpacity="0.3"
                points={progressLine.map((y, i) => `${(i / (progressLine.length - 1)) * 120},${32 - (y / 100) * 28}`).join(" ") + " 120,32 0,32"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.95 }}
              />
              {/* Line */}
              <motion.polyline
                fill="none"
                stroke="url(#progressGrad)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={progressLine.map((y, i) => `${(i / (progressLine.length - 1)) * 120},${32 - (y / 100) * 28}`).join(" ")}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, delay: 0.85 }}
              />
            </svg>
          </div>
          <div className="flex justify-between mt-1">
            {[0, 3, 6, 9, 11].map((i) => (
              <span key={weeks[i]} className="text-[9px] text-[var(--color-ink-muted)] tabular-nums">{weeks[i]}</span>
            ))}
          </div>
        </div>

        {/* 3. Future reality */}
        <div className="p-4">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-ink-muted)] mb-3">
            Future reality
          </p>
          <div className="flex items-center gap-4">
            <div className="relative w-20 h-20 shrink-0">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                {donutSegments.map(({ color, value }, i) => {
                  const segmentLength = (value / totalDonut) * circumference;
                  const gap = circumference - segmentLength;
                  let offset = 0;
                  for (let j = 0; j < i; j++) offset += (donutSegments[j].value / totalDonut) * circumference;
                  return (
                    <motion.circle
                      key={i}
                      cx="18"
                      cy="18"
                      r="14"
                      fill="none"
                      stroke={color}
                      strokeWidth="4"
                      strokeDasharray={`${segmentLength} ${gap}`}
                      strokeLinecap="round"
                      initial={{ strokeDashoffset: circumference }}
                      animate={{ strokeDashoffset: circumference - offset }}
                      transition={{ duration: 0.8, delay: 1.5 + i * 0.1 }}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[10px] font-bold text-[var(--color-ink)]">Done</span>
              </div>
            </div>
            <div className="flex-1 space-y-2">
              {donutSegments.map(({ color, value, label }, i) => (
                <motion.div
                  key={label}
                  className="flex items-center justify-between"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.6 + i * 0.08 }}
                >
                  <span className="flex items-center gap-2 text-xs text-[var(--color-ink)]">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
                    {label}
                  </span>
                  <span className="text-xs font-semibold text-[var(--color-ink)] tabular-nums">
                    {label === "Debt-free" ? "Mar '26" : value}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
