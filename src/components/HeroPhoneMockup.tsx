"use client";

import { motion } from "framer-motion";
import { HeroPhoneScreen } from "./HeroPhoneScreen";

/** Hero: clean phone mockup, slight angle, with gentle float animation. */
export function HeroPhoneMockup() {
  return (
    <motion.div
      className="relative flex justify-center lg:justify-end"
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.25 }}
    >
      <div
        className="relative w-[260px] sm:w-[288px]"
        style={{ transform: "perspective(1000px) rotateY(-3deg) rotateX(4deg)" }}
      >
        <motion.div
          className="w-full"
          style={{
            boxShadow:
              "0 0 0 1px rgba(0,0,0,0.03)," +
              "0 2px 4px rgba(0,0,0,0.04)," +
              "0 12px 24px -8px rgba(0,0,0,0.12)," +
              "0 24px 48px -12px rgba(0,0,0,0.08)," +
              "0 48px 96px -24px rgba(99,102,241,0.12)",
          }}
          animate={{ y: [0, -10, 0] }}
          transition={{ y: { duration: 4, repeat: Infinity, ease: "easeInOut" } }}
        >
        <div className="relative rounded-[2.25rem] p-[6px] sm:p-[7px] bg-gradient-to-b from-[#2d2d2d] to-[#1a1a1a] shadow-inner">
          <div
            className="absolute top-[6px] left-1/2 -translate-x-1/2 z-10 h-5 w-20 rounded-full bg-[#0d0d0d]"
            aria-hidden
          />
          <div className="relative rounded-[1.75rem] overflow-hidden bg-[#eef2ff] w-full aspect-[9/19] ring-1 ring-black/10">
            <HeroPhoneScreen />
          </div>
        </div>
      </motion.div>
      </div>
    </motion.div>
  );
}
