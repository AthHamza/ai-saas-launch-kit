"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Card, CardContent } from "../ui/Card";

/**
 * Interface representing details for a single testimonial feedback.
 */
interface TestimonialItem {
  quote: string;
  name: string;
  position: string;
  initials: string;
  gradient: string;
}

// Testimonials data array config
const testimonials: TestimonialItem[] = [
  {
    quote: "LaunchKit saved us weeks of boilerplate code. The custom design system and TypeScript safety made adding new features a breeze.",
    name: "Sarah Jenkins",
    position: "CEO at StackFlow",
    initials: "SJ",
    gradient: "from-violet-500 to-indigo-500",
  },
  {
    quote: "The animations are incredibly smooth and the dark mode integrations are flawless. It is easily the best SaaS starter kit we have used.",
    name: "David Chen",
    position: "Lead Engineer at Voxel",
    initials: "DC",
    gradient: "from-rose-500 to-accent-500",
  },
  {
    quote: "Deploying our product became effortless. With LaunchKit, our landing page performance score went from 60 to 98 out of the box.",
    name: "Elena Rostova",
    position: "Founder at Bloom Tech",
    initials: "ER",
    gradient: "from-emerald-500 to-teal-500",
  },
];

/**
 * Testimonials Section Component.
 * Displays styled grids of reviews from users, handles viewport reveals,
 * and formats custom color avatar icons representing developers/founders.
 */
export default function Testimonials() {
  // Configures entry sequence staggered steps
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  // Card slide-up settings
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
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
    <section id="testimonials" className="relative bg-background py-24 sm:py-32">
      {/* Background blurs */}
      <div className="absolute inset-y-0 right-0 -z-10 flex justify-end overflow-hidden pointer-events-none">
        <div className="w-[500px] h-[500px] bg-accent-400/10 rounded-full blur-[150px] dark:bg-accent-900/5" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-16 sm:mb-20 space-y-4">
          <span className="inline-flex items-center rounded-full bg-brand/10 px-3.5 py-1 text-xs font-semibold text-brand dark:bg-brand/20">
            Social Proof
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-4xl md:text-5xl">
            Loved by founders worldwide
          </h2>
          <p className="max-w-2xl mx-auto text-base text-neutral-500 dark:text-neutral-400 sm:text-lg">
            See how startups are leveraging our workspace structures to accelerate development and design.
          </p>
        </div>

        {/* Staggered Grid Layout Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 gap-8 md:grid-cols-3"
        >
          {testimonials.map((item, idx) => (
            <motion.div 
              key={idx} 
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <Card 
                hoverable={false} // Hover overrides handled by parent motion wrappers
                className="h-full border border-border/60 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md hover:border-brand/30 hover:shadow-glow transition-all duration-300"
              >
                <CardContent className="p-8 flex flex-col justify-between h-full space-y-6">
                  <div className="space-y-4">
                    {/* Golden Stars Rating (Static 5-star grid) */}
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    {/* User Quote */}
                    <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300 italic">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  {/* Profile Info Row */}
                  <div className="flex items-center gap-3">
                    {/* Dynamic colored avatar circles showing initials */}
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr ${item.gradient} text-sm font-bold text-white shadow-subtle`}>
                      {item.initials}
                    </div>
                    <div className="overflow-hidden">
                      <h4 className="text-sm font-bold tracking-tight text-neutral-900 dark:text-neutral-50 truncate">
                        {item.name}
                      </h4>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
                        {item.position}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
