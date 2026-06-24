"use client";

import React, { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Sparkles, ArrowLeft, Mail, Lock, ShieldCheck, Check } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "../../components/ui/Card";
import { Input } from "../../components/ui/Input";
import Button from "../../components/ui/Button";

/**
 * LoginPage Component.
 * Features a split 2-column layout on wide screens:
 * - Left Column: Authentication Form Card supporting mock authentication state, validation,
 *   redirect timers, input states.
 * - Right Column: Premium design system showcase widget displaying conversion metrics mockup card.
 */
export default function LoginPage() {
  const router = useRouter();
  
  // Credentials input state hooks
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  // Simulated server call latency loaders
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  /**
   * Action handler simulating API authentication.
   */
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email && password) {
      setIsLoading(true);
      // Simulate API Sign In delay
      setTimeout(() => {
        setIsLoading(false);
        setSuccess(true);
        // Delay redirect slightly to show success feedback card to users
        setTimeout(() => {
          router.push("/dashboard");
        }, 1000); // 1s visual transition delay
      }, 1500); // 1.5s simulated database lookup latency
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-background text-foreground antialiased overflow-hidden">
      {/* LEFT COLUMN: AUTHENTICATION FORM CARD CONTAINER */}
      <div className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-12 relative bg-white/40 dark:bg-neutral-900/10 backdrop-blur-sm border-r border-border/40">
        
        {/* Back navigation controls */}
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-500 hover:text-brand dark:text-neutral-400 dark:hover:text-brand border border-border/60 hover:border-brand px-3 py-1.5 rounded-button bg-white/50 dark:bg-neutral-900/50 backdrop-blur-md transition-all active:scale-[0.98]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </Link>
          
          <span className="text-[10px] font-extrabold text-neutral-400 dark:text-neutral-500 tracking-wider uppercase">
            LaunchKit v1.0
          </span>
        </div>

        {/* Auth form box */}
        <div className="my-auto w-full max-w-sm mx-auto space-y-6">
          <div className="flex flex-col space-y-1.5">
            <span className="bg-primary-gradient bg-clip-text text-2xl font-black tracking-tight text-transparent">
              Welcome Back
            </span>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Sign in below to manage your templates and launch dashboards.
            </p>
          </div>

          {success ? (
            /* Success confirmation card shown on mock login success */
            <Card className="border-brand bg-white/50 dark:bg-neutral-900/50 backdrop-blur-md shadow-glow p-8 text-center space-y-6">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div className="space-y-2">
                <CardTitle className="text-xl font-bold">Successfully Signed In!</CardTitle>
                <CardDescription className="text-xs">
                  Welcome back to your dashboard. Redirecting to workspace...
                </CardDescription>
              </div>
              <Link href="/dashboard" className="block">
                <Button variant="primary" className="w-full">
                  Go to Dashboard
                </Button>
              </Link>
            </Card>
          ) : (
            /* Standard credentials signin form fields */
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email address field */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-neutral-600 dark:text-neutral-300">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-neutral-400" />
                  <Input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 w-full"
                  />
                </div>
              </div>

              {/* Password field */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-neutral-600 dark:text-neutral-300">
                    Password
                  </label>
                  <Link
                    href="/login"
                    className="text-[11px] font-semibold text-brand hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-neutral-400" />
                  <Input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 w-full"
                  />
                </div>
              </div>

              {/* Submit button */}
              <Button
                type="submit"
                variant="primary"
                className="w-full flex items-center justify-center gap-1.5 mt-2"
                isLoading={isLoading}
              >
                <Sparkles className="h-4 w-4" />
                Sign In
              </Button>
            </form>
          )}

          {!success && (
            <p className="text-center text-xs text-neutral-500 dark:text-neutral-400">
              Don't have an account?{" "}
              <Link href="/register" className="font-semibold text-brand hover:underline">
                Create one now
              </Link>
            </p>
          )}
        </div>

        {/* Form bottom footer */}
        <div className="text-center lg:text-left mt-8">
          <p className="text-[10px] text-neutral-400 dark:text-neutral-500">
            &copy; {new Date().getFullYear()} LaunchKit. All rights reserved.
          </p>
        </div>
      </div>

      {/* RIGHT COLUMN: PREMIUM VISUAL SHOWCASE COMPONENT */}
      <div className="hidden lg:col-span-7 lg:flex flex-col justify-between p-16 relative bg-neutral-950 text-white overflow-hidden">
        {/* Background visual details (faint grid overlay & blur circles) */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] opacity-30" />
        <div className="absolute top-1/3 left-1/3 -translate-y-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent-500/10 rounded-full blur-[120px]" />

        {/* Showcase Header Logo */}
        <div className="relative flex items-center gap-2.5">
          <div className="h-7 w-7 rounded-lg bg-primary-gradient flex items-center justify-center shadow-glow">
            <Sparkles className="h-3.5 w-3.5 text-white" />
          </div>
          <span className="text-base font-extrabold tracking-tight">
            LaunchKit
          </span>
        </div>

        {/* Showcase information panels */}
        <div className="relative my-auto max-w-lg space-y-10">
          <div className="space-y-4">
            <span className="inline-flex items-center rounded-full bg-brand-500/20 px-3 py-1 text-xs font-semibold text-brand-400 border border-brand-500/20">
              Premium Design System
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Create SaaS applications with premium visual styling
            </h2>
            <p className="text-sm text-neutral-400 leading-relaxed">
              LaunchKit compiles pre-built interactive grids, dark mode properties, responsive navigation skeletons, and customizable dashboards.
            </p>
          </div>

          {/* Floating mockup conversion metrics widget card */}
          <Card
            hoverable={false}
            overflowHidden={false}
            className="border-white/10 bg-white/5 backdrop-blur-xl shadow-premium relative p-6 space-y-4 max-w-md"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-bold text-neutral-300">Conversion Rate</span>
              <span className="text-[10px] font-extrabold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                +18.4% this week
              </span>
            </div>
            
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black tracking-tight text-white">4.82%</span>
              <span className="text-xs text-neutral-400 font-semibold">industry avg: 2.10%</span>
            </div>

            <div className="space-y-2.5">
              {[
                "Full Next.js 15 routing schemas pre-bundled",
                "Responsive grids styled with HSL variables",
                "Persisted Light/Dark mode state toggle",
              ].map((text, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-medium text-neutral-300">
                  <div className="rounded-full bg-brand-500/25 p-0.5 text-brand-400">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </div>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Showcase Footer details */}
        <div className="relative text-xs text-neutral-500 dark:text-neutral-400 flex justify-between items-center border-t border-white/5 pt-6">
          <span>Trusted by 1,200+ founders</span>
          <span>Deploy instantly</span>
        </div>
      </div>
    </div>
  );
}
