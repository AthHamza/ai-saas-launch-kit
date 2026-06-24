"use client";

import React, { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Sparkles, ArrowLeft, Mail, Lock, User, ShieldCheck, Check } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "../../components/ui/Card";
import { Input } from "../../components/ui/Input";
import Button from "../../components/ui/Button";

/**
 * RegisterPage Component.
 * Features a split 2-column layout on wide screens:
 * - Left Column: Authentication Registration Form supporting signup details capture,
 *   confirm password logic check, and redirect sequence triggers.
 * - Right Column: Premium design system showcase widget displaying Edge metrics mockup details.
 */
export default function RegisterPage() {
  const router = useRouter();
  
  // Registration input state hooks
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  // Simulated server call latency loader flags
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  // Frontend form verification message bounds
  const [errorMsg, setErrorMsg] = useState("");

  /**
   * Action handler simulating sign up routines.
   */
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Enforce basic password matching check
    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match!");
      return;
    }

    if (name && email && password) {
      setIsLoading(true);
      // Simulate API Sign Up delay
      setTimeout(() => {
        setIsLoading(false);
        setSuccess(true);
        // Delay redirect slightly to show success confirmation cards to users
        setTimeout(() => {
          router.push("/dashboard");
        }, 1000); // 1s visual transition delay
      }, 1500); // 1.5s simulated database insert latency
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-background text-foreground antialiased overflow-hidden">
      {/* LEFT COLUMN: AUTHENTICATION FORM CARD CONTAINER */}
      <div className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-12 relative bg-white/40 dark:bg-neutral-900/10 backdrop-blur-sm border-r border-border/40 overflow-y-auto">
        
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
        <div className="my-auto w-full max-w-sm mx-auto space-y-6 py-6">
          <div className="flex flex-col space-y-1.5">
            <span className="bg-primary-gradient bg-clip-text text-2xl font-black tracking-tight text-transparent">
              Create Account
            </span>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Get started with LaunchKit and build your commercial-grade workspace.
            </p>
          </div>

          {success ? (
            /* Success confirmation card shown on mock registration success */
            <Card className="border-brand bg-white/50 dark:bg-neutral-900/50 backdrop-blur-md shadow-glow p-8 text-center space-y-6">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div className="space-y-2">
                <CardTitle className="text-xl font-bold">Account Created!</CardTitle>
                <CardDescription className="text-xs">
                  Welcome to LaunchKit. Redirecting to dashboard...
                </CardDescription>
              </div>
              <Link href="/dashboard" className="block">
                <Button variant="primary" className="w-full">
                  Go to Dashboard
                </Button>
              </Link>
            </Card>
          ) : (
            /* Input fields sign up form */
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="rounded-button bg-red-500/10 border border-red-500/20 p-3">
                  <p className="text-[11px] text-red-500 font-semibold">{errorMsg}</p>
                </div>
              )}

              {/* Full Name field */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-neutral-600 dark:text-neutral-300">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 h-4 w-4 text-neutral-400" />
                  <Input
                    type="text"
                    required
                    placeholder="Jane Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="pl-10 w-full"
                  />
                </div>
              </div>

              {/* Email Address field */}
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
                <label className="text-xs font-bold text-neutral-600 dark:text-neutral-300">
                  Password
                </label>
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

              {/* Confirm Password field */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-neutral-600 dark:text-neutral-300">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-neutral-400" />
                  <Input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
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
                Sign Up
              </Button>
            </form>
          )}

          {!success && (
            <p className="text-center text-xs text-neutral-500 dark:text-neutral-400">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-brand hover:underline">
                Sign In
              </Link>
            </p>
          )}
        </div>

        {/* Bottom footer copyright details */}
        <div className="text-center lg:text-left mt-8">
          <p className="text-[10px] text-neutral-400 dark:text-neutral-500">
            &copy; {new Date().getFullYear()} LaunchKit. All rights reserved.
          </p>
        </div>
      </div>

      {/* RIGHT COLUMN: PREMIUM VISUAL SHOWCASE COMPONENT */}
      <div className="hidden lg:col-span-7 lg:flex flex-col justify-between p-16 relative bg-neutral-950 text-white overflow-hidden">
        {/* Background design elements (grids and colorful blurs) */}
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

        {/* Showcase content description details */}
        <div className="relative my-auto max-w-lg space-y-10">
          <div className="space-y-4">
            <span className="inline-flex items-center rounded-full bg-accent-500/20 px-3 py-1 text-xs font-semibold text-accent-400 border border-accent-500/20">
              Developer Ecosystem
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Focus on building product value, not configurations
            </h2>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Unlock a complete boilerplate workflow configured with pre-integrated modules, absolute layout controls, and dark-theme configurations.
            </p>
          </div>

          {/* Floating mockup edge performance metrics card */}
          <Card
            hoverable={false}
            overflowHidden={false}
            className="border-white/10 bg-white/5 backdrop-blur-xl shadow-premium relative p-6 space-y-4 max-w-md"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-bold text-neutral-300">Edge Caching Nodes</span>
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-[10px] text-neutral-400 uppercase font-bold tracking-wider">response latency</span>
                <p className="text-xl font-black text-white">14.2 ms</p>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-neutral-400 uppercase font-bold tracking-wider">cache hit rate</span>
                <p className="text-xl font-black text-white">99.84%</p>
              </div>
            </div>

            <div className="space-y-2.5">
              {[
                "Next.js Server Side Rendering (SSR) Optimized",
                "Lightweight UI buttons with loader hooks",
                "Tailwind spacing overrides and card variables",
              ].map((text, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-medium text-neutral-300">
                  <div className="rounded-full bg-accent-500/25 p-0.5 text-accent-400">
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
