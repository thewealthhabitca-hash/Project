"use client";

import { motion } from "framer-motion";

const stages = [
  { label: "High Motivation", quote: "New month. Fresh start.", color: "#0d9488" },
  { label: "Micro Slip", quote: "One missed transfer.", color: "#6366f1" },
  { label: "Emotional Friction", quote: "Slight guilt.", color: "#ea580c" },
  { label: "Avoidance", quote: "Stop checking.", color: "#6366f1" },
  { label: "Identity Damage", quote: "Maybe I'm just bad with money.", color: "#0f1419" },
];

const radius = 80;
const cx = 100;
const cy = 100;
const circumference = 2 * Math.PI * radius;

function getPosition(index: number) {
  const angle = (Math.PI / 2) - (index * 2 * Math.PI) / 5;
  return {
    x: cx + radius * Math.cos(angle),
    y: cy - radius * Math.sin(angle),
  };
}

function getCirclePath() {
  const start = getPosition(0);
  const p1 = getPosition(1);
  const p2 = getPosition(2);
  const p3 = getPosition(3);
  const p4 = getPosition(4);
  return [
    "M", start.x, start.y,
    "A", radius, radius, 0, 0, 1, p1.x, p1.y,
    "A", radius, radius, 0, 0, 1, p2.x, p2.y,
    "A", radius, radius, 0, 0, 1, p3.x, p3.y,
    "A", radius, radius, 0, 0, 1, p4.x, p4.y,
    "A", radius, radius, 0, 0, 1, start.x, start.y,
  ].join(" ");
}

const circlePath = getCirclePath();

export function MomentumTrapLoop() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-12 items-center">
      {/* Left: list of stages — words have full room */}
      <div className="lg:col-span-3 space-y-4">
        {stages.map((stage, i) => (
          <motion.div
            key={stage.label}
            className="flex gap-4 items-start"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.1, duration: 0.4, ease: "easeOut" }}
          >
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white"
              style={{ backgroundColor: stage.color }}
            >
              {i + 1}
            </span>
            <div>
              <p className="font-display font-semibold text-[var(--color-ink)]">
                {stage.label}
              </p>
              <p className="text-sm text-[var(--color-ink-muted)] mt-0.5">
                &ldquo;{stage.quote}&rdquo;
              </p>
            </div>
          </motion.div>
        ))}
        <motion.p
          className="text-sm text-[var(--color-ink-muted)] flex items-center gap-2 pt-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <span className="inline-block font-medium">→</span> Loops back to 1
        </motion.p>
      </div>

      {/* Right: circle diagram only — no text inside */}
      <div className="lg:col-span-2 flex justify-center">
        <div className="w-full max-w-[220px] mx-auto">
          <svg viewBox="0 0 200 200" className="w-full h-auto" aria-hidden>
            <defs>
              <marker
                id="loop-arrow-small"
                markerWidth="8"
                markerHeight="8"
                refX="7"
                refY="2.5"
                orient="auto"
              >
                <path d="M0,0 L0,5 L7,2.5 z" fill="#5c6570" />
              </marker>
              <filter id="dot-shadow" x="-50%" y="-50%" width="200%" height="200%">
                <feDropShadow dx="0" dy="1" stdDeviation="2" floodOpacity="0.12" />
              </filter>
            </defs>
            <motion.circle
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke="var(--color-border)"
              strokeWidth="1.5"
              strokeDasharray="5 5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
            <motion.path
              d={circlePath}
              fill="none"
              stroke="#5c6570"
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 0.5 }}
              transition={{ duration: 1, delay: 0.3, ease: "easeInOut" }}
              style={{ markerEnd: "url(#loop-arrow-small)" }}
            />
            <motion.path
              d={circlePath}
              fill="none"
              stroke="#6366f1"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray={`14 ${circumference - 14}`}
              initial={{ strokeDashoffset: 0 }}
              animate={{ strokeDashoffset: -circumference }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              style={{ opacity: 0.55 }}
            />
            {stages.map((_, i) => {
              const { x, y } = getPosition(i);
              return (
                <motion.circle
                  key={i}
                  cx={x}
                  cy={y}
                  r="10"
                  fill="white"
                  stroke={stages[i].color}
                  strokeWidth="2"
                  filter="url(#dot-shadow)"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: 0.5 + i * 0.08,
                    duration: 0.35,
                    ease: "easeOut",
                  }}
                />
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
}
