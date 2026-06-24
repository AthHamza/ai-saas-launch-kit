import React, { InputHTMLAttributes, forwardRef } from "react";

/**
 * Standard Prop configuration for the Input element.
 * Extends default HTML input elements.
 */
export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

/**
 * Input Component.
 * Integrates focus outline ring offsets, disabled states, placeholder styling,
 * and passes the native ref downstream to support React-Hook-Form bindings.
 */
const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", type = "text", ...props }, ref) => {
    return (
      <input
        type={type}
        className={`flex w-full rounded-button border border-input bg-background px-3 py-2 text-sm text-foreground shadow-subtle transition-all duration-200 file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-neutral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-transparent disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        ref={ref}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";

export { Input };
