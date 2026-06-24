import React from "react";
import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero";
import FeatureGrid from "../components/sections/FeatureGrid";
import Testimonials from "../components/sections/Testimonials";
import PricingSection from "../components/sections/PricingSection";
import FAQ from "../components/sections/FAQ";
import CTA from "../components/sections/CTA";
import Footer from "../components/layout/Footer";

/**
 * Main Home Page Component.
 * Assembles layout frames (Navbar, Footer) and all landing sections
 * to compose the primary homepage screen.
 */
export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground antialiased">
      {/* Navigation header bar */}
      <Navbar />

      {/* Main landing content grids */}
      <main className="flex-grow">
        {/* Hero Section with animated product displays */}
        <Hero />

        {/* Feature Grid listing benefit highlights */}
        <FeatureGrid />

        {/* Testimonials showing social reviews proof */}
        <Testimonials />

        {/* Flexible pricing options and toggles */}
        <PricingSection />

        {/* Frequently Asked Questions accordion lists */}
        <FAQ />

        {/* Lower registration prompt trigger card */}
        <CTA />
      </main>

      {/* Global site map footer */}
      <Footer />
    </div>
  );
}
