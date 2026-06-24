"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, TrendingUp, Users, DollarSign, Activity, ChevronRight } from "lucide-react";
import Button from "../ui/Button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../ui/Card";

/**
 * Hero Component.
 * The primary visual showcase for the application. Features:
 * - Dynamic SVG grid layout background with masking.
 * - Staggered entrance animation variants.
 * - Glassmorphism-styled updates badge.
 * - Floating interactive mockup dashboard with responsive widgets.
 * - Animated SVG bar charts showing database queries simulation metrics.
 */
export default function Hero() {
  // Staggers sequential loading of headings, descriptions, and CTA links
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15, // 150ms delay steps
      },
    },
  };

  // Upward slide-in motion profiles for individual hero headers
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1], // Custom cubic-bezier for smooth deceleration
      },
    },
  };

  // Entry transitions configured for the main float dashboard graphic
  const cardVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 1,
        ease: [0.16, 1, 0.3, 1],
        delay: 0.3, // Waits for text animations to settle
      },
    },
  };

  return (
    <section className="relative overflow-hidden bg-background py-24 sm:py-32 md:py-40">
      {/* Background Grid Pattern - Fades out via radial mask near container edges */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(128,128,128,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.05)_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* Decorative Blur Orbs - Colorful backdrops to enhance depth */}
      <div className="absolute inset-0 -z-10 flex items-center justify-center">
        <div className="absolute top-0 left-1/4 h-[400px] w-[400px] rounded-full bg-brand-400/20 blur-[120px] dark:bg-brand-900/10" />
        <div className="absolute top-10 right-1/4 h-[400px] w-[400px] rounded-full bg-accent-400/20 blur-[120px] dark:bg-accent-900/10" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center space-y-8"
        >
          {/* Release Badge (Glassmorphic design) */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 backdrop-blur-md px-4 py-1.5 text-xs font-semibold text-brand hover:bg-brand/10 transition-colors cursor-pointer dark:bg-brand/10"
          >
            <Activity className="h-3.5 w-3.5 animate-pulse" />
            <span>LaunchKit v1.0 is officially live</span>
            <ChevronRight className="h-3 w-3" />
          </motion.div>

          {/* Core App Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-5xl md:text-6xl lg:text-7xl max-w-4xl leading-[1.1]"
          >
            Launch Your SaaS at{" "}
            <span className="bg-primary-gradient bg-clip-text text-transparent">
              Record Speed
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="max-w-2xl text-lg text-neutral-500 dark:text-neutral-400 sm:text-xl leading-relaxed"
          >
            The ultimate production-ready starter kit with dynamic design systems, premium prebuilt modules, and a fully polished responsive interface.
          </motion.p>

          {/* Call to Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto px-4"
          >
            <Link href="/register">
              <Button variant="primary" className="flex gap-2 w-full sm:w-auto px-8 py-3 text-base">
                Start Free Trial <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/pricing">
              <Button variant="secondary" className="flex gap-2 w-full sm:w-auto px-8 py-3 text-base bg-white/50 backdrop-blur-sm border border-border shadow-subtle dark:bg-neutral-900/50 hover:bg-neutral-50/80">
                <Play className="h-4 w-4 fill-current" /> View Pricing
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Floating Mockup Dashboard Panel */}
        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          className="mt-20 sm:mt-28 flex justify-center px-4"
        >
          {/* Continuous floating animation loops infinitely on y-axis */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{
              repeat: Infinity,
              duration: 6,
              ease: "easeInOut",
            }}
            className="w-full max-w-4xl"
          >
            <Card
              overflowHidden={false}
              className="w-full border border-white/20 bg-white/10 dark:bg-neutral-900/10 backdrop-blur-xl shadow-premium relative group"
            >
              
              {/* Radial gradient background highlights shown on card hovers */}
              <div className="absolute -inset-0.5 -z-10 rounded-card bg-primary-gradient opacity-10 blur-xl group-hover:opacity-20 transition duration-1000" />
              
              <CardHeader className="border-b border-white/10 pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-base font-semibold">Project Overview</CardTitle>
                    <CardDescription className="text-xs text-neutral-500 dark:text-neutral-400">Live metrics and user engagement diagnostics</CardDescription>
                  </div>
                  {/* Decorative Mac-like window controls */}
                  <div className="flex gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-neutral-300 dark:bg-neutral-800" />
                    <span className="h-3 w-3 rounded-full bg-neutral-300 dark:bg-neutral-800" />
                    <span className="h-3 w-3 rounded-full bg-neutral-300 dark:bg-neutral-800" />
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="pt-6 space-y-6">
                {/* Dashboard Metrics Grid Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* 1. Total Revenue Widget */}
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="rounded-button bg-white/40 p-4 border border-white/20 dark:bg-neutral-950/20 backdrop-blur-md shadow-subtle cursor-default"
                  >
                    <div className="flex items-center justify-between text-neutral-500 dark:text-neutral-400">
                      <span className="text-xs font-semibold uppercase tracking-wider">Total Revenue</span>
                      <DollarSign className="h-4 w-4 text-brand" />
                    </div>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-2xl font-bold">$48,259</span>
                      <span className="text-xs font-medium text-emerald-500 flex items-center gap-0.5">
                        <TrendingUp className="h-3.5 w-3.5" /> +12%
                      </span>
                    </div>
                  </motion.div>

                  {/* 2. Active Users Widget */}
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="rounded-button bg-white/40 p-4 border border-white/20 dark:bg-neutral-950/20 backdrop-blur-md shadow-subtle cursor-default"
                  >
                    <div className="flex items-center justify-between text-neutral-500 dark:text-neutral-400">
                      <span className="text-xs font-semibold uppercase tracking-wider">Active Users</span>
                      <Users className="h-4 w-4 text-accent" />
                    </div>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-2xl font-bold">3,842</span>
                      <span className="text-xs font-medium text-emerald-500 flex items-center gap-0.5">
                        <TrendingUp className="h-3.5 w-3.5" /> +8.4%
                      </span>
                    </div>
                  </motion.div>

                  {/* 3. Conversion Metric Widget */}
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="rounded-button bg-white/40 p-4 border border-white/20 dark:bg-neutral-950/20 backdrop-blur-md shadow-subtle col-span-1 sm:col-span-1 cursor-default"
                  >
                    <div className="flex items-center justify-between text-neutral-500 dark:text-neutral-400">
                      <span className="text-xs font-semibold uppercase tracking-wider">Conversion</span>
                      <Activity className="h-4 w-4 text-emerald-500" />
                    </div>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-2xl font-bold">2.4%</span>
                      <span className="text-xs font-medium text-emerald-500 flex items-center gap-0.5">
                        <TrendingUp className="h-3.5 w-3.5" /> +4.2%
                      </span>
                    </div>
                  </motion.div>
                </div>

                {/* Dashboard Time-Series Bar Chart Mockup */}
                <div className="rounded-button border border-white/10 bg-white/20 dark:bg-neutral-950/10 backdrop-blur-md p-6">
                  {/* Chart Columns container - loops heights and animates reveal masks */}
                  <div className="h-48 w-full flex items-end justify-between gap-2.5 pt-4">
                    {[45, 60, 50, 75, 90, 65, 85, 100, 70, 80, 95, 120].map((val, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                        {/* Interactive Bar Column */}
                        <div className="w-full relative rounded-t-sm overflow-hidden" style={{ height: `${val}px` }}>
                          <div className="absolute inset-0 bg-primary-gradient opacity-90" />
                          {/* Entry reveal animation: slides mask height downwards */}
                          <motion.div
                            initial={{ height: "100%" }}
                            animate={{ height: "0%" }}
                            transition={{ duration: 1.2, delay: 0.4 + idx * 0.05, ease: "easeInOut" }}
                            className="bg-neutral-200 dark:bg-neutral-800 w-full"
                          />
                        </div>
                        {/* Column X-Axis Labels */}
                        <span className="text-[10px] font-semibold text-neutral-400 dark:text-neutral-500">M{idx + 1}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
