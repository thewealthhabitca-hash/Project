import type { Metadata } from "next";
import { Outfit, Source_Sans_3 } from "next/font/google";
import { Header } from "@/components/Header";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "WealthHabit — Stop Restarting Your Financial Life",
  description:
    "One small weekly action into measurable financial progress. No daily expense tracking. No spreadsheets. No guilt.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${sourceSans.variable}`}>
      <body className="min-h-screen font-sans">
        <Header />
        {children}
      </body>
    </html>
  );
}
