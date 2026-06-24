import React from "react";
import Navbar from "../../components/layout/Navbar";
import PricingSection from "../../components/sections/PricingSection";
import FAQ from "../../components/sections/FAQ";
import CTA from "../../components/sections/CTA";
import Footer from "../../components/layout/Footer";

/**
 * Metadata configuration parsed by Next.js SEO heads.
 */
export const metadata = {
  title: "Pricing Plans - LaunchKit",
  description: "Flexible, transparent pricing plans tailored to launch your SaaS application at lightning speed.",
};

/**
 * PricingPage Component.
 * Maps components together to build the pricing options view:
 * - PricingSection for subscription tier cards.
 * - FAQ Section addressing pricing-related billing queries.
 * - CTA banner linking to registration signups.
 */
export default function PricingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground antialiased">
      {/* Global site navigation bar */}
      <Navbar />

      <main className="flex-grow">
        {/* Reuses dynamic pricing grid layout */}
        <PricingSection />

        {/* FAQ section below pricing cards */}
        <FAQ />

        {/* Call to Action prompt */}
        <CTA />
      </main>

      {/* Global site footer */}
      <Footer />
    </div>
  );
}
