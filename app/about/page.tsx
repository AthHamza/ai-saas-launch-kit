import React from "react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import CTA from "../../components/sections/CTA";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../../components/ui/Card";
import { Sparkles, Users, Zap, ShieldAlert, Cpu } from "lucide-react";

/**
 * Defines schema for members of the corporate team.
 */
interface TeamMember {
  name: string;
  role: string;
  bio: string;
  avatarLetter: string;
}

// Listing data configurations representing the mock corporate team structure
const team: TeamMember[] = [
  {
    name: "Alex Rivera",
    role: "Co-Founder & CEO",
    bio: "Ex-Stripe Engineering Lead. Obsessed with performance benchmarks and developer onboarding.",
    avatarLetter: "A",
  },
  {
    name: "Sofia Chen",
    role: "Co-Founder & Design Principal",
    bio: "Award-winning interface designer. Crafting glassmorphism, responsive systems, and sleek UX.",
    avatarLetter: "S",
  },
  {
    name: "Marcus Vance",
    role: "Head of Infrastructure",
    bio: "Serverless systems architect. Tuning global edge caching routers for sub-10ms response times at global scale.",
    avatarLetter: "M",
  },
];

// Corporate principles values and benefits description
const values = [
  {
    icon: <Zap className="h-5 w-5 text-brand" />,
    title: "Extreme Speed",
    description: "Time to interactive matters. Every module is optimized to ensure instant loading globally.",
  },
  {
    icon: <Sparkles className="h-5 w-5 text-brand" />,
    title: "Premium Craftsmanship",
    description: "No templates with basic defaults. We construct visually striking, immersive UI aesthetics.",
  },
  {
    icon: <Cpu className="h-5 w-5 text-brand" />,
    title: "Developer Delight",
    description: "Write clean code, deploy smoothly. Providing components that are fully modular and intuitive.",
  },
];

/**
 * AboutPage Component.
 * Implements corporate mission summaries, interactive values grid elements,
 * and cards detailing bio facts of founding members.
 */
export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground antialiased">
      {/* Global site navigation bar */}
      <Navbar />

      <main className="flex-grow">
        {/* Header Section with subtle geometric background matrix */}
        <section className="relative overflow-hidden pt-20 pb-12 sm:pt-28">
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(128,128,128,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.02)_1px,transparent_1px)] bg-[size:32px_32px]" />
          
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <span className="inline-flex items-center rounded-full bg-brand/10 px-3.5 py-1 text-xs font-semibold text-brand dark:bg-brand/20">
              Our Story
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-5xl md:text-6xl">
              Pioneering the SaaS Launchpad
            </h1>
            <p className="max-w-2xl mx-auto text-base text-neutral-500 dark:text-neutral-400 sm:text-lg">
              We started with a simple belief: developer productivity shouldn't compromise on top-tier visual excellence.
            </p>
          </div>
        </section>

        {/* Vision & Mission grid block */}
        <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-border/40">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-extrabold text-neutral-900 dark:text-neutral-50 tracking-tight">
                Our Mission & Vision
              </h2>
              <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed text-sm">
                Deploying modern SaaS solutions usually requires stitching billing, analytics, authentication, and core database components from scratch. This process drains design details and operational momentum.
              </p>
              <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed text-sm">
                LaunchKit bridges the gap by packing premium UI design tokens and pre-integrated application skeletons. Our mission is to empower developers, founders, and creators to launch commercial SaaS projects globally in hours, not months.
              </p>
            </div>
            
            {/* Core Values grid cards list */}
            <div className="grid grid-cols-1 gap-6">
              {values.map((val, idx) => (
                <Card key={idx} hoverable={false} className="border-border/60 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md">
                  <CardContent className="p-6 flex flex-col items-center text-center space-y-3">
                    <div className="rounded-button bg-brand/10 p-3 text-brand">
                      {val.icon}
                    </div>
                    <div className="space-y-1">
                      <CardTitle className="text-base font-semibold">{val.title}</CardTitle>
                      <CardDescription className="text-xs text-neutral-500 dark:text-neutral-400">
                        {val.description}
                      </CardDescription>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team Members Grid Section */}
        <section className="py-16 sm:py-20 bg-neutral-50/50 border-t border-border/40 dark:bg-neutral-900/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
            <div className="text-center space-y-3">
              <h2 className="text-3xl font-extrabold text-neutral-900 dark:text-neutral-50 tracking-tight">
                Meet the Team
              </h2>
              <p className="max-w-xl mx-auto text-sm text-neutral-500 dark:text-neutral-400">
                The engineers and designers driving Next.js performance and digital aesthetics.
              </p>
            </div>

            {/* Profiles grid columns layout */}
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {team.map((member, idx) => (
                <Card key={idx} hoverable={true} className="border-border/60 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md flex flex-col justify-between h-full">
                  <CardHeader className="p-6 pb-4 text-center">
                    {/* CSS dynamic gradient circle avatar badge */}
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-gradient text-xl font-bold text-white shadow-glow mb-4">
                      {member.avatarLetter}
                    </div>
                    <CardTitle className="text-lg font-bold">{member.name}</CardTitle>
                    <CardDescription className="text-xs text-brand font-medium mt-1">
                      {member.role}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-6 pt-0 text-center text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                    {member.bio}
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
