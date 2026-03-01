"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

type Step = "goal" | "emergency" | "debt" | "weekly" | "email" | "done";

const GOALS = [
  { id: "emergency", label: "Build my emergency fund first" },
  { id: "debt", label: "Pay down debt first" },
  { id: "both", label: "Both — tell me what to do" },
];

const E_FUND_OPTIONS = [
  { id: "none", label: "None yet" },
  { id: "under500", label: "Under $500" },
  { id: "500to1k", label: "$500 – $1,000" },
  { id: "1kplus", label: "$1,000+" },
];

const WEEKLY_OPTIONS = [
  { id: "10-25", label: "$10 – $25/week" },
  { id: "25-50", label: "$25 – $50/week" },
  { id: "50-100", label: "$50 – $100/week" },
  { id: "100+", label: "$100+/week" },
];

export default function StartPage() {
  const [step, setStep] = useState<Step>("goal");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [alreadyRegistered, setAlreadyRegistered] = useState(false);
  const [data, setData] = useState({
    goal: "",
    emergencyFund: "",
    hasDebt: "no" as "yes" | "no",
    debtAmount: "",
    weeklyAmount: "",
    email: "",
    name: "",
  });

  const update = (key: string, value: string) => {
    setData((prev) => ({ ...prev, [key]: value }));
    setError(null);
  };

  const next = () => {
    if (step === "goal" && data.goal) setStep("emergency");
    else if (step === "emergency" && data.emergencyFund) setStep("debt");
    else if (step === "debt") setStep("weekly");
    else if (step === "weekly" && data.weeklyAmount) setStep("email");
    else if (step === "email" && data.email) submit();
  };

  const back = () => {
    if (step === "emergency") setStep("goal");
    else if (step === "debt") setStep("emergency");
    else if (step === "weekly") setStep("debt");
    else if (step === "email") setStep("weekly");
  };

  async function submit() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          goal: data.goal,
          emergencyFund: data.emergencyFund,
          hasDebt: data.hasDebt,
          debtAmount: data.hasDebt === "yes" ? data.debtAmount : undefined,
          weeklyAmount: data.weeklyAmount,
          email: data.email.trim(),
          name: data.name.trim() || undefined,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json.error || "Something went wrong");
        setLoading(false);
        return;
      }
      setAlreadyRegistered(Boolean(json.alreadyRegistered));
      setStep("done");
    } catch {
      setError("Network error");
    }
    setLoading(false);
  }

  const canNext =
    (step === "goal" && data.goal) ||
    (step === "emergency" && data.emergencyFund) ||
    step === "debt" ||
    (step === "weekly" && data.weeklyAmount) ||
    (step === "email" && data.email.trim().length > 0);

  const stepsOrder: Step[] = ["goal", "emergency", "debt", "weekly", "email"];

  return (
    <main className="min-h-screen bg-[#f8fafc] flex flex-col">
      <div className="max-w-lg mx-auto px-6 py-12 w-full">
        <Link
          href="/"
          className="text-[#6366F1] font-semibold text-sm hover:underline"
        >
          ← Back to home
        </Link>

        <h1 className="mt-8 text-2xl font-bold text-[#1F2937]">
          Start your first micro-win
        </h1>
        <p className="mt-2 text-[#6B7280]">
          A few quick questions so we can follow up with you.
        </p>

        {step !== "done" && (
          <div className="mt-8 flex gap-2">
            {stepsOrder.map((s) => {
              const currentIndex = stepsOrder.indexOf(step);
              const active = stepsOrder.indexOf(s) <= currentIndex;
              return (
                <div
                  key={s}
                  className={`h-1 flex-1 rounded-full ${
                    active ? "bg-[#6366F1]" : "bg-[#E5E7EB]"
                  }`}
                />
              );
            })}
          </div>
        )}

        <AnimatePresence mode="wait">
          {step === "goal" && (
            <motion.div
              key="goal"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              className="mt-10 space-y-4"
            >
              <p className="font-semibold text-[#1F2937]">
                What&apos;s your biggest money focus right now?
              </p>
              {GOALS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => update("goal", opt.id)}
                  className={`w-full text-left rounded-xl border-2 px-4 py-3 font-medium transition-colors ${
                    data.goal === opt.id
                      ? "border-[#6366F1] bg-[#EEF2FF] text-[#4338CA]"
                      : "border-[#E5E7EB] bg-white text-[#374151] hover:border-[#6366F1]/50"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </motion.div>
          )}

          {step === "emergency" && (
            <motion.div
              key="emergency"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              className="mt-10 space-y-4"
            >
              <p className="font-semibold text-[#1F2937]">
                How much do you have in emergency savings today?
              </p>
              {E_FUND_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => update("emergencyFund", opt.id)}
                  className={`w-full text-left rounded-xl border-2 px-4 py-3 font-medium transition-colors ${
                    data.emergencyFund === opt.id
                      ? "border-[#6366F1] bg-[#EEF2FF] text-[#4338CA]"
                      : "border-[#E5E7EB] bg-white text-[#374151] hover:border-[#6366F1]/50"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </motion.div>
          )}

          {step === "debt" && (
            <motion.div
              key="debt"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              className="mt-10 space-y-4"
            >
              <p className="font-semibold text-[#1F2937]">
                Do you have high-interest debt (e.g. credit cards)?
              </p>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => update("hasDebt", "no")}
                  className={`flex-1 rounded-xl border-2 px-4 py-3 font-medium ${
                    data.hasDebt === "no"
                      ? "border-[#6366F1] bg-[#EEF2FF] text-[#4338CA]"
                      : "border-[#E5E7EB] bg-white text-[#374151]"
                  }`}
                >
                  No
                </button>
                <button
                  type="button"
                  onClick={() => update("hasDebt", "yes")}
                  className={`flex-1 rounded-xl border-2 px-4 py-3 font-medium ${
                    data.hasDebt === "yes"
                      ? "border-[#6366F1] bg-[#EEF2FF] text-[#4338CA]"
                      : "border-[#E5E7EB] bg-white text-[#374151]"
                  }`}
                >
                  Yes
                </button>
              </div>
              {data.hasDebt === "yes" && (
                <div>
                  <label className="block text-sm font-medium text-[#374151] mt-4 mb-1">
                    Rough total debt (optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. $5,000"
                    value={data.debtAmount}
                    onChange={(e) => update("debtAmount", e.target.value)}
                    className="w-full rounded-lg border border-[#E5E7EB] px-4 py-3 text-[#1F2937] placeholder:text-[#9CA3AF]"
                  />
                </div>
              )}
            </motion.div>
          )}

          {step === "weekly" && (
            <motion.div
              key="weekly"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              className="mt-10 space-y-4"
            >
              <p className="font-semibold text-[#1F2937]">
                Roughly how much could you put toward this each week?
              </p>
              {WEEKLY_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => update("weeklyAmount", opt.id)}
                  className={`w-full text-left rounded-xl border-2 px-4 py-3 font-medium transition-colors ${
                    data.weeklyAmount === opt.id
                      ? "border-[#6366F1] bg-[#EEF2FF] text-[#4338CA]"
                      : "border-[#E5E7EB] bg-white text-[#374151] hover:border-[#6366F1]/50"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </motion.div>
          )}

          {step === "email" && (
            <motion.div
              key="email"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              className="mt-10 space-y-4"
            >
              <p className="font-semibold text-[#1F2937]">
                Where should we follow up?
              </p>
              <input
                type="text"
                placeholder="Your name (optional)"
                value={data.name}
                onChange={(e) => update("name", e.target.value)}
                className="w-full rounded-lg border border-[#E5E7EB] px-4 py-3 text-[#1F2937] placeholder:text-[#9CA3AF]"
              />
              <input
                type="email"
                placeholder="Email *"
                value={data.email}
                onChange={(e) => update("email", e.target.value)}
                className="w-full rounded-lg border border-[#E5E7EB] px-4 py-3 text-[#1F2937] placeholder:text-[#9CA3AF]"
                required
              />
              {error && <p className="text-sm text-red-600">{error}</p>}
            </motion.div>
          )}

          {step === "done" && (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-10 rounded-2xl border-2 border-[#6366F1] bg-[#EEF2FF] p-8 text-center"
            >
              <p className="text-xl font-bold text-[#1F2937]">
                {alreadyRegistered ? "You're already on the list" : "You're on the list"}
              </p>
              <p className="mt-3 text-[#6B7280]">
                {alreadyRegistered
                  ? "We already have your details. We'll follow up when the app is ready."
                  : "Thanks for your answers. We'll follow up with next steps and when the app is ready."}
              </p>
              <Link
                href="/"
                className="mt-6 inline-block rounded-xl bg-[#6366F1] px-6 py-3 font-semibold text-white no-underline hover:bg-[#4F46E5]"
              >
                Back to home
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

        {step !== "done" && (
          <div className="mt-12 flex gap-3">
            {step !== "goal" && (
              <button
                type="button"
                onClick={back}
                className="rounded-xl border border-[#E5E7EB] px-5 py-3 font-semibold text-[#374151] hover:bg-[#F3F4F6]"
              >
                Back
              </button>
            )}
            <button
              type="button"
              onClick={next}
              disabled={!canNext || loading}
              className="flex-1 rounded-xl bg-[#6366F1] px-5 py-3 font-semibold text-white hover:bg-[#4F46E5] disabled:opacity-50 disabled:pointer-events-none"
            >
              {loading ? "Saving…" : step === "email" ? "Submit" : "Next"}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
