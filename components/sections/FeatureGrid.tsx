"use client";

import React from "react";
import { motion } from "framer-motion";
import { Zap, Shield, Globe, Sparkles, Users, BarChart3 } from "lucide-react";
import FeatureCard from "./FeatureCard";

// Array structure detailing each featured capability
const features = [
  {
    icon: Zap,
    title: "Lightning Fast Build",
    description: "Build speed that defies gravity. Optimized Next.js 15 compilations with Turbopack for instant development cycles.",
  },
  {
    icon: Shield,
    title: "Secure by Design",
    description: "Enterprise-grade safety guidelines. Built-in mechanisms to encrypt personal data, authenticate API sessions, and handle CORS.",
  },
  {
    icon: Globe,
    title: "Distributed Edge Scale",
    description: "Edge-runtime optimized. Deploy globally on serverless infrastructure with minimal response times and automatic CDNs.",
  },
  {
    icon: Sparkles,
    title: "Dynamic Design System",
    description: "Highly tailorable CSS-first design. Shift typography scales, color palettes, and border radii values instantly.",
  },
  {
    icon: Users,
    title: "Multi-Tenant Workspaces",
    description: "Engineered for organizations. Ready-to-go structures for team invitations, access roles, and shared resource pools.",
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Visual dashboards out of the box. Gain detailed logs on query durations, API throughput, and background worker queues.",
  },
];

/**
 * FeatureGrid Component.
 * Orchestrates staggered slide-up viewport animations for the child features
 * and builds responsive multi-column layouts using CSS grids.
 */
export default function FeatureGrid() {
  // Staggers individual card reveal animations in sequence
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1, // Staggers by 100ms
      },
    },
  };

  // Card slide-up transitions
  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="features" className="relative bg-neutral-50/50 border-y border-border/40 dark:bg-neutral-900/10 py-24 sm:py-32">
      {/* Background highlight glow gradient circle */}
      <div className="absolute inset-x-0 top-0 -z-10 flex justify-center overflow-hidden pointer-events-none">
        <div className="w-[800px] h-[350px] bg-brand-400/10 rounded-full blur-[120px] dark:bg-brand-900/5" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-16 sm:mb-20 space-y-4">
          <span className="inline-flex items-center rounded-full bg-brand/10 px-3.5 py-1 text-xs font-semibold text-brand dark:bg-brand/20">
            Platform Capabilities
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-4xl md:text-5xl">
            Everything you need to launch
          </h2>
          <p className="max-w-2xl mx-auto text-base text-neutral-500 dark:text-neutral-400 sm:text-lg">
            Deploy full SaaS environments loaded with premium developer configurations and design systems built for speed.
          </p>
        </div>

        {/* Staggered Feature Grid Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature, idx) => (
            <motion.div key={idx} variants={cardVariants}>
              <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
