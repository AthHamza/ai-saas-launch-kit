import React from "react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import CTA from "../../components/sections/CTA";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../../components/ui/Card";
import { GitCommit, Tag, Calendar, BadgeAlert, Sparkles, CheckCircle2 } from "lucide-react";

/**
 * Definition details representing single changelog version item schemas.
 */
interface LogEntry {
  version: string;
  date: string;
  title: string;
  description: string;
  changes: {
    type: "added" | "improved" | "fixed";
    text: string;
  }[];
}

// Changelog data lists configurations detailing product updates history
const changelogData: LogEntry[] = [
  {
    version: "v1.0.0",
    date: "June 16, 2026",
    title: "Official Commercial Launch",
    description: "LaunchKit is officially live. This version contains the complete initial design framework, premium modules, responsive layouts, and production configurations.",
    changes: [
      { type: "added", text: "Added dedicated routes and layouts for /login, /register, /about, /contact, /pricing, /roadmap, /changelog, /docs, /careers, and /blog." },
      { type: "added", text: "Created clean, modern PostCSS CommonJS configuration to resolve Tailwind compiler hooks." },
      { type: "improved", text: "Redesigned card overflow behavior (introduced overflowHidden prop) to support absolute elements like badging." },
      { type: "improved", text: "Updated layout.tsx root rendering with suppressHydrationWarning to bypass dev-overlay class mismatches." },
      { type: "fixed", text: "Fixed mobile Navbar layout toggles rendering viewport alignment issues on mobile devices." },
    ],
  },
  {
    version: "v0.9.0",
    date: "June 02, 2026",
    title: "Beta Preview Release",
    description: "Initial release containing essential landing page layout elements, dark theme hooks, pricing grids, and mock analytics widgets.",
    changes: [
      { type: "added", text: "Added mock interactive analytics charts using framer-motion scaling." },
      { type: "added", text: "Configured responsive Navbar layouts with mobile toggle dropdown states." },
      { type: "improved", text: "Tailored brand and accent Tailwind theme spacing and radius settings." },
      { type: "fixed", text: "Fixed text wrapping overflows on smaller phone screens." },
    ],
  },
];

/**
 * ChangelogPage Component.
 * Implements vertical timeline layouts, color-coded change tags (added, improved, fixed),
 * and dynamic styling evaluations.
 */
export default function ChangelogPage() {
  /**
   * Helper function mapping specific change types to matching CSS colors.
   */
  const getBadgeStyle = (type: string) => {
    switch (type) {
      case "added": return "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20";
      case "improved": return "bg-blue-500/10 text-blue-500 border border-blue-500/20";
      case "fixed": return "bg-red-500/10 text-red-500 border border-red-500/20";
      default: return "bg-neutral-500/10 text-neutral-500 border border-neutral-500/20";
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
              Product Updates
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-5xl md:text-6xl">
              Changelog
            </h1>
            <p className="max-w-2xl mx-auto text-base text-neutral-500 dark:text-neutral-400 sm:text-lg">
              New features, improvements, and bug fixes shipped in our commercial releases.
            </p>
          </div>
        </section>

        {/* Timeline representation section */}
        <section className="py-16 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative border-l border-border/60 pl-8 ml-4 sm:ml-6 space-y-12 sm:space-y-16">
            {changelogData.map((log) => (
              <div key={log.version} className="relative group">
                {/* Timeline dot element with relative highlight styling */}
                <div className="absolute -left-[41px] top-1 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-white dark:bg-neutral-900 text-neutral-400 group-hover:text-brand group-hover:border-brand transition-colors duration-300">
                  <GitCommit className="h-3.5 w-3.5" />
                </div>

                <div className="space-y-4">
                  {/* Title & Version information */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1 text-xs font-extrabold text-brand bg-brand/10 dark:bg-brand/20 rounded-full px-3 py-1">
                        <Tag className="h-3 w-3" />
                        {log.version}
                      </span>
                      <h2 className="text-xl font-bold text-neutral-900 dark:text-neutral-50">
                        {log.title}
                      </h2>
                    </div>
                    <span className="text-xs font-semibold text-neutral-400 flex items-center gap-1.5 sm:text-right">
                      <Calendar className="h-3.5 w-3.5" />
                      {log.date}
                    </span>
                  </div>

                  {/* Summary of release */}
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    {log.description}
                  </p>

                  {/* Changes List container box */}
                  <Card hoverable={false} className="border-border/60 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md">
                    <CardContent className="p-6">
                      <ul className="space-y-4">
                        {log.changes.map((change, index) => (
                          <li key={index} className="flex items-start gap-4">
                            {/* Color coded label badge */}
                            <span className={`text-[10px] font-extrabold uppercase tracking-wider rounded px-2 py-0.5 mt-0.5 whitespace-nowrap ${getBadgeStyle(change.type)}`}>
                              {change.type}
                            </span>
                            <span className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                              {change.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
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
