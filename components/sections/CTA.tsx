"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Button from "../ui/Button";

/**
 * CTA (Call To Action) Section Component.
 * Implements entry viewport slide-ins via Framer Motion, internal SVG grid overlays,
 * absolute gradient backdrop glows, and glowing UI launch triggers.
 */
export default function CTA() {
  // Motion variations for smooth entry fade-in
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.98 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="cta" className="relative bg-background py-24 sm:py-32">
      {/* Background radial glow blur filter to enhance aesthetic depth */}
      <div className="absolute inset-0 -z-10 flex items-center justify-center pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[350px] w-[500px] rounded-full bg-brand-500/10 blur-[120px] dark:bg-brand-900/5" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative rounded-card overflow-hidden border border-white/10 bg-neutral-900 px-6 py-20 text-center shadow-premium sm:px-16 sm:py-28 dark:bg-neutral-950"
        >
          {/* Subtle internal grid matrix mask for design texture */}
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:radial-gradient(ellipse_60%_70%_at_50%_50%,#000_60%,transparent_100%)]" />

          {/* Color Gradient Splash circles behind CTA content */}
          <div className="absolute -left-20 -top-20 h-40 w-40 rounded-full bg-brand/20 blur-2xl pointer-events-none" />
          <div className="absolute -right-20 -bottom-20 h-40 w-40 rounded-full bg-accent/20 blur-2xl pointer-events-none" />

          <div className="mx-auto max-w-2xl space-y-6 relative z-10">
            {/* Pulsing Sparkle visual anchor */}
            <div className="flex justify-center">
              <div className="inline-flex rounded-full bg-white/10 p-2 text-brand">
                <Sparkles className="h-5 w-5 text-accent animate-pulse" />
              </div>
            </div>

            {/* Headline */}
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl leading-[1.15]">
              Ready to launch your next SaaS project?
            </h2>

            {/* Description */}
            <p className="mx-auto max-w-lg text-base text-neutral-300 sm:text-lg leading-relaxed">
              Start building immediately with our production-ready starter kit. Ship faster, write clean code, and impress your users.
            </p>

            {/* Action Button */}
            <div className="mt-8 flex justify-center">
              <Link href="/register">
                <Button variant="primary" className="flex gap-2 bg-white text-neutral-900 hover:bg-neutral-100 shadow-glow hover:shadow-glow-accent px-8 py-3.5 text-base">
                  Get Started For Free <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
