"use client";

import { motion } from "framer-motion";

const nodes = [
  { label: "One action", sub: "Transfer", color: "#0d9488" },
  { label: "One rule", sub: "Spending guardrail", color: "#6366f1" },
  { label: "One check-in", sub: "Weekly", color: "#ea580c" },
];

export function ProblemSystemDiagram() {
  return (
    <motion.div
      className="relative layout-narrow px-6 py-12 sm:py-16"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.2, delayChildren: 0.1 },
        },
      }}
    >
      <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-4">
        {nodes.map((node, i) => (
          <div key={node.label} className="flex items-center">
            {/* Node: circle with pulse + label */}
            <motion.div
              className="flex flex-col items-center"
              variants={{
                hidden: { opacity: 0, scale: 0.5, y: 20 },
                visible: {
                  opacity: 1,
                  scale: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              <div className="relative">
                {/* Outer glow pulse (infinite) */}
                <motion.span
                  className="absolute inset-0 rounded-full opacity-40"
                  style={{ backgroundColor: node.color }}
                  animate={{
                    scale: [1, 1.8, 1.8],
                    opacity: [0.2, 0, 0],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    repeatDelay: 0.5,
                    ease: "easeOut",
                  }}
                />
                <motion.span
                  className="relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full text-white font-display font-bold text-sm sm:text-base shadow-lg"
                  style={{ backgroundColor: node.color }}
                  animate={{
                    boxShadow: [
                      `0 4px 14px ${node.color}40`,
                      `0 4px 24px ${node.color}60`,
                      `0 4px 14px ${node.color}40`,
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  {i + 1}
                </motion.span>
              </div>
              <p className="mt-3 font-display font-semibold text-[var(--color-ink)] text-sm sm:text-base">
                {node.label}
              </p>
              <p className="text-xs text-[var(--color-ink-muted)] mt-0.5">
                {node.sub}
              </p>
            </motion.div>
            {/* Connector line (not after last) */}
            {i < nodes.length - 1 && (
              <motion.div
                className="hidden sm:block w-12 sm:w-16 lg:w-20 h-0.5 rounded-full shrink-0 mx-1"
                style={{
                  background: `linear-gradient(90deg, ${nodes[i].color}, ${nodes[i + 1].color})`,
                  opacity: 0.6,
                  transformOrigin: "left",
                }}
                variants={{
                  hidden: { scaleX: 0, opacity: 0 },
                  visible: {
                    scaleX: 1,
                    opacity: 0.6,
                    transition: { duration: 0.5, delay: 0.35 + i * 0.15, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
              />
            )}
          </div>
        ))}
      </div>
      {/* "Every week" line below */}
      <motion.p
        className="text-center text-sm font-medium text-[var(--color-ink-muted)] mt-6"
        variants={{
          hidden: { opacity: 0, y: 10 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, delay: 0.8 },
          },
        }}
      >
        Every week.
      </motion.p>
    </motion.div>
  );
}
