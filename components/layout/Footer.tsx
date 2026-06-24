"use client";

import React, { FormEvent, useState } from "react";
import Link from "next/link";
import { Github, Twitter, Linkedin, Youtube, ArrowRight } from "lucide-react";
import { Input } from "../ui/Input";
import Button from "../ui/Button";

/**
 * Structure of links located in the footer structure.
 */
interface FooterLink {
  label: string;
  href: string;
}

/**
 * Defines a section/column grouping inside the footer.
 */
interface FooterColumn {
  title: string;
  links: FooterLink[];
}

// Columns lists to structure the site map index in footer
const columns: FooterColumn[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "Pricing", href: "/pricing" },
      { label: "Roadmap", href: "/roadmap" },
      { label: "Changelog", href: "/changelog" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "/docs" },
      { label: "Help Center", href: "/docs#help" },
      { label: "Guides", href: "/docs#guides" },
      { label: "API Reference", href: "/docs#api" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

/**
 * Footer Component.
 * Features nested grid site map indexes, inline newsletter simulation handles,
 * social icon references, and automatic copyright year evaluation.
 */
export default function Footer() {
  // Input fields state variables
  const [email, setEmail] = useState("");
  
  // Subscription confirmation indicator
  const [isSubscribed, setIsSubscribed] = useState(false);

  /**
   * Action handler simulating newsletter signup processing.
   */
  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="w-full border-t border-border bg-neutral-50 dark:bg-neutral-950 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Main Grid: 4-Column Layout */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Info (Column 1) */}
          <div className="lg:col-span-2">
            <span className="bg-primary-gradient bg-clip-text text-xl font-bold tracking-tight text-transparent">
              LaunchKit
            </span>
            <p className="mt-4 max-w-xs text-sm text-neutral-500 dark:text-neutral-400">
              Build, deploy, and scale your SaaS application instantly using our robust launching kit.
            </p>
            {/* Social Icons Navigation Grid */}
            <div className="mt-6 flex gap-4">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="text-neutral-400 hover:text-brand transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="text-neutral-400 hover:text-brand transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="text-neutral-400 hover:text-brand transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="text-neutral-400 hover:text-brand transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links Columns (Columns 2, 3, 4) */}
          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-900 dark:text-neutral-100">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-neutral-500 hover:text-brand dark:text-neutral-400 dark:hover:text-brand transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Section - Submits email into mock state indicator */}
        <div className="mt-12 border-t border-border pt-8 lg:flex lg:items-center lg:justify-between">
          <div className="max-w-md">
            <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
              Subscribe to our newsletter
            </h3>
            <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
              The latest product news, guides, and resources, sent straight to your inbox weekly.
            </p>
          </div>
          <div className="mt-6 sm:max-w-md lg:mt-0">
            {isSubscribed ? (
              <div className="rounded-button bg-brand/10 p-4 border border-brand/20">
                <p className="text-sm text-brand font-medium">
                  Thanks for subscribing! Check your email to confirm subscription.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <Input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full"
                />
                <Button type="submit" variant="primary" className="whitespace-nowrap flex gap-1">
                  Subscribe <ArrowRight className="h-4 w-4" />
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar: Copyright and Legal Terms Link Anchors */}
        <div className="mt-12 border-t border-border pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-xs text-neutral-400 dark:text-neutral-500">
            &copy; {new Date().getFullYear()} LaunchKit. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#privacy" className="text-xs text-neutral-400 hover:text-brand dark:text-neutral-500 transition-colors">
              Privacy Policy
            </Link>
            <Link href="#terms" className="text-xs text-neutral-400 hover:text-brand dark:text-neutral-500 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
