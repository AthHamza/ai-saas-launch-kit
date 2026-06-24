"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  Sparkles, Sun, Moon, Cpu, BarChart3, Key, Settings, 
  LogOut, Play, Copy, Check, ShieldAlert, Plus, Trash2, Globe, Server, RefreshCw,
  Menu, X
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "../../components/ui/Card";
import { Input } from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import StripeModal from "../../components/ui/StripeModal";

/**
 * Interface representing single generated/active API credentials item structures.
 */
interface ApiKey {
  id: string;
  name: string;
  secret: string;
  created: string;
}

/**
 * DashboardPage Component.
 * The primary authenticated client dashboard area. Manages:
 * - Tab switching state controls (Playground, Analytics, Credentials, Settings).
 * - Client hydration safety guards.
 * - Synced localStorage states (workspace configuration and credentials logs).
 * - Simulated prompt-driven streaming code generator widgets.
 * - Dynamic SVG analytics timelines.
 * - API credential generator listings with deletion handles.
 * - Theme settings triggers.
 */
export default function DashboardPage() {
  const router = useRouter();
  
  // Navigation active tab context state
  const [activeTab, setActiveTab] = useState<"playground" | "analytics" | "keys" | "settings">("playground");
  
  // Local appearance theme preference setting
  const [theme, setTheme] = useState<"light" | "dark">("light");
  
  // Flag indicating client mount complete to prevent hydration mismatches
  const [isMounted, setIsMounted] = useState(false);
  
  // Side-drawer slide-out toggle context for mobile screens
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Checkout Modal status and transaction contexts
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutPlan, setCheckoutPlan] = useState("");
  const [checkoutPrice, setCheckoutPrice] = useState("");

  // Code Playground values and mock streaming loaders
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedCode, setGeneratedCode] = useState("");
  const [isCopied, setIsCopied] = useState(false);
  
  // Active API keys configurations list
  const [keysList, setKeysList] = useState<ApiKey[]>([
    { id: "1", name: "Production Key", secret: "sk_live_51H...7e9a", created: "2026-06-01" },
    { id: "2", name: "Dev Test Key", secret: "sk_test_51H...3b1d", created: "2026-06-10" }
  ]);
  const [newKeyName, setNewKeyName] = useState("");
  const [generatedNewKey, setGeneratedNewKey] = useState<string | null>(null);

  // Settings form input state bindings
  const [workspaceName, setWorkspaceName] = useState("Acme Labs");
  const [planType, setPlanType] = useState("Pro");
  
  // Set mount flag on initial render
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Theme Sync on Mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    const initialTheme = savedTheme || "light";
    setTheme(initialTheme);
    if (initialTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  // Load persistent localStorage states on client mount
  useEffect(() => {
    if (!isMounted) return;
    
    const storedWorkspace = localStorage.getItem("workspaceName");
    if (storedWorkspace) setWorkspaceName(storedWorkspace);

    const storedPlan = localStorage.getItem("planType");
    if (storedPlan) setPlanType(storedPlan);

    const storedKeys = localStorage.getItem("keysList");
    if (storedKeys) {
      try {
        setKeysList(JSON.parse(storedKeys));
      } catch (e) {
        console.error("Failed to parse stored API keys", e);
      }
    }

    const storedPrompt = localStorage.getItem("prompt");
    if (storedPrompt) setPrompt(storedPrompt);

    const storedCode = localStorage.getItem("generatedCode");
    if (storedCode) setGeneratedCode(storedCode);
  }, [isMounted]);

  // Synchronize workspace naming changes to localStorage
  useEffect(() => {
    if (!isMounted) return;
    localStorage.setItem("workspaceName", workspaceName);
  }, [workspaceName, isMounted]);

  // Synchronize billing plans modifications to localStorage
  useEffect(() => {
    if (!isMounted) return;
    localStorage.setItem("planType", planType);
  }, [planType, isMounted]);

  // Synchronize API key list modifications to localStorage
  useEffect(() => {
    if (!isMounted) return;
    localStorage.setItem("keysList", JSON.stringify(keysList));
  }, [keysList, isMounted]);

  // Synchronize playground prompts modifications to localStorage
  useEffect(() => {
    if (!isMounted) return;
    localStorage.setItem("prompt", prompt);
  }, [prompt, isMounted]);

  // Synchronize generated outputs modifications to localStorage
  useEffect(() => {
    if (!isMounted) return;
    localStorage.setItem("generatedCode", generatedCode);
  }, [generatedCode, isMounted]);

  /**
   * Action handler selecting a plan upgrade.
   */
  const handleSelectPlan = (plan: string) => {
    if (plan === planType) return;
    if (plan === "Starter") {
      setPlanType("Starter");
    } else {
      setCheckoutPlan(plan);
      setCheckoutPrice(plan === "Pro" ? "$29/mo" : "$99/mo");
      setIsCheckoutOpen(true);
    }
  };

  /**
   * Action toggler updating document theme class mappings.
   */
  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  /**
   * Action redirecting user outside auth dashboard route context.
   */
  const handleSignOut = () => {
    router.push("/");
  };

  /**
   * Simulated streaming code compiler routine.
   * Feeds characters sequentially using setInterval timers to mock AI engines response lags.
   */
  const handleGenerateCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setGeneratedCode("");
    setIsCopied(false);

    const mockOutputs = [
      `// Styled Tailwind Card Component for prompt: "${prompt}"\nexport default function PromptCard() {\n  return (\n    <div className="rounded-card border border-border bg-white/50 dark:bg-neutral-900/50 backdrop-blur-md p-6 shadow-premium transition-all hover:-translate-y-1">\n      <h3 className="text-lg font-bold">Generative Node</h3>\n      <p className="text-xs text-neutral-500 mt-2">Tailored for SaaS configurations.</p>\n    </div>\n  );\n}`,
      `/* Tailwind Gradients layout for: "${prompt}" */\n<div className="relative overflow-hidden rounded-card bg-neutral-950 p-8 border border-white/10">\n  <div className="absolute inset-0 bg-primary-gradient opacity-10 blur-xl" />\n  <span className="relative text-2xl font-black bg-primary-gradient bg-clip-text text-transparent">\n    Code Output Workspace\n  </span>\n</div>`,
      `// React hook utility for: "${prompt}"\nimport { useState } from "react";\n\nexport function useCodeGenerator(model = "launchkit-v1") {\n  const [loading, setLoading] = useState(false);\n  const generate = async (prompt) => {\n    setLoading(true);\n    // simulated endpoint...\n    setLoading(false);\n  };\n  return { generate, loading };\n}`
    ];

    const randomOutput = mockOutputs[Math.floor(Math.random() * mockOutputs.length)];
    let cursor = 0;

    setTimeout(() => {
      setIsGenerating(false);
      const interval = setInterval(() => {
        setGeneratedCode((prev) => prev + randomOutput[cursor]);
        cursor++;
        if (cursor >= randomOutput.length) {
          clearInterval(interval);
        }
      }, 8); // 8ms text character interval append lag
    }, 1200); // 1.2s simulated server response delay
  };

  /**
   * Clipboard API callback backing up generated code blocks.
   */
  const handleCopyCode = () => {
    navigator.clipboard.writeText(generatedCode);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  /**
   * Action formatting and inserting a newly generated secret key list item.
   */
  const handleCreateApiKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyName.trim()) return;

    const randomHex = Array.from({ length: 16 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
    const mockKey = `sk_${newKeyName.toLowerCase().replace(/\s+/g, "_")}_${randomHex}`;
    
    const newEntry: ApiKey = {
      id: Date.now().toString(),
      name: newKeyName,
      secret: `${mockKey.slice(0, 8)}...${mockKey.slice(-4)}`,
      created: new Date().toISOString().split("T")[0]
    };

    setKeysList([...keysList, newEntry]);
    setGeneratedNewKey(mockKey);
    setNewKeyName("");
  };

  /**
   * Deletes a credential item mapping.
   */
  const handleDeleteApiKey = (id: string) => {
    setKeysList(keysList.filter(k => k.id !== id));
  };

  /**
   * Copies the newly created raw key before unmounting/hiding it.
   */
  const handleCopyNewKey = () => {
    if (generatedNewKey) {
      navigator.clipboard.writeText(generatedNewKey);
      alert("API Key copied to clipboard!");
      setGeneratedNewKey(null);
    }
  };

  return (
    <div className="flex h-screen bg-neutral-50 dark:bg-neutral-950 font-sans antialiased transition-colors duration-300">
      
      {/* MOBILE DRAWER OVERLAY - Slides open on mobile sidebar toggles */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex md:hidden">
            {/* Dark overlay backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-neutral-950/40 backdrop-blur-sm z-40" 
              onClick={() => setIsMobileMenuOpen(false)}
            />
            
            {/* Drawer container layout */}
            <motion.aside 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative flex flex-col justify-between w-64 max-w-xs border-r border-border bg-white dark:bg-neutral-900 px-4 py-6 z-50 shadow-premium h-full"
            >
              <div className="space-y-8">
                {/* Logo & Close button */}
                <div className="flex items-center justify-between px-3">
                  <Link href="/" className="flex items-center gap-2.5" onClick={() => setIsMobileMenuOpen(false)}>
                    <div className="h-7 w-7 rounded-lg bg-primary-gradient flex items-center justify-center shadow-glow">
                      <Sparkles className="h-3.5 w-3.5 text-white" />
                    </div>
                    <span className="text-base font-extrabold tracking-tight text-neutral-900 dark:text-white">
                      LaunchKit
                    </span>
                  </Link>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="rounded-button p-1 text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                    aria-label="Close Mobile Menu"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Mobile sidebar nav buttons */}
                <nav className="space-y-1">
                  {[
                    { id: "playground", label: "Code Playground", icon: <Cpu className="h-4 w-4" /> },
                    { id: "analytics", label: "Usage Analytics", icon: <BarChart3 className="h-4 w-4" /> },
                    { id: "keys", label: "API Credentials", icon: <Key className="h-4 w-4" /> },
                    { id: "settings", label: "Settings", icon: <Settings className="h-4 w-4" /> }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => { 
                        setActiveTab(tab.id as any); 
                        setGeneratedNewKey(null);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`flex w-full items-center gap-3 px-3 py-2 text-xs font-semibold rounded-button transition-colors ${
                        activeTab === tab.id
                          ? "bg-brand text-white shadow-glow"
                          : "text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50 dark:text-neutral-400 dark:hover:text-white dark:hover:bg-neutral-800"
                      }`}
                    >
                      {tab.icon}
                      <span>{tab.label}</span>
                    </button>
                  ))}
                </nav>
              </div>

              {/* Signout button */}
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  handleSignOut();
                }}
                className="flex items-center gap-3 px-3 py-2 text-xs font-semibold rounded-button text-red-500 hover:bg-red-500/10 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </button>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* DESKTOP SIDEBAR NAVIGATION PANEL */}
      <aside className="hidden md:flex flex-col justify-between w-64 border-r border-border bg-white dark:bg-neutral-900 px-4 py-6">
        <div className="space-y-8">
          {/* Logo brand */}
          <Link href="/" className="flex items-center gap-2.5 px-3">
            <div className="h-7 w-7 rounded-lg bg-primary-gradient flex items-center justify-center shadow-glow">
              <Sparkles className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="text-base font-extrabold tracking-tight text-neutral-900 dark:text-white">
              LaunchKit
            </span>
          </Link>

          {/* Desktop nav buttons */}
          <nav className="space-y-1">
            {[
              { id: "playground", label: "Code Playground", icon: <Cpu className="h-4 w-4" /> },
              { id: "analytics", label: "Usage Analytics", icon: <BarChart3 className="h-4 w-4" /> },
              { id: "keys", label: "API Credentials", icon: <Key className="h-4 w-4" /> },
              { id: "settings", label: "Settings", icon: <Settings className="h-4 w-4" /> }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id as any); setGeneratedNewKey(null); }}
                className={`flex w-full items-center gap-3 px-3 py-2 text-xs font-semibold rounded-button transition-colors ${
                  activeTab === tab.id
                    ? "bg-brand text-white shadow-glow"
                    : "text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50 dark:text-neutral-400 dark:hover:text-white dark:hover:bg-neutral-800"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Desktop signout */}
        <button
          onClick={handleSignOut}
          className="flex items-center gap-3 px-3 py-2 text-xs font-semibold rounded-button text-red-500 hover:bg-red-500/10 transition-colors"
        >
          <LogOut className="h-4 w-4" />
          <span>Sign Out</span>
        </button>
      </aside>

      {/* MAIN VIEW AREA CONTAINER */}
      <div className="flex-grow flex flex-col h-full overflow-hidden">
        
        {/* HEADER BAR */}
        <header className="flex h-16 w-full items-center justify-between border-b border-border bg-white dark:bg-neutral-900 px-6 sm:px-8">
          {/* Mobile hamburger menu toggle */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="rounded-button p-1.5 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white transition-colors"
              aria-label="Toggle Mobile Menu"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <div className="h-6 w-6 rounded bg-primary-gradient flex items-center justify-center">
              <Sparkles className="h-3 w-3 text-white" />
            </div>
            <span className="text-sm font-extrabold tracking-tight">LaunchKit</span>
          </div>
          
          <div className="hidden md:flex items-center gap-1.5 text-xs text-neutral-400 font-semibold">
            <span>Workspace</span>
            <span>/</span>
            <span className="text-neutral-900 dark:text-white">{workspaceName}</span>
          </div>

          <div className="flex items-center gap-4">
            {/* Mode Appearance Switch */}
            <button
              onClick={toggleTheme}
              className="rounded-button p-2 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white transition-colors"
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Profile Avatar */}
            <div className="h-8 w-8 rounded-full bg-brand/10 text-xs font-bold text-brand flex items-center justify-center">
              AL
            </div>
          </div>
        </header>

        {/* SCROLLING TAB CONTENT VIEWPORTS */}
        <main className="flex-grow overflow-y-auto p-6 sm:p-8">
          
          {/* TAB 1: CODE PLAYGROUND (CODE GENERATION SANDBOX) */}
          {activeTab === "playground" && (
            <div className="space-y-6 max-w-4xl">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                  Code Generation Sandbox
                </h1>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                  Input custom prompts to generate boilerplate modules, Tailwind layouts, or utility code hooks.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Configure Prompt Form */}
                <div className="lg:col-span-5">
                  <Card className="border-border/60 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md">
                    <form onSubmit={handleGenerateCode}>
                      <CardHeader className="p-5 pb-3">
                        <CardTitle className="text-sm font-bold">Configure Prompt</CardTitle>
                      </CardHeader>
                      <CardContent className="p-5 pt-0 space-y-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                            Generator Engine
                          </label>
                          <select className="w-full text-xs font-semibold bg-white dark:bg-neutral-950 dark:text-white border border-border rounded-button p-2.5 outline-none focus:ring-1 focus:ring-brand">
                            <option>launchkit-engine-v1 (default)</option>
                            <option>launchkit-builder-v2</option>
                          </select>
                        </div>
                        
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                            Generation Prompt
                          </label>
                          <textarea
                            required
                            rows={4}
                            placeholder="e.g., Create a responsive dashboard stats widget grid with grid-cols-3..."
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            className="w-full text-xs font-medium bg-white dark:bg-neutral-950 border border-border rounded-button p-2.5 outline-none focus:ring-1 focus:ring-brand"
                          />
                        </div>
                      </CardContent>
                      <CardFooter className="p-5 pt-0">
                        <Button
                          type="submit"
                          variant="primary"
                          className="w-full flex items-center justify-center gap-1.5"
                          isLoading={isGenerating}
                        >
                          <Play className="h-3.5 w-3.5" />
                          Generate Code
                        </Button>
                      </CardFooter>
                    </form>
                  </Card>
                </div>

                {/* Generated Output Card Panel */}
                <div className="lg:col-span-7">
                  <Card className="border-border/60 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md h-full flex flex-col justify-between">
                    <CardHeader className="p-5 pb-3 flex flex-row items-center justify-between border-b border-border/40">
                      <div>
                        <CardTitle className="text-sm font-bold">Generated Output</CardTitle>
                        <CardDescription className="text-[10px]">Real-time compiled code</CardDescription>
                      </div>
                      
                      {generatedCode && (
                        <button
                          onClick={handleCopyCode}
                          className="inline-flex items-center gap-1 text-[10px] font-bold text-neutral-500 hover:text-brand border border-border/60 hover:border-brand px-2.5 py-1 rounded bg-white/50 dark:bg-neutral-900/50 transition-colors"
                        >
                          {isCopied ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                          <span>{isCopied ? "Copied" : "Copy Code"}</span>
                        </button>
                      )}
                    </CardHeader>
                    
                    <CardContent className="p-5 flex-grow font-mono text-xs text-neutral-700 dark:text-neutral-300 min-h-[200px] whitespace-pre overflow-x-auto bg-white dark:bg-neutral-950 rounded-b-card">
                      {isGenerating ? (
                        <div className="flex flex-col items-center justify-center h-full space-y-3 py-12">
                          <RefreshCw className="h-6 w-6 animate-spin text-brand" />
                          <span className="text-xs text-neutral-500 font-semibold">Streaming response...</span>
                        </div>
                      ) : generatedCode ? (
                        <code>{generatedCode}</code>
                      ) : (
                        <div className="flex flex-col items-center justify-center h-full text-neutral-400 py-12">
                          <Cpu className="h-8 w-8 stroke-[1.5] mb-2" />
                          <span className="text-xs font-semibold">Enter a prompt and click generate to stream content.</span>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ANALYTICS (TELEMETRY LOGS MONITORING) */}
          {activeTab === "analytics" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                  Usage Analytics
                </h1>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                  Monitor token usage metrics, response delays, and key parameters.
                </p>
              </div>

              {/* Stats Widgets Grid */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { title: "Total API Requests", value: "48,259", change: "+12.4%", icon: <Server className="h-5 w-5 text-brand" /> },
                  { title: "Tokens Consumed", value: "3.24M", change: "+8.9%", icon: <Cpu className="h-5 w-5 text-brand" /> },
                  { title: "Mean Latency", value: "14.2 ms", change: "-2.4%", icon: <Globe className="h-5 w-5 text-brand" /> },
                  { title: "Active Deployments", value: "4 nodes", change: "Stable", icon: <Plus className="h-5 w-5 text-brand" /> }
                ].map((stat, idx) => (
                  <Card key={idx} hoverable={true} className="border-border/60 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md">
                    <CardHeader className="p-5 pb-2 flex flex-row items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">{stat.title}</span>
                      <div className="rounded-button bg-brand/10 p-1.5 text-brand">{stat.icon}</div>
                    </CardHeader>
                    <CardContent className="p-5 pt-0">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-black tracking-tight text-neutral-900 dark:text-white">{stat.value}</span>
                        <span className={`text-[10px] font-bold ${stat.change.startsWith("+") ? "text-emerald-500" : stat.change === "Stable" ? "text-neutral-400" : "text-emerald-500"}`}>
                          {stat.change}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Time-series Analytics Requests Chart */}
              <Card className="border-border/60 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md">
                <CardHeader className="p-6">
                  <CardTitle className="text-sm font-bold">API Requests Timeline (Past 7 Days)</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0">
                  <div className="h-64 w-full flex items-end gap-3 justify-between pt-8 border-b border-border/40 font-mono text-[9px] text-neutral-400">
                    {[
                      { day: "Mon", value: 65 },
                      { day: "Tue", value: 45 },
                      { day: "Wed", value: 85 },
                      { day: "Thu", value: 55 },
                      { day: "Fri", value: 70 },
                      { day: "Sat", value: 95 },
                      { day: "Sun", value: 75 }
                    ].map((item, idx) => (
                      <div key={idx} className="flex-grow flex flex-col items-center gap-2 h-full justify-end">
                        {/* Interactive columns showing data on hover */}
                        <div
                          style={{ height: `${item.value}%` }}
                          className="w-full max-w-[40px] rounded-t bg-primary-gradient opacity-80 hover:opacity-100 transition-opacity relative group cursor-default"
                        >
                          {/* absolute badge details visible on column hovers */}
                          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 px-1.5 py-0.5 rounded font-bold text-[8px] opacity-0 group-hover:opacity-100 transition-opacity">
                            {item.value * 500}
                          </div>
                        </div>
                        <span>{item.day}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* TAB 3: API SECRET KEY CREDENTIAL MANAGER */}
          {activeTab === "keys" && (
            <div className="space-y-6 max-w-3xl">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                  API Credentials Manager
                </h1>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                  Create, copy, and delete security credentials to access LaunchKit endpoint systems.
                </p>
              </div>

              {/* Newly Generated Secret Key Reminder Banner */}
              {generatedNewKey && (
                <div className="rounded-button bg-brand/5 border border-brand/20 p-4 space-y-3">
                  <div className="flex gap-2 items-center text-xs font-semibold text-brand">
                    <ShieldAlert className="h-4 w-4" />
                    <span>Secret Key Generated</span>
                  </div>
                  <p className="text-[11px] text-neutral-500">
                    Please copy this key now. For safety, it will not be shown again.
                  </p>
                  <div className="flex gap-2">
                    <Input
                      readOnly
                      value={generatedNewKey}
                      className="w-full text-xs font-mono select-all"
                    />
                    <Button variant="primary" onClick={handleCopyNewKey} className="flex gap-1.5 items-center">
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </Button>
                  </div>
                </div>
              )}

              {/* API Key Creation Form */}
              <Card className="border-border/60 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md">
                <form onSubmit={handleCreateApiKey}>
                  <CardHeader className="p-6">
                    <CardTitle className="text-sm font-bold">Generate New Secret Key</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 pt-0 flex gap-3">
                    <Input
                      required
                      placeholder="e.g. Production Web Hook"
                      value={newKeyName}
                      onChange={(e) => setNewKeyName(e.target.value)}
                      className="w-full"
                    />
                    <Button type="submit" variant="primary" className="whitespace-nowrap flex gap-1.5 items-center">
                      <Plus className="h-4 w-4" />
                      Create Key
                    </Button>
                  </CardContent>
                </form>
              </Card>

              {/* API Keys Table Grid */}
              <Card className="border-border/60 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md">
                <CardHeader className="p-6 pb-2">
                  <CardTitle className="text-sm font-bold">Active API Secret Keys</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0">
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-border/40 text-xs text-left">
                      <thead className="text-[10px] uppercase font-bold text-neutral-400">
                        <tr>
                          <th className="py-3 px-2">Key Name</th>
                          <th className="py-3 px-2">Secret Code</th>
                          <th className="py-3 px-2">Created Date</th>
                          <th className="py-3 px-2 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/20 font-semibold text-neutral-700 dark:text-neutral-300">
                        {keysList.map((key) => (
                          <tr key={key.id} className="hover:bg-neutral-100/10 transition-colors">
                            <td className="py-3.5 px-2">{key.name}</td>
                            <td className="py-3.5 px-2 font-mono text-[10px] text-neutral-500">{key.secret}</td>
                            <td className="py-3.5 px-2">{key.created}</td>
                            <td className="py-3.5 px-2 text-right">
                              <button
                                onClick={() => handleDeleteApiKey(key.id)}
                                className="text-red-500 hover:text-red-600 hover:bg-red-500/10 p-1.5 rounded transition-all active:scale-95"
                                aria-label="Delete key"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                        {keysList.length === 0 && (
                          <tr>
                            <td colSpan={4} className="py-8 text-center text-xs text-neutral-400">
                              No keys generated. Create one to begin.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* TAB 4: WORKSPACE & BILLING SETTINGS */}
          {activeTab === "settings" && (
            <div className="space-y-6 max-w-2xl">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                  Workspace Settings
                </h1>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                  Manage your billing tier, workspace naming, and team configurations.
                </p>
              </div>

              <Card className="border-border/60 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md">
                <CardHeader className="p-6">
                  <CardTitle className="text-sm font-bold">General Information</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0 space-y-4">
                  {/* Workspace naming input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-neutral-600 dark:text-neutral-300">
                      Workspace Name
                    </label>
                    <Input
                      type="text"
                      value={workspaceName}
                      onChange={(e) => setWorkspaceName(e.target.value)}
                      className="w-full font-semibold"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Subscription billing plan selection */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-neutral-600 dark:text-neutral-300">
                        Current Pricing Plan
                      </label>
                      <select
                        value={planType}
                        onChange={(e) => handleSelectPlan(e.target.value)}
                        className="w-full text-xs font-semibold bg-white dark:bg-neutral-950 dark:text-white border border-border rounded-button p-2.5 outline-none focus:ring-1 focus:ring-brand"
                      >
                        <option>Starter</option>
                        <option>Pro</option>
                        <option>Enterprise</option>
                      </select>
                    </div>

                    {/* Team Seating bounds (Readonly output matching plan Type rules) */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-neutral-600 dark:text-neutral-300">
                        Seating Capacity
                      </label>
                      <Input
                        type="number"
                        disabled
                        value={planType === "Starter" ? 1 : planType === "Pro" ? 10 : 99}
                        className="w-full font-semibold bg-neutral-100/50 dark:bg-neutral-800/50 text-neutral-400"
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Button variant="primary" onClick={() => alert("Workspace settings updated!")}>
                    Save Changes
                  </Button>
                </CardFooter>
              </Card>
            </div>
          )}

        </main>
      </div>

      {/* Stripe Payment modal simulation popup */}
      <StripeModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        planName={checkoutPlan}
        planPrice={checkoutPrice}
        onSuccess={(plan) => setPlanType(plan)}
      />
    </div>
  );
}
