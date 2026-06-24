"use client";

import React from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import PricingCard from "./PricingCard";

// Definition details for subscription tier models
const plans = [
  {
    name: "Starter",
    price: "$0",
    frequency: "/mo",
    description: "Perfect for exploring the platform and launching hobby projects.",
    features: [
      "Up to 3 active projects",
      "Basic diagnostic indicators",
      "Shared edge network resource pool",
      "1 workspace member seat",
    ],
    ctaText: "Get Started",
    isPopular: false,
  },
  {
    name: "Pro",
    price: "$29",
    frequency: "/mo",
    description: "For scaling SaaS businesses requiring high performance and team workspace features.",
    features: [
      "Unlimited active projects",
      "Real-time edge analytics & logs",
      "Priority email support channels",
      "Up to 10 workspace member seats",
      "Custom API token access",
    ],
    ctaText: "Start Free Trial",
    isPopular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    frequency: "",
    description: "For organizations with strict security compliance and custom integration needs.",
    features: [
      "Everything in Pro plan",
      "End-to-end database encryption",
      "Dedicated Slack support manager",
      "Unlimited workspace member seats",
      "SLA service guarantees",
      "Custom webhook integrations",
    ],
    ctaText: "Contact Sales",
    isPopular: false,
  },
];

/**
 * PricingSection Component.
 * Contains subscription tier information config, manages layout animations,
 * and handles CTA button transitions redirecting users to checkout.
 */
export default function PricingSection() {
  const router = useRouter();

  // Animates sequential loading of child pricing cards
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  // Card element slides upwards slightly
  const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="pricing" className="relative bg-neutral-50/50 border-y border-border/40 dark:bg-neutral-900/10 py-24 sm:py-32">
      {/* Background decoration blur */}
      <div className="absolute inset-x-0 bottom-0 -z-10 flex justify-end overflow-hidden pointer-events-none">
        <div className="w-[900px] h-[300px] bg-brand-400/5 rounded-full blur-[140px] dark:bg-brand-900/5" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-16 sm:mb-20 space-y-4">
          <span className="inline-flex items-center rounded-full bg-brand/10 px-3.5 py-1 text-xs font-semibold text-brand dark:bg-brand/20">
            Flexible Pricing
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-4xl md:text-5xl">
            Plans for any scale
          </h2>
          <p className="max-w-2xl mx-auto text-base text-neutral-500 dark:text-neutral-400 sm:text-lg">
            Choose the perfect plan to deploy and manage your application at lightning speeds.
          </p>
        </div>

        {/* 3-Column Pricing Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 items-stretch"
        >
          {plans.map((plan, idx) => (
            <motion.div key={idx} variants={cardVariants} className="h-full">
              <PricingCard
                name={plan.name}
                price={plan.price}
                frequency={plan.frequency}
                description={plan.description}
                features={plan.features}
                ctaText={plan.ctaText}
                isPopular={plan.isPopular}
                // Redirect user to registration signup page
                onCtaClick={() => router.push("/register")}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
