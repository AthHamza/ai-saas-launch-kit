import React from "react";
import Navbar from "../../components/layout/Navbar";
import FeatureGrid from "../../components/sections/FeatureGrid";
import CTA from "../../components/sections/CTA";
import Footer from "../../components/layout/Footer";

/**
 * Metadata mapping configurations parsed by Next.js SEO heads.
 */
export const metadata = {
  title: "Features - LaunchKit",
  description: "Explore the advanced capabilities, custom design systems, and lightning speed of LaunchKit.",
};

/**
 * FeaturesPage Component.
 * Implements a geometric grid header background pattern and maps
 * the platform features tour layout.
 */
export default function FeaturesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground antialiased">
      {/* Global site navigation bar */}
      <Navbar />

      <main className="flex-grow">
        {/* Page Intro Header with faint geometric radial background grid */}
        <section className="relative overflow-hidden pt-20 pb-12 sm:pt-28">
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(128,128,128,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.03)_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
          
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <span className="inline-flex items-center rounded-full bg-brand/10 px-3.5 py-1 text-xs font-semibold text-brand dark:bg-brand/20">
              Product Tour
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-5xl md:text-6xl">
              Deep-dive into our capabilities
            </h1>
            <p className="max-w-2xl mx-auto text-base text-neutral-500 dark:text-neutral-400 sm:text-lg">
              Explore the advanced features, custom design systems, and Edge-network optimizations engineered to make your application lightning fast.
            </p>
          </div>
        </section>

        {/* Feature Grid displaying all capabilities cards */}
        <FeatureGrid />

        {/* Registration Call to Action trigger */}
        <CTA />
      </main>

      {/* Global site footer */}
      <Footer />
    </div>
  );
}
