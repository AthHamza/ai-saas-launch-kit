"use client";

import React, { useState } from "react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../../components/ui/Card";
import { ChevronRight, FileText, Code, CheckCircle, Terminal, Info } from "lucide-react";

/**
 * Definition details representing documentation topics.
 */
interface GuideTopic {
  id: string;
  title: string;
  category: "Getting Started" | "Customization" | "Deployment";
}

// Config lists for topic directories in sidebar
const topics: GuideTopic[] = [
  { id: "intro", title: "Introduction", category: "Getting Started" },
  { id: "setup", title: "Installation & Setup", category: "Getting Started" },
  { id: "styles", title: "Theme & Styles", category: "Customization" },
  { id: "components", title: "UI Components Guide", category: "Customization" },
  { id: "deploy", title: "Production Deployment", category: "Deployment" },
];

/**
 * DocsPage Component.
 * Implements sidebar topic category lists, maps active page views,
 * outputs installation commands lists, styling tutorials, and layout guidelines.
 */
export default function DocsPage() {
  // Navigation active topic section
  const [activeTopic, setActiveTopic] = useState<string>("intro");

  // Category tags grouping list
  const categories = ["Getting Started", "Customization", "Deployment"] as const;

  /**
   * Layout router choosing views based on the activeTopic state context.
   */
  const renderContent = () => {
    switch (activeTopic) {
      case "intro":
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-4xl">
              Welcome to LaunchKit
            </h1>
            <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed">
              LaunchKit is a premium commercial-grade SaaS template built using Next.js 15, React 19, and Tailwind CSS v3. It comes with full TypeScript type safety, clean modular layouts, custom dark theme setups, and reusable dashboard widgets.
            </p>

            {/* Platform Prerequisite Information Alerts */}
            <div className="rounded-button bg-brand/5 border border-brand/10 p-4 flex gap-3.5 items-start">
              <Info className="h-5 w-5 text-brand mt-0.5 flex-shrink-0" />
              <div className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                <strong className="text-neutral-900 dark:text-neutral-200">System Prerequisites:</strong> Ensure you have Node.js 18.0.0 or higher installed, and PowerShell script execution set up for developer environments.
              </div>
            </div>

            {/* Architecture Highlights Bullets */}
            <div className="space-y-3">
              <h2 className="text-lg font-bold">Key Architectural Highlights</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "App Router Page Hierarchy",
                  "Modular React Server Components",
                  "CommonJS PostCSS Engine",
                  "Custom HSL Custom Tokens",
                  "Aesthetic Glassmorphism",
                  "Framer Motion Micro-animations",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs font-semibold text-neutral-600 dark:text-neutral-300">
                    <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );

      case "setup":
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-4xl">
              Installation & Setup
            </h1>
            <p className="text-neutral-500 dark:text-neutral-400">
              Follow these simple commands to initialize your environment and start the development engine.
            </p>

            {/* Terminal blocks showing commands */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold">1. Install Dependencies</h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Run npm install in the project root to fetch node modules.
              </p>
              <div className="rounded-button bg-neutral-900 text-white p-4 font-mono text-xs overflow-x-auto relative group">
                <span className="text-neutral-500 select-none">$ </span>npm install
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-lg font-bold">2. Run Development server</h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Launch the local compiler engine.
              </p>
              <div className="rounded-button bg-neutral-900 text-white p-4 font-mono text-xs overflow-x-auto relative group">
                <span className="text-neutral-500 select-none">$ </span>npm run dev
              </div>
            </div>

            {/* Terminal hint details */}
            <div className="rounded-button bg-neutral-50 dark:bg-neutral-900 border border-border p-4 flex gap-3.5">
              <Terminal className="h-5 w-5 text-neutral-500 mt-0.5 flex-shrink-0" />
              <div className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                By default, Next.js starts the development workspace at <a href="http://localhost:3000" className="text-brand font-semibold hover:underline">http://localhost:3000</a>. If port 3000 is occupied, it automatically shifts to port 3001.
              </div>
            </div>
          </div>
        );

      case "styles":
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-4xl">
              Theme & Styles
            </h1>
            <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed">
              LaunchKit utilizes a flexible styling system combining Tailwind utility classes with CSS Custom Properties (variables) defined inside `app/globals.css`.
            </p>

            {/* HSL Variables Reference Table Grid */}
            <div className="space-y-3">
              <h2 className="text-lg font-bold">Theme HSL Variables Reference</h2>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-border/60 text-xs border border-border/40 rounded-button">
                  <thead className="bg-neutral-100/50 dark:bg-neutral-800/50 font-bold">
                    <tr>
                      <th className="px-4 py-2 text-left">CSS Variable</th>
                      <th className="px-4 py-2 text-left">Default Value (Light)</th>
                      <th className="px-4 py-2 text-left">Default Value (Dark)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40 font-medium">
                    <tr>
                      <td className="px-4 py-2 font-mono text-[10px] text-neutral-500">--background</td>
                      <td className="px-4 py-2">210 40% 98% (Light Gray)</td>
                      <td className="px-4 py-2">222.2 84% 4.9% (Dark Slate)</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 font-mono text-[10px] text-neutral-500">--brand-500</td>
                      <td className="px-4 py-2">250 84% 54% (Primary Violet)</td>
                      <td className="px-4 py-2">Same (Primary Violet)</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 font-mono text-[10px] text-neutral-500">--accent-500</td>
                      <td className="px-4 py-2">343 84% 53% (Rose Accent)</td>
                      <td className="px-4 py-2">Same (Rose Accent)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Tailwind utility sample rendering */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold">Applying Utility Gradients</h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                You can combine custom brand and accent variables easily in tags:
              </p>
              <div className="rounded-button bg-neutral-900 text-white p-4 font-mono text-xs overflow-x-auto">
                <span className="text-purple-400">&lt;div</span> <span className="text-blue-400">className</span>=<span className="text-emerald-400">"bg-primary-gradient text-transparent bg-clip-text"</span><span className="text-purple-400">&gt;</span><br />
                &nbsp;&nbsp;LaunchKit<br />
                <span className="text-purple-400">&lt;/div&gt;</span>
              </div>
            </div>
          </div>
        );

      case "components":
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-4xl">
              UI Components Guide
            </h1>
            <p className="text-neutral-500 dark:text-neutral-400">
              The project comes pre-bundled with lightweight, responsive UI components located under `components/ui`.
            </p>

            {/* UI Code Snippet Guides */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold">Button Component</h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Supports variants (primary, secondary, ghost) and loading flags.
              </p>
              <div className="rounded-button bg-neutral-900 text-white p-4 font-mono text-xs overflow-x-auto">
                <span className="text-neutral-500">// Usage example:</span><br />
                <span className="text-purple-400">import</span> Button <span className="text-purple-400">from</span> <span className="text-emerald-400">"../ui/Button"</span>;<br /><br />
                <span className="text-purple-400">&lt;Button</span> <span className="text-blue-400">variant</span>=<span className="text-emerald-400">"primary"</span> <span className="text-blue-400">isLoading</span>=<span className="text-emerald-400">&#123;false&#125;</span><span className="text-purple-400">&gt;</span><br />
                &nbsp;&nbsp;Get Started<br />
                <span className="text-purple-400">&lt;/Button&gt;</span>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-lg font-bold">Card Component</h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Supports glassmorphism look, hover translations, and customizable overflow controls.
              </p>
              <div className="rounded-button bg-neutral-900 text-white p-4 font-mono text-xs overflow-x-auto">
                <span className="text-neutral-500">// Usage example:</span><br />
                <span className="text-purple-400">&lt;Card</span> <span className="text-blue-400">hoverable</span>=<span className="text-emerald-400">&#123;true&#125;</span> <span className="text-blue-400">overflowHidden</span>=<span className="text-emerald-400">&#123;false&#125;</span><span className="text-purple-400">&gt;</span><br />
                &nbsp;&nbsp;<span className="text-purple-400">&lt;CardHeader&gt;</span>Card Header Title<span className="text-purple-400">&lt;/CardHeader&gt;</span><br />
                &nbsp;&nbsp;<span className="text-purple-400">&lt;CardContent&gt;</span>Card Content Body<span className="text-purple-400">&lt;/CardContent&gt;</span><br />
                <span className="text-purple-400">&lt;/Card&gt;</span>
              </div>
            </div>
          </div>
        );

      case "deploy":
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-4xl">
              Production Deployment
            </h1>
            <p className="text-neutral-500 dark:text-neutral-400">
              Easily package and bundle the project for sub-second load times globally.
            </p>

            <div className="space-y-4">
              <h2 className="text-lg font-bold">1. Build Application Bundle</h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Compile production build:
              </p>
              <div className="rounded-button bg-neutral-900 text-white p-4 font-mono text-xs overflow-x-auto">
                <span className="text-neutral-500 select-none">$ </span>npm run build
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-lg font-bold">2. Run Production Server</h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Start built application:
              </p>
              <div className="rounded-button bg-neutral-900 text-white p-4 font-mono text-xs overflow-x-auto">
                <span className="text-neutral-500 select-none">$ </span>npm run start
              </div>
            </div>

            {/* Hosting platforms summary */}
            <div className="space-y-3">
              <h2 className="text-lg font-bold">Hosting Compatibility</h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Since this is a standardized Next.js App Router workspace, you can deploy it directly with zero configurations to:
              </p>
              <ul className="space-y-2.5">
                {[
                  "Vercel (Fully Integrated Edge Functions & Assets)",
                  "Netlify (Next.js Runtime Adaptors)",
                  "AWS Amplify / Docker Containers (Self-Hosted Node instances)",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs font-semibold text-neutral-600 dark:text-neutral-300">
                    <CheckCircle className="h-4 w-4 text-brand flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground antialiased">
      {/* Global site navigation bar */}
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 items-start">
          {/* Docs Navigation Sidebar Columns */}
          <div className="space-y-8 lg:sticky lg:top-24 lg:col-span-1">
            {categories.map((cat) => (
              <div key={cat} className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                  {cat}
                </h3>
                <ul className="space-y-1.5 border-l border-border/40 pl-3">
                  {topics
                    .filter((t) => t.category === cat)
                    .map((t) => (
                      <li key={t.id}>
                        <button
                          onClick={() => setActiveTopic(t.id)}
                          className={`text-xs font-semibold flex w-full items-center justify-between py-1.5 transition-colors ${
                            activeTopic === t.id
                              ? "text-brand"
                              : "text-neutral-500 hover:text-brand"
                          }`}
                        >
                          <span>{t.title}</span>
                          {activeTopic === t.id && <ChevronRight className="h-3.5 w-3.5" />}
                        </button>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Docs Main Content Panel (Glass card styling) */}
          <div className="lg:col-span-3 border border-border/60 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md rounded-card p-6 sm:p-10 shadow-premium">
            {renderContent()}
          </div>
        </div>
      </main>

      {/* Global site footer */}
      <Footer />
    </div>
  );
}
