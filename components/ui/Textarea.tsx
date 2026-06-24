import React, { TextareaHTMLAttributes, forwardRef } from "react";

/**
 * Standard Prop configuration for the Textarea element.
 * Extends default HTML textarea elements.
 */
export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {}

/**
 * Textarea Component.
 * Integrates focus outline ring offsets, minimum sizing bounds, placeholder styling,
 * and passes the native ref downstream to support form state bindings.
 */
const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className = "", ...props }, ref) => {
    return (
      <textarea
        className={`flex min-h-[80px] w-full rounded-button border border-input bg-background px-3 py-2 text-sm text-foreground shadow-subtle transition-all duration-200 placeholder:text-neutral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-transparent disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        ref={ref}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";

export { Textarea };
