import React from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

/**
 * Configure the Plus Jakarta Sans Google font.
 * Specifies subsets and font weights to compile into custom CSS variables.
 */
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
});

/**
 * Global site metadata details parsed by Next.js SEO heads.
 */
export const metadata = {
  title: "LaunchKit - SaaS Starter Template",
  description: "Build, deploy, and scale premium SaaS applications with a production-ready starter kit.",
};

/**
 * RootLayout Component.
 * The entry wrap shell for all pages. Enforces Plus Jakarta Sans fonts globally,
 * injects CSS configurations, and sets up hydration warning suppressors.
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={plusJakarta.variable} suppressHydrationWarning>
      <body className="font-sans" suppressHydrationWarning>{children}</body>
    </html>
  );
}
