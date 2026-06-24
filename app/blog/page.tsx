"use client";

import React, { useState } from "react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import CTA from "../../components/sections/CTA";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { BookOpen, Calendar, Clock, ArrowRight } from "lucide-react";

/**
 * Definition details representing individual blog post item schemas.
 */
interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  category: "Engineering" | "Design" | "Growth";
  date: string;
  readTime: string;
  gradient: string;
}

// Blog post lists array configurations representing mockup guides
const posts: BlogPost[] = [
  {
    id: 1,
    title: "Optimizing Next.js 15 for Sub-Second Hydration",
    excerpt: "Deep-dive techniques in caching mechanisms, partial pre-rendering, and layout structure optimizations for production web apps.",
    category: "Engineering",
    date: "June 14, 2026",
    readTime: "5 min read",
    gradient: "from-purple-500 to-indigo-500",
  },
  {
    id: 2,
    title: "Designing Interactive Glassmorphism Dashboards",
    excerpt: "How to combine Tailwind's backdrop-blur, HSL custom properties, and border gradients to form visually stunning interfaces.",
    category: "Design",
    date: "June 08, 2026",
    readTime: "4 min read",
    gradient: "from-pink-500 to-rose-500",
  },
  {
    id: 3,
    title: "The SaaS Landing Page Architecture Checklist",
    excerpt: "The exact structures, CTAs, and performance variables that boost subscription signup rates on digital product templates.",
    category: "Growth",
    date: "May 28, 2026",
    readTime: "6 min read",
    gradient: "from-blue-500 to-cyan-500",
  },
];

/**
 * BlogPage Component.
 * Supports categorization filter state togglers, renders post item details,
 * and outputs mock card articles with custom gradient cover frames.
 */
export default function BlogPage() {
  // Category filter state variable
  const [filter, setFilter] = useState<string>("All");

  // Calculates array items based on the active category filter context
  const filteredPosts = filter === "All"
    ? posts
    : posts.filter((p) => p.category === filter);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground antialiased">
      {/* Global site navigation bar */}
      <Navbar />

      <main className="flex-grow">
        {/* Header Introduction Section */}
        <section className="relative overflow-hidden pt-20 pb-12 sm:pt-28">
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(128,128,128,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.02)_1px,transparent_1px)] bg-[size:32px_32px]" />
          
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <span className="inline-flex items-center rounded-full bg-brand/10 px-3.5 py-1 text-xs font-semibold text-brand dark:bg-brand/20">
              Insights & Guides
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-5xl md:text-6xl">
              LaunchKit Blog
            </h1>
            <p className="max-w-2xl mx-auto text-base text-neutral-500 dark:text-neutral-400 sm:text-lg">
              Expert articles on SaaS architecture, user conversion, interface styling, and edge deployment practices.
            </p>
          </div>
        </section>

        {/* Filter Buttons row */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap gap-2.5 justify-center mb-12">
          {["All", "Engineering", "Design", "Growth"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all ${
                filter === cat
                  ? "bg-brand border-brand text-white shadow-glow"
                  : "bg-white/40 dark:bg-neutral-900/40 border-border hover:border-neutral-300 dark:hover:border-neutral-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Posts list grid */}
        <section className="py-8 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-border/40">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => (
              <Card
                key={post.id}
                hoverable={true}
                className="border-border/60 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md flex flex-col justify-between h-full group"
              >
                <div>
                  {/* Styled Mock cover image showing CSS gradient transitions */}
                  <div className={`h-48 rounded-t-card bg-gradient-to-br ${post.gradient} opacity-80 group-hover:opacity-100 transition-all flex items-center justify-center relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-white/5 dark:bg-black/5 backdrop-blur-[1px]" />
                    <BookOpen className="h-10 w-10 text-white/50" />
                  </div>

                  <CardHeader className="p-6 pb-2">
                    <div className="flex justify-between items-center text-[10px] font-bold text-neutral-400">
                      <span className="uppercase tracking-wider text-brand">{post.category}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    </div>

                    <CardTitle className="text-lg font-bold mt-2.5 group-hover:text-brand transition-colors">
                      {post.title}
                    </CardTitle>
                    <CardDescription className="text-xs text-neutral-500 dark:text-neutral-400 mt-2.5 leading-relaxed">
                      {post.excerpt}
                    </CardDescription>
                  </CardHeader>
                </div>

                <CardContent className="p-6 pt-0 mt-4">
                  <hr className="border-border/40 my-3" />
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-neutral-400 font-semibold flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {post.date}
                    </span>
                    
                    <span className="inline-flex items-center gap-1 text-xs text-brand font-bold group-hover:translate-x-1 transition-transform">
                      Read Article <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Footer signup trigger section */}
        <CTA />
      </main>

      {/* Global site footer */}
      <Footer />
    </div>
  );
}
