"use client";

import React, { useState } from "react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import CTA from "../../components/sections/CTA";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { ThumbsUp, Calendar, ArrowRight, Star } from "lucide-react";

/**
 * Definition details representing product features roadmap items.
 */
interface RoadmapItem {
  id: number;
  title: string;
  description: string;
  category: "Analytics" | "Integrations" | "Security" | "Performance";
  votes: number;
  eta?: string;
  isPopular?: boolean;
}

// Columns lists configurations detailing each release lifecycle column
const columns = [
  {
    id: "consideration",
    title: "Under Consideration",
    description: "Features we are actively researching and detailing.",
    items: [
      {
        id: 1,
        title: "Multi-Region Edge Deployments",
        description: "Deploy serverless nodes closer to users automatically for sub-50ms global latency.",
        category: "Performance",
        votes: 124,
      },
      {
        id: 2,
        title: "Stripe Subscriptions Webhook Sync",
        description: "Pre-integrated billing event flows to manage subscriptions out-of-the-box.",
        category: "Integrations",
        votes: 89,
      },
      {
        id: 3,
        title: "Audit Log Streaming",
        description: "Stream security and administrative logs directly to compliance endpoints.",
        category: "Security",
        votes: 43,
      },
    ] as RoadmapItem[],
  },
  {
    id: "development",
    title: "In Development",
    description: "Features actively being coded, tested, and polished.",
    items: [
      {
        id: 4,
        title: "Automated SEO Optimizer",
        description: "Generate and validate meta descriptions, structured data, and keyword scores automatically.",
        category: "Analytics",
        votes: 215,
        eta: "Q3 2026",
        isPopular: true,
      },
      {
        id: 5,
        title: "PostgreSQL Database Branching",
        description: "Instantly spin up isolated SQL databases for developer environments.",
        category: "Integrations",
        votes: 156,
        eta: "Q3 2026",
      },
    ] as RoadmapItem[],
  },
  {
    id: "released",
    title: "Released",
    description: "Features shipped and live in the template workspace.",
    items: [
      {
        id: 6,
        title: "Next.js 15 Support",
        description: "Full compatibility with App Router, Server Actions, and rendering optimizers.",
        category: "Performance",
        votes: 310,
        eta: "Released",
      },
      {
        id: 7,
        title: "Dark Mode Tailwind Config",
        description: "Complete dark theme system using CSS custom properties with automatic system toggle.",
        category: "Performance",
        votes: 278,
        eta: "Released",
      },
    ] as RoadmapItem[],
  },
];

/**
 * RoadmapPage Component.
 * Implements interactive boards (consideration, development, released),
 * manages feature request upvotes states, and maps specific custom tag colors.
 */
export default function RoadmapPage() {
  // Features list column cards states
  const [itemsList, setItemsList] = useState(columns);

  /**
   * Action handler adding a vote to a roadmap feature item.
   */
  const handleVote = (colIdx: number, itemIdx: number) => {
    const updated = [...itemsList];
    updated[colIdx].items[itemIdx].votes += 1;
    setItemsList(updated);
  };

  /**
   * Helper mapping categories to matching visual CSS class badges.
   */
  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case "Performance": return "bg-blue-500/10 text-blue-500";
      case "Integrations": return "bg-purple-500/10 text-purple-500";
      case "Security": return "bg-red-500/10 text-red-500";
      case "Analytics": return "bg-emerald-500/10 text-emerald-500";
      default: return "bg-neutral-500/10 text-neutral-500";
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground antialiased">
      {/* Global site navigation bar */}
      <Navbar />

      <main className="flex-grow">
        {/* Header Introduction Section */}
        <section className="relative overflow-hidden pt-20 pb-12 sm:pt-28 border-b border-border/40">
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(128,128,128,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.02)_1px,transparent_1px)] bg-[size:32px_32px]" />
          
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <span className="inline-flex items-center rounded-full bg-brand/10 px-3.5 py-1 text-xs font-semibold text-brand dark:bg-brand/20">
              Product Roadmap
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-5xl md:text-6xl">
              Future of LaunchKit
            </h1>
            <p className="max-w-2xl mx-auto text-base text-neutral-500 dark:text-neutral-400 sm:text-lg">
              Follow our feature journey, vote on upcoming features, and request changes.
            </p>
          </div>
        </section>

        {/* Board grid columns block */}
        <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 items-start">
            {itemsList.map((column, colIdx) => (
              <div key={column.id} className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-50 flex items-center justify-between">
                    <span>{column.title}</span>
                    <span className="text-xs bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400 px-2 py-0.5 rounded-full font-medium">
                      {column.items.length}
                    </span>
                  </h2>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                    {column.description}
                  </p>
                </div>

                {/* Cards columns list */}
                <div className="space-y-4">
                  {column.items.map((item, itemIdx) => (
                    <Card
                      key={item.id}
                      hoverable={true}
                      overflowHidden={false} // Set to false to allow ribbons overflows
                      className={`relative border border-border/60 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md transition-all ${
                        item.isPopular ? "ring-1 ring-brand/50 border-brand/50 bg-brand-50/5 dark:bg-brand-900/5 shadow-glow" : ""
                      }`}
                    >
                      {/* Ribbon badge shown on high demand cards */}
                      {item.isPopular && (
                        <div className="absolute top-0 right-4 -translate-y-1/2 flex items-center gap-1 rounded-full bg-brand px-2.5 py-0.5 text-[10px] font-bold text-white shadow-glow">
                          <Star className="h-3 w-3 fill-current" />
                          <span>High Demand</span>
                        </div>
                      )}

                      <CardHeader className="p-5 pb-3">
                        <div className="flex justify-between items-start gap-2">
                          <span className={`text-[10px] font-bold uppercase tracking-wider rounded-full px-2 py-0.5 ${getCategoryColor(item.category)}`}>
                            {item.category}
                          </span>
                          {item.eta && (
                            <span className="text-[10px] font-semibold text-neutral-400 flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {item.eta}
                            </span>
                          )}
                        </div>
                        <CardTitle className="text-base font-semibold mt-2.5">
                          {item.title}
                        </CardTitle>
                        <CardDescription className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                          {item.description}
                        </CardDescription>
                      </CardHeader>

                      {/* Vote interactive trigger bottom panel */}
                      <CardContent className="p-5 pt-0">
                        <hr className="border-border/40 my-3" />
                        <div className="flex justify-between items-center">
                          <button
                            onClick={() => handleVote(colIdx, itemIdx)}
                            className="inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-brand dark:text-neutral-400 dark:hover:text-brand transition-colors bg-neutral-100/50 hover:bg-brand/10 dark:bg-neutral-800/50 dark:hover:bg-brand/20 px-3 py-1.5 rounded-button font-semibold"
                          >
                            <ThumbsUp className="h-3.5 w-3.5" />
                            <span>Upvote ({item.votes})</span>
                          </button>
                          
                          {column.id !== "released" && (
                            <span className="text-[10px] font-medium text-neutral-400">
                              Active vote
                            </span>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action prompt */}
        <CTA />
      </main>

      {/* Global site footer */}
      <Footer />
    </div>
  );
}
