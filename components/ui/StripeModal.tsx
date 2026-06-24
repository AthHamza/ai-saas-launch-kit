"use client";
import React, { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CreditCard, Shield, CheckCircle2, X } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "./Card";
import { Input } from "./Input";
import Button from "./Button";

/**
 * Prop interface for the simulated Stripe checkout popup.
 */
interface StripeModalProps {
  /** Controller status to render the modal (true) or unmount it (false) */
  isOpen: boolean;
  /** Triggered when the user closes the modal or aborts the checkout */
  onClose: () => void;
  /** Plan tier label chosen (e.g., "Pro", "Enterprise") */
  planName: string;
  /** Price format displaying the cost (e.g., "$29/mo") */
  planPrice: string;
  /** Triggered after simulated transaction success, returning the updated plan label */
  onSuccess: (plan: string) => void;
}

/**
 * Simulated Stripe Checkout Modal Component.
 * Integrates state validation, custom framer-motion slide animations, and timer-driven
 * feedback sequences to simulate payment gate operations in frontend mockups.
 */
export default function StripeModal({ isOpen, onClose, planName, planPrice, onSuccess }: StripeModalProps) {
  // Input fields state variables
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [cardName, setCardName] = useState("");
  
  // Simulated asynchronous state transitions
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  /**
   * Action handler simulating payment processing logic.
   * Runs validation checks, triggers spinner loading, waits for a mockup lag,
   * then launches success animations before returning to the original container context.
   */
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!cardNumber || !expiry || !cvc || !cardName) return;

    setIsProcessing(true);
    
    // Simulate API request processing latency
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      
      // Simulate success animation step prior to completing checkout callbacks
      setTimeout(() => {
        setIsSuccess(false);
        onSuccess(planName);
        onClose();
        
        // Reset state variables for clean subsequent logins/launches
        setCardNumber("");
        setExpiry("");
        setCvc("");
        setCardName("");
      }, 1800); // 1.8s success screen display delay
    }, 2000); // 2s payment server roundtrip delay
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Dark Overlay with blur backdrop - Animates backdrop fade */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-neutral-950/80 backdrop-blur-sm"
          />

          {/* Modal Content Wrapper - Animates spring-like scale & slide transition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-md"
          >
            <Card className="border-border bg-white dark:bg-neutral-900 shadow-premium overflow-hidden">
              {/* Top-Right Absolute Close Trigger Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 transition-colors p-1 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>

              {isSuccess ? (
                /* Success screen layout - Rendered on successful simulated checkout */
                <div className="p-8 text-center space-y-6 flex flex-col items-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="h-16 w-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center"
                  >
                    <CheckCircle2 className="h-10 w-10" />
                  </motion.div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-neutral-900 dark:text-white">Payment Successful!</h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                      Thank you for upgrading. Your workspace has been updated to the <strong>{planName}</strong> plan.
                    </p>
                  </div>
                  {/* Progress bar tracking success exit countdown */}
                  <div className="w-full h-1 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 1.5 }}
                      className="h-full bg-emerald-500"
                    />
                  </div>
                </div>
              ) : (
                /* Billing Form Panel - Inputs capture details */
                <form onSubmit={handleSubmit}>
                  <CardHeader className="p-6 border-b border-border/40 bg-neutral-50/50 dark:bg-neutral-800/10">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded bg-brand/10 text-brand flex items-center justify-center">
                        <CreditCard className="h-4 w-4" />
                      </div>
                      <div>
                        <CardTitle className="text-base font-bold">Stripe Checkout</CardTitle>
                        <CardDescription className="text-xs">Secure mock subscription payment</CardDescription>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="p-6 space-y-5">
                    {/* Selected Subscription Summary Box */}
                    <div className="rounded-button bg-neutral-50 dark:bg-neutral-950 p-4 border border-border flex justify-between items-center">
                      <div>
                        <p className="text-xs font-bold text-neutral-900 dark:text-white">{planName} Subscription</p>
                        <p className="text-[10px] text-neutral-400">Renews automatically monthly</p>
                      </div>
                      <span className="text-lg font-black text-brand">{planPrice}</span>
                    </div>

                    {/* Form Input fields */}
                    <div className="space-y-4">
                      {/* Name field */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-neutral-600 dark:text-neutral-300">Name on Card</label>
                        <Input
                          type="text"
                          required
                          placeholder="John Doe"
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value)}
                          disabled={isProcessing}
                        />
                      </div>

                      {/* Card Number field with internal icon styling */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-neutral-600 dark:text-neutral-300">Card Number</label>
                        <div className="relative">
                          <CreditCard className="absolute left-3 top-3 h-4 w-4 text-neutral-400" />
                          <Input
                            type="text"
                            required
                            placeholder="4242 4242 4242 4242"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, "").slice(0, 16))}
                            disabled={isProcessing}
                            className="pl-9"
                          />
                        </div>
                      </div>

                      {/* Grid block for Expiry Date and CVC digits */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-neutral-600 dark:text-neutral-300">Expiration</label>
                          <Input
                            type="text"
                            required
                            placeholder="MM / YY"
                            value={expiry}
                            onChange={(e) => setExpiry(e.target.value.slice(0, 5))}
                            disabled={isProcessing}
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-neutral-600 dark:text-neutral-300">CVC</label>
                          <Input
                            type="text"
                            required
                            placeholder="123"
                            value={cvc}
                            onChange={(e) => setCvc(e.target.value.replace(/\D/g, "").slice(0, 3))}
                            disabled={isProcessing}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Trust/Security verification note footer */}
                    <div className="flex gap-2 items-center text-[10px] text-neutral-400">
                      <Shield className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                      <span>Secured connection. Cards are not stored or processed.</span>
                    </div>

                    {/* Submit Pay button */}
                    <Button
                      type="submit"
                      variant="primary"
                      className="w-full flex items-center justify-center gap-1.5 py-2.5"
                      isLoading={isProcessing}
                    >
                      {isProcessing ? "Processing Payment..." : `Pay ${planPrice}`}
                    </Button>
                  </CardContent>
                </form>
              )}
            </Card>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
