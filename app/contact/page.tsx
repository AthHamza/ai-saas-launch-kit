"use client";

import React, { useState, FormEvent } from "react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "../../components/ui/Card";
import { Input } from "../../components/ui/Input";
import { Textarea } from "../../components/ui/Textarea";
import Button from "../../components/ui/Button";
import { Mail, MessageSquare, MapPin, CheckCircle2, Clock } from "lucide-react";

/**
 * ContactPage Component.
 * Hosts a contact details sidebar (emails, address, support timetables)
 * and an interactive message inquiry form with loading spinners and validation.
 */
export default function ContactPage() {
  // Input fields state variables
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  
  // Simulated submission loader variables
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  /**
   * Action handler simulating message dispatch to API support logs.
   */
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name && email && message) {
      setIsLoading(true);
      // Simulate API submission server lag
      setTimeout(() => {
        setIsLoading(false);
        setSuccess(true);
        // Clear input values
        setName("");
        setEmail("");
        setMessage("");
      }, 1500); // 1.5s simulated database call latency
    }
  };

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
              Support Center
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-5xl md:text-6xl">
              Get in touch
            </h1>
            <p className="max-w-2xl mx-auto text-base text-neutral-500 dark:text-neutral-400 sm:text-lg">
              Have questions about pricing, features, or custom integration layouts? Drop us a line.
            </p>
          </div>
        </section>

        {/* Content Columns layout */}
        <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-border/40">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            {/* Info Channels columns (Column 1) */}
            <div className="space-y-8 lg:col-span-1">
              <div className="space-y-3">
                <h2 className="text-xl font-bold text-neutral-900 dark:text-neutral-50">
                  Contact Information
                </h2>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">
                  Reach out directly through our dedicated channels.
                </p>
              </div>

              <div className="space-y-6">
                {/* 1. Email channel */}
                <div className="flex items-start gap-4">
                  <div className="rounded-button bg-brand/10 p-2.5 text-brand mt-0.5">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">General Inquiry</h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                      support@launchkit.com
                    </p>
                  </div>
                </div>

                {/* 2. Slack channel */}
                <div className="flex items-start gap-4">
                  <div className="rounded-button bg-brand/10 p-2.5 text-brand mt-0.5">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">Live Dev Slack</h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                      Included with Pro and Enterprise subscriptions.
                    </p>
                  </div>
                </div>

                {/* 3. Address details */}
                <div className="flex items-start gap-4">
                  <div className="rounded-button bg-brand/10 p-2.5 text-brand mt-0.5">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">HQ Headquarters</h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                      100 Innovation Blvd, Suite 400<br />
                      San Francisco, CA 94107
                    </p>
                  </div>
                </div>

                {/* 4. Support Hours */}
                <div className="flex items-start gap-4">
                  <div className="rounded-button bg-brand/10 p-2.5 text-brand mt-0.5">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">Support Hours</h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                      Mon - Fri, 9:00 AM - 6:00 PM PST<br />
                      Emergency support is 24/7/365.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Inquiry Form card container (Columns 2 & 3) */}
            <div className="lg:col-span-2">
              {success ? (
                /* Success feedback layout shown on submit success */
                <Card className="border-brand bg-white/50 dark:bg-neutral-900/50 backdrop-blur-md shadow-glow p-8 text-center space-y-6">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div className="space-y-2">
                    <CardTitle className="text-2xl font-bold">Message Sent!</CardTitle>
                    <CardDescription>
                      Thanks for reaching out! A representative will respond to your inquiry shortly.
                    </CardDescription>
                  </div>
                  <Button variant="secondary" onClick={() => setSuccess(false)}>
                    Send Another Message
                  </Button>
                </Card>
              ) : (
                /* Contact Input Fields Form */
                <Card className="border-border/60 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md shadow-premium">
                  <CardHeader className="p-6">
                    <CardTitle className="text-lg font-bold">Send us a message</CardTitle>
                    <CardDescription className="text-xs text-neutral-500 dark:text-neutral-400">
                      Fill out the form below, and we will get back to you within 24 business hours.
                    </CardDescription>
                  </CardHeader>

                  <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-4 p-6 pt-0">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Name field */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                            Your Name
                          </label>
                          <Input
                            type="text"
                            required
                            placeholder="Jane Doe"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full"
                          />
                        </div>

                        {/* Email field */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                            Email Address
                          </label>
                          <Input
                            type="email"
                            required
                            placeholder="jane@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full"
                          />
                        </div>
                      </div>

                      {/* Message textarea field */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                          Message
                        </label>
                        <Textarea
                          required
                          rows={5}
                          placeholder="Tell us about your project goals or queries..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="w-full"
                        />
                      </div>
                    </CardContent>

                    <CardFooter className="p-6 pt-0">
                      <Button
                        type="submit"
                        variant="primary"
                        className="w-full flex items-center justify-center gap-1.5"
                        isLoading={isLoading}
                      >
                        Submit Message
                      </Button>
                    </CardFooter>
                  </form>
                </Card>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Global site footer */}
      <Footer />
    </div>
  );
}
