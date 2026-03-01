"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { HeroPhoneMockup } from "@/components/HeroPhoneMockup";
import { ProblemLoopVisual } from "@/components/ProblemLoopVisual";
import { useState } from "react";

export default function Home() {
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  const faqs = [
    { q: "What is WealthHabit?", a: "WealthHabit is a habit-first money app. AI tells you exactly where your next dollar should go — save to your emergency fund or pay down debt — and turns it into one weekly ritual. No bank syncing, no spreadsheets. Just one clear action and 2 minutes a day." },
    { q: "Do I need to link my bank?", a: "No. We never ask for bank access. You stay in control. You tell us your balances and goals; we tell you the next smart move. Your data stays private." },
    { q: "How does the AI decide save vs debt?", a: "We look at your emergency fund stage, debt balances, and interest rates. Then we recommend one action: e.g. 'Move $140 to emergency fund' or 'Pay $95 to Credit Card #2.' No more guessing — one clear move." },
    { q: "What's the emergency fund ladder?", a: "We guide you from unstable to secure: Starter → $500 → $1,000 → 1 month safe → 3 months secure. AI shifts your plan as you level up. Security first, then we accelerate debt payoff." },
    { q: "How much does it cost?", a: "Right now it's free for a limited time — full access to AI guidance, emergency fund ladder, debt momentum, and the weekly ritual. When we launch paid, it'll be $4.99/month. Get in free while the offer lasts." },
    { q: "Is my data secure?", a: "Yes. We don't store bank details or transaction history. We only store what you choose to log: habits, goals, and progress. Your financial info stays private." },
  ];
  return (
    <main className="overflow-x-hidden bg-page-flow min-h-screen">
      {/* HERO */}
      <section className="relative min-h-[92vh] flex flex-col justify-center section-pad pt-28 pb-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 lg:items-center">
          <div className="order-1 w-full max-w-xl text-left lg:justify-self-start space-y-5">
            <motion.span
              className="inline-block rounded-full bg-[#6366F1]/20 text-[#4338CA] px-4 py-1.5 text-sm font-semibold"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              Coming soon
            </motion.span>
            <motion.h1
              className="font-display font-bold text-[var(--color-ink)] leading-tight"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Your Money Problem Isn&apos;t Math. It&apos;s Momentum.
            </motion.h1>
            <motion.p
              className="text-lg text-[#6b7280] max-w-xl leading-relaxed"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
            >
              AI tells you exactly where your next dollar should go — and turns it into a habit.
            </motion.p>
            <motion.p
              className="text-base font-medium text-[var(--color-ink)]"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
            >
              Build your emergency fund. Eliminate debt. Stay consistent.
            </motion.p>
            <motion.div
              className="pt-1"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22 }}
            >
              <Link
                href="/start"
                className="inline-flex items-center justify-center rounded-full bg-[#111827] px-8 py-4 text-base font-semibold text-white no-underline hover:bg-[#1f2937] transition-colors"
              >
                Start My First Micro-Win
              </Link>
            </motion.div>
            <motion.p
              className="text-sm text-[#6b7280] max-w-md"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.26 }}
            >
              2 minutes a day. No spreadsheets. No bank syncing. No guilt.
            </motion.p>
          </div>

          <div className="order-2 flex justify-center lg:justify-end">
            <HeroPhoneMockup />
          </div>
        </div>
        <div
          className="absolute top-1/4 -right-[10%] w-[45%] max-w-[28rem] aspect-square rounded-full pointer-events-none opacity-[0.12]"
          style={{ background: "radial-gradient(circle, #6366f1 0%, #a78bfa 50%, transparent 70%)" }}
          aria-hidden
        />
        <div
          className="absolute bottom-1/3 -left-[5%] w-[35%] max-w-[20rem] aspect-square rounded-full pointer-events-none opacity-[0.08]"
          style={{ background: "radial-gradient(circle, #818cf8 0%, transparent 70%)" }}
          aria-hidden
        />
      </section>

      {/* HOW IT WORKS — simple 3-step overview */}
      <section id="how-it-works" className="py-20 lg:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <motion.header
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#1F2937]">
              How it works
            </h2>
            <p className="mt-4 text-lg text-[#6B7280] max-w-xl mx-auto">
              Three steps. One ritual. No overwhelm.
            </p>
          </motion.header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {[
              {
                step: "1",
                title: "You share your situation",
                desc: "Tell us your balances, emergency fund goal, and debt. No bank linking — you stay in control.",
              },
              {
                step: "2",
                title: "AI gives you one move",
                desc: "We tell you exactly where your next dollar should go: save or pay debt, and how much. One clear action.",
              },
              {
                step: "3",
                title: "You do it. We track momentum.",
                desc: "2 minutes a day. One weekly ritual. We focus on consistency and progress, not spreadsheets.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                className="relative rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 lg:p-8 text-center"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#6366F1] text-white text-lg font-bold">
                  {item.step}
                </span>
                <h3 className="mt-4 text-xl font-bold text-[#1F2937]">{item.title}</h3>
                <p className="mt-2 text-[#6B7280] text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.p
            className="mt-12 text-center text-[#6366F1] font-semibold"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            No guessing. No bank sync. Just your next move.
          </motion.p>
        </div>
      </section>

      {/* SECTION 1 — The Core Problem (visual + animation) */}
      <section id="problem" className="py-20 lg:py-28 overflow-hidden">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#1F2937]">
              Stop Guessing Between Saving and Paying Debt.
            </h2>
            <p className="mt-6 text-lg text-[#6B7280] max-w-xl mx-auto">
              Most people are stuck in this loop:
            </p>
          </motion.div>

          <ProblemLoopVisual />

          <motion.div
            className="text-center mt-14"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <p className="text-xl font-semibold text-[#1F2937]">
              Overthinking kills momentum.
            </p>
            <p className="mt-2 text-lg font-semibold text-[#6366F1]">
              WealthHabit removes the guesswork.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2 — How It Actually Works: AI-Guided Financial Stability */}
      <section id="features" className="py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <header className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#1F2937]">
              AI-Guided Financial Stability
            </h2>
            <p className="mt-6 text-lg text-[#6B7280] max-w-2xl mx-auto leading-relaxed">
              We combine behavioral science and AI to guide your next smart move.
            </p>
          </header>

          <div className="mt-14 space-y-16">
            {/* 1. AI Smart Allocation */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <span className="text-sm font-semibold text-[#6366F1] uppercase tracking-wider">1</span>
                <h3 className="mt-2 text-2xl font-bold text-[#1F2937]">AI Smart Allocation</h3>
                <p className="mt-3 text-[#6B7280] leading-relaxed">We analyze:</p>
                <ul className="mt-2 space-y-1 text-[#6B7280]">
                  <li>• Your emergency fund stage</li>
                  <li>• Your debt balances</li>
                  <li>• Your progress</li>
                </ul>
                <p className="mt-4 text-[#1F2937] font-medium">Then recommend one clear action:</p>
                <div className="mt-3 rounded-xl bg-white border border-gray-200 p-4 inline-block">
                  <p className="text-[#6366F1] font-semibold">Move $140 → Emergency Fund</p>
                  <p className="text-[#6B7280] text-sm mt-1">or</p>
                  <p className="text-[#6366F1] font-semibold">Pay $95 → Credit Card #2</p>
                </div>
                <p className="mt-4 text-[#1F2937] font-semibold">No confusion. Just clarity.</p>
              </div>
              <div className="rounded-2xl bg-white p-6 shadow-md border border-gray-100">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-3">Your next move</p>
                <div className="space-y-2 rounded-xl bg-[#F8F9FA] border border-gray-100 p-4">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-[#6366F1] flex items-center justify-center text-white text-sm font-bold">1</span>
                    <span className="text-sm font-semibold text-[#1F2937]">Move $140 → Emergency Fund</span>
                  </div>
                  <p className="text-xs text-[#6B7280] pl-10">or</p>
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-[#E5E7EB] flex items-center justify-center text-[#6B7280] text-sm font-bold">2</span>
                    <span className="text-sm text-[#6B7280]">Pay $95 → Credit Card #2</span>
                  </div>
                </div>
                <p className="mt-3 text-xs text-[#6B7280]">AI recommends one clear action</p>
              </div>
            </div>

            {/* 2. Emergency Fund Ladder */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="order-2 lg:order-1 rounded-2xl bg-white p-6 shadow-md border border-gray-100">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-4">Emergency fund ladder</p>
                <div className="flex flex-wrap items-center gap-2">
                  {["Starter", "$500", "$1K", "1 Mo", "3 Mo"].map((step, i) => (
                    <span key={step} className={`px-3 py-1.5 rounded-lg text-sm font-medium ${i === 0 ? "bg-amber-100 text-amber-800" : i < 3 ? "bg-[#E0E7FF] text-[#4338CA]" : "bg-emerald-100 text-emerald-800"}`}>
                      {step}
                    </span>
                  ))}
                </div>
                <div className="mt-4 h-2 w-full rounded-full bg-gray-100 overflow-hidden">
                  <div className="h-full rounded-full bg-[#6366F1]" style={{ width: "45%" }} />
                </div>
                <p className="mt-2 text-xs text-[#6B7280]">You are here → building to $1,000</p>
              </div>
              <div className="order-1 lg:order-2">
                <span className="text-sm font-semibold text-[#6366F1] uppercase tracking-wider">2</span>
                <h3 className="mt-2 text-2xl font-bold text-[#1F2937]">Emergency Fund Ladder</h3>
                <p className="mt-3 text-[#6B7280] leading-relaxed">From unstable → secure.</p>
                <p className="mt-2 font-medium text-[#1F2937]">Starter → $500 → $1,000 → 1 Month Safe → 3 Months Secure</p>
                <p className="mt-4 text-[#6B7280] leading-relaxed">AI shifts strategy as you level up.</p>
                <p className="mt-2 text-[#1F2937] font-semibold">Security first. Acceleration next.</p>
              </div>
            </div>

            {/* 3. Debt Momentum System */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <span className="text-sm font-semibold text-[#6366F1] uppercase tracking-wider">3</span>
                <h3 className="mt-2 text-2xl font-bold text-[#1F2937]">Debt Momentum System</h3>
                <p className="mt-3 text-[#6B7280] leading-relaxed">Attack high-interest debt without burnout.</p>
                <p className="mt-4 text-[#1F2937] font-medium">We balance:</p>
                <ul className="mt-2 space-y-1 text-[#6B7280]">
                  <li>• Stability building</li>
                  <li>• Debt reduction</li>
                  <li>• Behavioral sustainability</li>
                </ul>
                <p className="mt-4 text-[#1F2937] font-semibold">So you don&apos;t quit halfway.</p>
              </div>
              <div className="rounded-2xl bg-white p-6 shadow-md border border-gray-100">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-3">Debt momentum</p>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs text-[#6B7280] mb-1">
                      <span>Stability</span>
                      <span>80%</span>
                    </div>
                    <div className="h-2 rounded-full bg-gray-100 overflow-hidden"><div className="h-full rounded-full bg-emerald-500" style={{ width: "80%" }} /></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-[#6B7280] mb-1">
                      <span>Debt reduction</span>
                      <span>60%</span>
                    </div>
                    <div className="h-2 rounded-full bg-gray-100 overflow-hidden"><div className="h-full rounded-full bg-[#6366F1]" style={{ width: "60%" }} /></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-[#6B7280] mb-1">
                      <span>Sustainability</span>
                      <span>90%</span>
                    </div>
                    <div className="h-2 rounded-full bg-gray-100 overflow-hidden"><div className="h-full rounded-full bg-amber-500" style={{ width: "90%" }} /></div>
                  </div>
                </div>
                <p className="mt-3 text-xs text-[#6B7280]">Balanced so you don&apos;t burn out</p>
              </div>
            </div>

            {/* 4. Behavioral Consistency Engine */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="order-2 lg:order-1 rounded-2xl bg-white p-6 shadow-md border border-gray-100">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-3">This week</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xs">✓</span>
                    <span className="text-sm text-[#1F2937]">Weekly wealth ritual</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xs">✓</span>
                    <span className="text-sm text-[#1F2937]">Impulse pause used 2×</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full border-2 border-[#E5E7EB] bg-white" />
                    <span className="text-sm text-[#6B7280]">Emotion check-in</span>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-2">
                  <span className="text-2xl">🔥</span>
                  <div>
                    <p className="text-sm font-semibold text-[#1F2937]">Momentum score</p>
                    <p className="text-xs text-[#6B7280]">4 weeks strong</p>
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <span className="text-sm font-semibold text-[#6366F1] uppercase tracking-wider">4</span>
                <h3 className="mt-2 text-2xl font-bold text-[#1F2937]">Behavioral Consistency Engine</h3>
                <p className="mt-3 text-[#6B7280] leading-relaxed">Because knowing isn&apos;t the problem. Doing is.</p>
                <ul className="mt-4 space-y-2 text-[#1F2937] font-medium">
                  <li>• Weekly wealth ritual</li>
                  <li>• Impulse pause tool</li>
                  <li>• Emotion awareness</li>
                  <li>• Momentum score</li>
                </ul>
                <p className="mt-6 text-[#6366F1] font-semibold">Consistency compounds.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — Compare with other apps */}
      <section id="different" className="py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#1F2937]">
              Compare with other apps
            </h2>
            <p className="mt-4 text-lg text-[#6B7280] max-w-xl mx-auto">
              Budget apps, trackers, spreadsheets — here&apos;s how WealthHabit is different.
            </p>
          </motion.div>

          <motion.div
            className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {/* Other apps column */}
            <div className="rounded-2xl border-2 border-gray-200 bg-white p-6 lg:p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-xl bg-gray-100 flex items-center justify-center text-2xl">📊</div>
                <div>
                  <h3 className="text-lg font-bold text-[#374151]">Other money apps</h3>
                  <p className="text-sm text-[#6B7280]">Mint, YNAB, spreadsheets, trackers</p>
                </div>
              </div>
              <ul className="space-y-4">
                {[
                  "Track what already happened",
                  "Ask you to sync your bank",
                  "Show lots of charts and history",
                  "Overwhelm with categories and data",
                  "You figure out what to do next",
                ].map((text, i) => (
                  <li key={text} className="flex items-start gap-3 text-[#6B7280]">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-500 text-sm font-bold" aria-hidden>✗</span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* WealthHabit column */}
            <div className="rounded-2xl border-2 border-[#6366F1] bg-white p-6 lg:p-8 shadow-lg shadow-[#6366F1]/10">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-xl bg-[#EEF2FF] flex items-center justify-center text-2xl font-bold text-[#6366F1]">W</div>
                <div>
                  <h3 className="text-lg font-bold text-[#1F2937]">WealthHabit</h3>
                  <p className="text-sm text-[#6366F1] font-medium">Habit-first, AI-guided</p>
                </div>
              </div>
              <ul className="space-y-4">
                {[
                  "Guide what to do next",
                  "No bank sync — you stay in control",
                  "One clear action, one ritual",
                  "No overwhelm — one move at a time",
                  "AI tells you: save or pay debt, and how much",
                ].map((text, i) => (
                  <li key={text} className="flex items-start gap-3 text-[#1F2937] font-medium">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 text-sm font-bold" aria-hidden>✓</span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            className="mt-10 text-center"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p className="text-lg font-semibold text-[#1F2937]">
              We don&apos;t track your money.
            </p>
            <p className="mt-1 text-xl font-bold text-[#6366F1]">
              We train your momentum.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 4 — The Transformation (visual before → after) */}
      <section id="transformation" className="py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#1F2937]">
              The Transformation
            </h2>
            <p className="mt-4 text-lg text-[#6B7280] max-w-xl mx-auto">
              From overwhelm to one clear move. Here&apos;s what changes.
            </p>
          </motion.div>

          <motion.div
            className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {/* Before */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 lg:p-8">
              <div className="flex items-center gap-2 mb-6">
                <span className="text-2xl" aria-hidden>😰</span>
                <h3 className="text-lg font-bold text-[#374151]">Before</h3>
              </div>
              <ul className="space-y-4">
                {[
                  "Panic when bills hit",
                  "Confusion: save vs debt?",
                  "Restarting every month",
                  "Constant financial guilt",
                ].map((text, i) => (
                  <motion.li
                    key={text}
                    className="flex items-center gap-3 text-[#6B7280]"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.08 }}
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-400 text-sm" aria-hidden>×</span>
                    {text}
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* After */}
            <div className="rounded-2xl border-2 border-[#6366F1] bg-white p-6 lg:p-8 shadow-lg shadow-[#6366F1]/10">
              <div className="flex items-center gap-2 mb-6">
                <span className="text-2xl" aria-hidden>😌</span>
                <h3 className="text-lg font-bold text-[#1F2937]">With WealthHabit</h3>
              </div>
              <ul className="space-y-4">
                {[
                  "Calm — you know what to do next",
                  "Clarity — AI says save or pay debt",
                  "One ritual, every week — you stick",
                  "Progress, not guilt",
                ].map((text, i) => (
                  <motion.li
                    key={text}
                    className="flex items-center gap-3 text-[#1F2937] font-medium"
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.08 }}
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 text-sm font-bold" aria-hidden>✓</span>
                    {text}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            className="mt-10 text-center"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            <div className="inline-flex items-center gap-3 rounded-2xl bg-[#EEF2FF] border border-[#6366F1]/30 px-6 py-4">
              <span className="text-3xl" aria-hidden>🛡</span>
              <p className="text-xl font-bold text-[#1F2937]">
                Just steady progress toward security.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing — Free for limited time, then $4.99 */}
      <section id="pricing" className="py-20 lg:py-28">
        <div className="max-w-3xl mx-auto px-6">
          <header className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#1F2937]">
              Simple pricing
            </h2>
            <p className="mt-4 text-lg text-[#6B7280] max-w-xl mx-auto">
              Free for a limited time. Full access — then lock in $4.99/month when we launch.
            </p>
          </header>

          <motion.div
            className="mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative rounded-2xl border-2 border-[#6366F1] bg-white p-8 lg:p-10 shadow-xl shadow-[#6366F1]/15">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-emerald-500 text-white text-sm font-semibold">
                Free for limited time
              </span>
              <div className="text-center pt-2">
                <p className="text-4xl lg:text-5xl font-bold text-[#1F2937]">Free</p>
                <p className="mt-2 text-[#6B7280]">Full access. AI guidance. One habit system.</p>
                <p className="mt-1 text-sm text-[#6B7280]">Then $4.99/month when we launch — lock in free while it lasts.</p>
                <Link href="/start" className="mt-6 inline-flex w-full max-w-xs mx-auto justify-center rounded-xl bg-[#6366F1] px-8 py-4 text-base font-semibold text-white no-underline hover:bg-[#4F46E5] transition-colors">
                  Get free access
                </Link>
              </div>

              {/* How it saves you */}
              <div className="mt-10 pt-8 border-t border-gray-100">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#6B7280] text-center mb-6">
                  How it saves you
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { title: "Less interest on debt", desc: "AI prioritizes high-interest payoff so you save hundreds over time." },
                    { title: "No more restarting", desc: "One weekly ritual you actually keep — no new app in 3 months." },
                    { title: "Time back", desc: "2 min a day. No spreadsheets, no bank syncing, no guilt spiral." },
                    { title: "Peace of mind", desc: "One clear move. No more “save or pay debt?” paralysis." },
                  ].map((item) => (
                    <li key={item.title} className="flex gap-3 rounded-xl bg-[#F8F9FA] p-4 border border-gray-100">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 text-sm font-bold">✓</span>
                      <div>
                        <p className="font-semibold text-[#1F2937]">{item.title}</p>
                        <p className="text-sm text-[#6B7280] mt-0.5">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Launch-friendly: who it's for (not fake reviews) */}
      <section id="testimonials" className="py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-6">
          <header className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#1F2937]">
              Built for people who&apos;ve tried before
            </h2>
            <p className="mt-6 text-lg text-[#6B7280] max-w-xl mx-auto leading-relaxed">
              We&apos;re just launching. No reviews yet — but we built this for you if this sounds familiar.
            </p>
          </header>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { line: "I've started budgets and quit. Again and again.", label: "Restarter" },
              { line: "I don't want to link my bank. I want one thing to do.", label: "Privacy-first" },
              { line: "I'm stuck between save vs debt. I need someone to tell me the next move.", label: "Needs clarity" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl bg-[#F7F8F9] border border-gray-100 p-6 text-center">
                <p className="text-[#1F2937] font-medium leading-relaxed">&ldquo;{item.line}&rdquo;</p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#6366F1]">{item.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center text-[#6B7280]">
            Join at launch — be the first to try it and help us make it better.
          </p>
        </div>
      </section>

      {/* FAQ — theme-matched: accordion + motion */}
      <section id="faq" className="py-20 lg:py-28">
        <div className="max-w-3xl mx-auto px-6">
          <motion.header
            className="text-center"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#1F2937]">
              Frequently asked questions
            </h2>
            <p className="mt-6 text-lg text-[#6B7280] max-w-xl mx-auto leading-relaxed">
              Quick answers about how WealthHabit works — AI, habits, and your money.
            </p>
          </motion.header>
          <dl className="mt-14 space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <button
                  type="button"
                  onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left font-semibold text-[#1F2937] hover:bg-gray-50/50 transition-colors"
                >
                  {faq.q}
                  <span className="text-[#6366F1] text-xl shrink-0 ml-2 font-light">{faqOpen === i ? "−" : "+"}</span>
                </button>
                {faqOpen === i && (
                  <dd className="px-5 pb-5 pt-0 text-[#6B7280] text-sm leading-relaxed border-t border-gray-100">{faq.a}</dd>
                )}
              </motion.div>
            ))}
          </dl>
        </div>
      </section>

      {/* Final CTA */}
      <section id="founding" className="bg-[#111827] text-white py-20 lg:py-28">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Stability Is Built One Decision at a Time.
          </h2>
          <p className="mt-6 text-lg text-gray-300 leading-relaxed">
            Start today.
          </p>
            <Link
              href="/start"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-base font-semibold text-[#111827] no-underline hover:bg-gray-100 transition-colors"
            >
            Start My First Micro-Win
          </Link>
          <p className="mt-6 text-sm text-gray-400">
            It takes 2 minutes.
          </p>
        </div>
      </section>

      <footer className="py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            <div>
              <p className="font-display font-semibold text-[#1F2937]">On this page</p>
              <ul className="mt-4 space-y-2 text-sm text-[#6B7280]">
                <li><Link href="#problem" className="hover:text-[#111827]">The Problem</Link></li>
                <li><Link href="#how-it-works" className="hover:text-[#111827]">How It Works</Link></li>
                <li><Link href="#features" className="hover:text-[#111827]">Features</Link></li>
                <li><Link href="#different" className="hover:text-[#111827]">Compare with Other Apps</Link></li>
                <li><Link href="#transformation" className="hover:text-[#111827]">The Transformation</Link></li>
                <li><Link href="#pricing" className="hover:text-[#111827]">Pricing</Link></li>
                <li><Link href="#testimonials" className="hover:text-[#111827]">Who It&apos;s For</Link></li>
                <li><Link href="#faq" className="hover:text-[#111827]">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <p className="font-display font-semibold text-[#1F2937]">Get started</p>
              <p className="mt-4 text-sm text-[#6B7280]">Free for a limited time — then $4.99/month. AI tells you the next move.</p>
              <Link href="/start" className="mt-4 inline-flex items-center justify-center rounded-xl bg-[#6366F1] px-5 py-2.5 text-sm font-semibold text-white no-underline hover:bg-[#4F46E5] transition-colors">
                Start My First Micro-Win
              </Link>
            </div>
            <div>
              <p className="font-display font-semibold text-[#1F2937]">WealthHabit</p>
              <p className="mt-4 text-sm text-[#6B7280]">Habit-first. AI-guided. No bank syncing. Your momentum, trained.</p>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#6B7280]">
            <span>© {new Date().getFullYear()} WealthHabit. All rights reserved.</span>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-[#111827]">Terms & Conditions</Link>
              <Link href="#" className="hover:text-[#111827]">Privacy Policy</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
