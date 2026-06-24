"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "../ui/Card";
import Button from "../ui/Button";

/**
 * Prop interface contract for individual PricingCard components.
 */
export interface PricingCardProps {
  /** Pricing tier label name (e.g. "Starter", "Pro") */
  name: string;
  /** Formatted cost display representation (e.g., "$19") */
  price: string;
  /** Renewal period notation string (default is "/mo") */
  frequency?: string;
  /** Summary of target users or benefits */
  description: string;
  /** Features included in this tier */
  features: string[];
  /** Label for the subscription call to action button */
  ctaText: string;
  /** If true, adds a prominent popular badge and brand color overlays */
  isPopular?: boolean;
  /** Handler fired when the call to action button is clicked */
  onCtaClick?: () => void;
  /** Optional custom container CSS styling extensions */
  className?: string;
}

/**
 * PricingCard Component.
 * Implements elevation liftoff spring transitions, popular badge indicators,
 * customized bullet icon layouts, and primary/secondary button triggers.
 */
export default function PricingCard({
  name,
  price,
  frequency = "/mo",
  description,
  features,
  ctaText,
  isPopular = false,
  onCtaClick,
  className = "",
}: PricingCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="h-full"
    >
      <Card
        hoverable={false} // Hover logic overridden by parent motion.div wrapper animations
        overflowHidden={false} // Set to false to allow absolute badges to overflow margins
        className={`relative flex flex-col justify-between h-full border transition-all duration-300 ${
          isPopular
            ? "border-brand bg-white/50 dark:bg-neutral-900/50 shadow-glow hover:shadow-premium"
            : "border-border/60 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md hover:border-neutral-300 dark:hover:border-neutral-700"
        } ${className}`}
      >
        {/* Absolute Popular Ribbon Badge */}
        {isPopular && (
          <div className="absolute top-0 right-6 -translate-y-1/2 flex items-center gap-1 rounded-full bg-primary-gradient px-4 py-1 text-xs font-bold text-white shadow-glow">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Popular</span>
          </div>
        )}

        <div>
          {/* Header Panel */}
          <CardHeader className="pt-8 pb-4">
            <CardTitle className="text-xl font-bold tracking-tight">{name}</CardTitle>
            <CardDescription className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
              {description}
            </CardDescription>
          </CardHeader>

          {/* Pricing Info Area */}
          <CardContent className="py-2">
            <div className="flex items-baseline text-neutral-900 dark:text-neutral-50">
              <span className="text-4xl font-extrabold tracking-tight">{price}</span>
              <span className="ml-1 text-sm font-semibold text-neutral-500 dark:text-neutral-400">
                {frequency}
              </span>
            </div>

            {/* Separator */}
            <hr className="my-6 border-border/40" />

            {/* Features list bullet points */}
            <ul className="space-y-4">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  {/* Styled bullet check badge based on popularity context */}
                  <div className={`mt-0.5 rounded-full p-0.5 ${
                    isPopular 
                      ? "bg-brand/10 text-brand dark:bg-brand/25" 
                      : "bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400"
                  }`}>
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </div>
                  <span className="text-sm leading-normal text-neutral-600 dark:text-neutral-300">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </div>

        {/* Action Panel hosting purchase/registration buttons */}
        <CardFooter className="pt-6 pb-8">
          <Button
            variant={isPopular ? "primary" : "secondary"}
            className="w-full"
            onClick={onCtaClick}
          >
            {ctaText}
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
