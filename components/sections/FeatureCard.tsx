"use client";

import React from "react";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "../ui/Card";

/**
 * Prop interface configuration for the FeatureCard details.
 */
export interface FeatureCardProps {
  /** Lucide Icon class mapping representing the feature graphically */
  icon: LucideIcon;
  /** Primary label identifying the benefit or feature */
  title: string;
  /** Description details explaining what the feature executes */
  description: string;
  /** Optional custom container CSS styling extensions */
  className?: string;
}

/**
 * FeatureCard Component.
 * Supports spring transform lift interactions on hover, rotated icons,
 * dynamic glass backdrops, and active color highlights.
 */
export default function FeatureCard({
  icon: Icon,
  title,
  description,
  className = "",
}: FeatureCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="h-full"
    >
      <Card
        hoverable={false} // Hover logic overridden by parent motion.div wrapper animations
        className={`group h-full border border-border/60 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md hover:border-brand/40 hover:shadow-glow transition-all duration-300 ${className}`}
      >
        <CardContent className="p-8 flex flex-col h-full space-y-4">
          {/* Icon visual container - Rotates slightly when hover triggers */}
          <div className="flex">
            <motion.div
              whileHover={{ rotate: 12, scale: 1.1 }}
              className="inline-flex items-center justify-center rounded-button bg-brand/10 p-3 text-brand dark:bg-brand/25 transition-colors duration-300 group-hover:bg-brand group-hover:text-white"
            >
              <Icon className="h-6 w-6" />
            </motion.div>
          </div>

          {/* Text Details Area */}
          <div className="flex-1 space-y-2">
            <h3 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 group-hover:text-brand transition-colors duration-300">
              {title}
            </h3>
            <p className="text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
              {description}
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
