"use client";

import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

const layers = [
  {
    text: "You know what you'd like to do with your money.",
    icon: "idea",
    delay: 0,
  },
  {
    text: "The hard part is doing it — week after week.",
    icon: "weeks",
    delay: 0.2,
  },
  {
    text: "You start. Then you stop.",
    icon: "break",
    delay: 0.45,
  },
  {
    text: "That's not a money problem. It's a behaviour problem.",
    icon: "behaviour",
    delay: 0.7,
  },
];

function Icon({ name }: { name: string }) {
  const size = 28;
  const stroke = 2;
  const color = "var(--color-ink-muted)";
  if (name === "idea") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18h6" />
        <path d="M10 22h4" />
        <path d="M12 2a6 6 0 0 0-4.5 9.8A4 4 0 0 1 10 18h4a4 4 0 0 1 2.5-6.2A6 6 0 0 0 12 2Z" />
      </svg>
    );
  }
  if (name === "weeks") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <path d="M16 2v4" />
        <path d="M8 2v4" />
        <path d="M3 10h18" />
      </svg>
    );
  }
  if (name === "break") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 16V8" />
        <path d="M8 16V4" />
        <path d="M12 16v-4" />
        <path d="M16 16V8" />
        <path d="M20 16v-8" />
      </svg>
    );
  }
  if (name === "behaviour") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a10 10 0 1 0 10 10H12V2Z" />
        <path d="M12 2a10 10 0 0 1 10 10" />
      </svg>
    );
  }
  return null;
}

/** Animated "habit line": goes up (progress) then drops (you stop) */
function HabitLineVisual() {
  return (
    <motion.div
      className="relative w-full max-w-sm mx-auto h-24 sm:h-28"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
      }}
    >
      <svg
        viewBox="0 0 200 80"
        className="w-full h-full"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="habitGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0d9488" />
            <stop offset="50%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#ea580c" />
          </linearGradient>
        </defs>
        {/* Background track (subtle) */}
        <motion.path
          d="M 0 70 Q 50 70 100 40 T 200 10"
          stroke="var(--color-border)"
          strokeWidth="3"
          strokeLinecap="round"
          variants={{
            hidden: { pathLength: 0, opacity: 0.5 },
            visible: {
              pathLength: 1,
              opacity: 0.5,
              transition: { duration: 0.6, ease },
            },
          }}
        />
        {/* Main line: progress then drop */}
        <motion.path
          d="M 0 70 Q 50 70 100 40 T 200 10"
          stroke="url(#habitGrad)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={{
            hidden: { pathLength: 0 },
            visible: {
              pathLength: 1,
              transition: {
                duration: 1.2,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.25,
              },
            },
          }}
        />
      </svg>
      {/* Falling dot at end — "you stop" */}
      <motion.div
        className="absolute w-3 h-3 rounded-full bg-[var(--color-ink-muted)] opacity-70"
        style={{ right: 0, top: "12%" }}
        variants={{
          hidden: { opacity: 0, y: -10 },
          visible: {
            opacity: 0.7,
            y: 0,
            transition: { duration: 0.4, delay: 1.5, ease },
          },
        }}
      />
    </motion.div>
  );
}

export function ProblemLayered() {
  return (
    <div className="relative layout-narrow px-6 py-16 sm:py-24">
      {/* Central visual: habit line that rises then drops */}
      <motion.div
        className="mb-14 sm:mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease }}
      >
        <HabitLineVisual />
        <p className="text-center text-xs font-medium text-[var(--color-ink-muted)] mt-3 tracking-wide uppercase">
          Start → then stop
        </p>
      </motion.div>

      {/* Layered copy: each line with icon + stagger */}
      <div className="space-y-8 sm:space-y-10">
        {layers.map((layer, i) => (
          <motion.div
            key={i}
            className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 text-center sm:text-left"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.65,
              delay: layer.delay,
              ease,
            }}
          >
            <motion.div
              className="flex-shrink-0 w-12 h-12 rounded-full bg-white border border-[var(--color-border)] shadow-sm flex items-center justify-center"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 20,
                delay: layer.delay,
              }}
            >
              <Icon name={layer.icon} />
            </motion.div>
            <p
              className={
                i === layers.length - 1
                  ? "problem-punch text-[var(--color-ink)]"
                  : "text-lg sm:text-xl text-[var(--color-ink-muted)] leading-relaxed"
              }
            >
              {layer.text}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
