"use client";

import React, { useState } from "react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import CTA from "../../components/sections/CTA";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { Heart, MapPin, Briefcase, DollarSign, CheckCircle2 } from "lucide-react";

/**
 * Definition details representing open career listing schemas.
 */
interface JobOpening {
  id: number;
  title: string;
  department: "Engineering" | "Design" | "Product" | "Marketing";
  location: string;
  salary: string;
  type: string;
}

// Listing data configurations representing mock job openings
const openJobs: JobOpening[] = [
  {
    id: 1,
    title: "Senior Full-Stack Engineer (Next.js)",
    department: "Engineering",
    location: "Remote (US/Europe)",
    salary: "$140k - $170k",
    type: "Full-time",
  },
  {
    id: 2,
    title: "Lead UI/UX Designer",
    department: "Design",
    location: "Remote (Global)",
    salary: "$110k - $140k",
    type: "Full-time",
  },
  {
    id: 3,
    title: "DevOps & Infrastructure Lead",
    department: "Engineering",
    location: "San Francisco, CA (Hybrid)",
    salary: "$150k - $185k",
    type: "Full-time",
  },
  {
    id: 4,
    title: "Technical Content Marketer",
    department: "Marketing",
    location: "Remote",
    salary: "$80k - $100k",
    type: "Contract/Full-time",
  },
];

// Perks list data structure
const perks = [
  {
    icon: "🌍",
    title: "Work from Anywhere",
    description: "We are a fully remote-first organization. You work from where you feel most productive.",
  },
  {
    icon: "📈",
    title: "Competitive Compensation",
    description: "Salary benchmarking matches top markets, along with early-stage equity allocations.",
  },
  {
    icon: "💻",
    title: "Tech Stipend",
    description: "Up to $3,000 workspace setup budget, including laptops, desk, and lighting requirements.",
  },
];

/**
 * CareersPage Component.
 * Features listings of job positions, supports job submission state timers,
 * and renders company culture summaries using custom layout cards.
 */
export default function CareersPage() {
  // Pending application job title tracking state
  const [appliedJob, setAppliedJob] = useState<string | null>(null);

  /**
   * Action handler simulating career application submission.
   */
  const handleApply = (title: string) => {
    setAppliedJob(title);
    setTimeout(() => {
      setAppliedJob(null);
      alert(`Application submitted successfully for: ${title}`);
    }, 1000); // 1s simulation timer delay
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground antialiased">
      {/* Navigation header bar */}
      <Navbar />

      <main className="flex-grow">
        {/* Header Introduction Section */}
        <section className="relative overflow-hidden pt-20 pb-12 sm:pt-28">
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(128,128,128,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.02)_1px,transparent_1px)] bg-[size:32px_32px]" />
          
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <span className="inline-flex items-center rounded-full bg-brand/10 px-3.5 py-1 text-xs font-semibold text-brand dark:bg-brand/20">
              Careers Portal
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-5xl md:text-6xl">
              Build the future of SaaS
            </h1>
            <p className="max-w-2xl mx-auto text-base text-neutral-500 dark:text-neutral-400 sm:text-lg">
              Join a high-momentum group of builders building cutting-edge design templates and infrastructure assets.
            </p>
          </div>
        </section>

        {/* Culture & Perks grid section */}
        <section className="py-16 sm:py-20 border-t border-border/40 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-16">
            <h2 className="text-3xl font-extrabold text-neutral-900 dark:text-neutral-50 tracking-tight">
              Why LaunchKit?
            </h2>
            <p className="max-w-xl mx-auto text-sm text-neutral-500 dark:text-neutral-400">
              We focus on speed, design quality, and providing an environment where engineers can thrive.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {perks.map((perk, idx) => (
              <Card key={idx} hoverable={false} className="border-border/60 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md text-center">
                <CardHeader className="p-6 pb-2">
                  <div className="text-4xl mb-4">{perk.icon}</div>
                  <CardTitle className="text-lg font-bold">{perk.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0 text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  {perk.description}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Open Job Roles list section */}
        <section id="roles" className="py-16 sm:py-20 bg-neutral-50/50 border-t border-border/40 dark:bg-neutral-900/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center space-y-3">
              <h2 className="text-3xl font-extrabold text-neutral-900 dark:text-neutral-50 tracking-tight">
                Current Job Openings
              </h2>
              <p className="max-w-xl mx-auto text-sm text-neutral-500 dark:text-neutral-400">
                Explore our open developer and designer roles and submit an application.
              </p>
            </div>

            <div className="space-y-6">
              {openJobs.map((job) => (
                <Card key={job.id} hoverable={true} className="border-border/60 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md">
                  <CardContent className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        {/* Styled badges specifying department name and job type */}
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-brand/10 text-brand rounded px-2 py-0.5">
                          {job.department}
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400 rounded px-2 py-0.5">
                          {job.type}
                        </span>
                      </div>
                      
                      <CardTitle className="text-base font-semibold">
                        {job.title}
                      </CardTitle>
                      
                      <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-400 font-medium">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <DollarSign className="h-3.5 w-3.5" />
                          {job.salary}
                        </span>
                      </div>
                    </div>

                    <div className="flex-shrink-0">
                      <Button
                        variant="primary"
                        onClick={() => handleApply(job.title)}
                        isLoading={appliedJob === job.title}
                      >
                        Apply Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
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
