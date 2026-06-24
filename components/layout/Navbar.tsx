"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import Button from "../ui/Button";

/**
 * Defines structure for header navigation items.
 */
interface NavLink {
  label: string;
  href: string;
}

// Navigation links config
const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/**
 * Navbar Component.
 * Supports dynamic transparent blur overlays on scroll, responsive mobile side-drawers,
 * and user dark-mode preferences syncing automatically with localStorage.
 */
export default function Navbar() {
  // Navigation drawer state for mobile view
  const [isOpen, setIsOpen] = useState(false);
  
  // Theme state synced with document class lists
  const [theme, setTheme] = useState<"light" | "dark">("light");

  /**
   * Initializes theme setting checking window settings and localStorage.
   */
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const initialTheme = savedTheme || systemTheme;
    setTheme(initialTheme);
    if (initialTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  /**
   * Toggles client theme state and saves preference context.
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

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md transition-all duration-300">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo - Navigates to index root */}
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <span className="bg-primary-gradient bg-clip-text text-xl font-bold tracking-tight text-transparent">
              LaunchKit
            </span>
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-neutral-600 hover:text-brand transition-colors dark:text-neutral-300 dark:hover:text-brand"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA Actions & Theme Switches */}
        <div className="hidden md:flex items-center gap-4">
          {/* Light/Dark Toggle */}
          <button
            onClick={toggleTheme}
            className="rounded-button p-2 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 focus:outline-none dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-neutral-50 transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link
            href="/login"
            className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors dark:text-neutral-300 dark:hover:text-neutral-50"
          >
            Sign In
          </Link>
          <Link href="/register">
            <Button variant="primary">Get Started</Button>
          </Link>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <div className="flex md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center justify-center rounded-button p-2 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 focus:outline-none dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-neutral-50"
            aria-expanded={isOpen}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer Dropdown - Animate height change using Framer Motion */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="border-b border-border/40 bg-background/95 md:hidden overflow-hidden"
          >
            <div className="space-y-1 px-4 pb-4 pt-2">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-button px-3 py-2.5 text-base font-medium text-neutral-600 hover:bg-neutral-50 hover:text-brand transition-all dark:text-neutral-300 dark:hover:bg-neutral-900 dark:hover:text-brand"
                >
                  {link.label}
                </Link>
              ))}
              
              {/* Divider for separate theme toggle & actions in Mobile drawer */}
              <div className="mt-4 border-t border-border/40 pt-4 flex flex-col gap-3">
                {/* Mobile Theme Toggle bar */}
                <div className="flex items-center justify-between px-3 py-1.5 bg-neutral-100/40 dark:bg-neutral-900/40 border border-border/40 rounded-button">
                  <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">Appearance</span>
                  <button
                    onClick={toggleTheme}
                    className="rounded-button p-1.5 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 focus:outline-none dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-neutral-50 transition-colors"
                    aria-label="Toggle Theme"
                  >
                    {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  </button>
                </div>

                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="flex w-full items-center justify-center rounded-button py-2.5 text-base font-medium text-neutral-600 hover:bg-neutral-50 dark:text-neutral-300 dark:hover:bg-neutral-900"
                >
                  Sign In
                </Link>
                <Link href="/register" className="w-full">
                  <Button
                    variant="primary"
                    className="w-full"
                    onClick={() => setIsOpen(false)}
                  >
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
