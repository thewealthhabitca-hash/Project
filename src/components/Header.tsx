"use client";

import Link from "next/link";

const navLinks = [
  { href: "#", label: "Home" },
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "Contact" },
];

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200/80">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 flex items-center justify-between h-[72px]">
        {/* Logo — Finorio: rounded purple rect + brand name */}
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white font-display font-bold text-xl"
            style={{ backgroundColor: "#6366f1" }}
          >
            W
          </div>
          <span className="font-display font-semibold text-[#111827] text-xl tracking-tight">WealthHabit</span>
        </Link>

        {/* Nav — centered, generous spacing */}
        <nav className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center gap-12">
          {navLinks.map(({ href, label }) => (
            <Link
              key={label}
              href={href}
              className="text-[15px] font-medium text-[#6b7280] hover:text-[#111827] transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* CTAs — pre-launch: Get Early Access */}
        <div className="flex items-center gap-4 shrink-0">
          <Link
            href="/start"
            className="inline-flex items-center justify-center h-11 px-6 rounded-xl border-2 border-[#111827] bg-[#111827] text-white text-sm font-semibold no-underline hover:bg-[#1f2937] hover:border-[#1f2937] transition-colors"
          >
            Start My First Micro-Win
          </Link>
        </div>
      </div>
    </header>
  );
}
