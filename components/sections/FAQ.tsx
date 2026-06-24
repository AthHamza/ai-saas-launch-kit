"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

/**
 * Interface contract for single FAQ details.
 */
interface FAQItem {
  question: string;
  answer: string;
}

// Statically defined FAQ array configuration
const faqs: FAQItem[] = [
  {
    question: "What is LaunchKit?",
    answer: "LaunchKit is a production-ready Next.js 15 starter template packed with standard configurations, custom design systems, type-safe structures, and animated modern landing elements.",
  },
  {
    question: "Does it support Tailwind CSS v4?",
    answer: "Yes! The template is fully integrated with Tailwind CSS v4 using the latest postcss builder tools, enabling rapid utility styling and custom CSS variables.",
  },
  {
    question: "Can I configure custom colors and themes?",
    answer: "Absolutely. The template exposes clean HSL mappings inside globals.css that map directly into tailwind.config.ts, making light/dark branding customisations extremely simple.",
  },
  {
    question: "Is there database or authentication integration?",
    answer: "LaunchKit is a client-first layout template, but it features TypeScript integration helper models, making database ORMs (like Prisma) and authentication libraries (like NextAuth) simple to integrate.",
  },
  {
    question: "Can I use it for commercial projects?",
    answer: "Yes, LaunchKit is licensed for personal and commercial SaaS products. You are free to build, deploy, and scale your startup with no royalties.",
  },
];

/**
 * Prop interface contract for individual Accordion dropdowns.
 */
interface AccordionItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

/**
 * Collapsible Accordion Element.
 * Controls heights dynamically via framer-motion, rotates icons,
 * and configures accessibility values (`aria-expanded`).
 */
function AccordionItem({ question, answer, isOpen, onToggle }: AccordionItemProps) {
  return (
    <div className="border-b border-border/40 last:border-b-0">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between py-5 text-left font-semibold text-neutral-900 dark:text-neutral-50 transition-colors duration-200 hover:text-brand"
        aria-expanded={isOpen}
      >
        <span className="text-base sm:text-lg">{question}</span>
        {/* Animated Chevron Indicator - Rotates 180deg when open */}
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
          className="ml-4 shrink-0 text-neutral-400"
        >
          <ChevronDown className="h-5 w-5" />
        </motion.span>
      </button>
      
      {/* Dynamic Drawer Height Animation using AnimatePresence */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pb-5 pr-6 text-sm sm:text-base leading-relaxed text-neutral-500 dark:text-neutral-400">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * FAQ (Frequently Asked Questions) Section Component.
 * Contains list of questions and accordion toggler wrapper state.
 */
export default function FAQ() {
  // Index value matching active open question drawer, or null if all closed
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  /**
   * Toggles the accordion drawer index.
   */
  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative bg-background py-24 sm:py-32">
      {/* Background decoration blur glow */}
      <div className="absolute inset-y-0 left-0 -z-10 flex justify-start overflow-hidden pointer-events-none">
        <div className="w-[400px] h-[400px] bg-brand-400/5 rounded-full blur-[120px] dark:bg-brand-900/5" />
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-16 sm:mb-20 space-y-4">
          <span className="inline-flex items-center rounded-full bg-brand/10 px-3.5 py-1 text-xs font-semibold text-brand dark:bg-brand/20">
            Support
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-4xl md:text-5xl">
            Frequently asked questions
          </h2>
          <p className="max-w-2xl mx-auto text-base text-neutral-500 dark:text-neutral-400 sm:text-lg">
            Have questions about LaunchKit? Find quick answers regarding features, styling options, and licensing.
          </p>
        </div>

        {/* Accordion Component Container Grid */}
        <div className="rounded-card border border-border/60 bg-white/30 dark:bg-neutral-900/30 backdrop-blur-md px-6 sm:px-10 py-2 shadow-subtle">
          {faqs.map((faq, idx) => (
            <AccordionItem
              key={idx}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === idx}
              onToggle={() => handleToggle(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
