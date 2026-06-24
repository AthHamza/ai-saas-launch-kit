import React, { HTMLAttributes, forwardRef } from "react";

/**
 * Prop interface configuration for the Card container.
 */
export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** If true, adds micro-interactions on hover (slight lift offset and glow boundary) */
  hoverable?: boolean;
  /** If true, overlays a semi-translucent glass background style with blur filters */
  glass?: boolean;
  /** If true, clips content overflowing the card border radius */
  overflowHidden?: boolean;
}

/**
 * Core Card wrapper component.
 * Incorporates glassmorphism and subtle elevation transforms based on user interaction states.
 */
const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className = "", hoverable = true, glass = true, overflowHidden = true, children, ...props }, ref) => {
    const baseStyles = `rounded-card border transition-all duration-300 ${overflowHidden ? "overflow-hidden" : ""}`;
    
    // Glassmorphism tokens: translucent backdrop filter blur combined with light/dark border overlays
    const glassStyles = glass
      ? "bg-white/30 dark:bg-neutral-950/40 backdrop-blur-md border-white/20 dark:border-neutral-800/30 shadow-glass"
      : "bg-white dark:bg-neutral-900 border-border shadow-subtle";

    // Lift scale transforms and hover glows to enhance visual depth
    const hoverStyles = hoverable
      ? "hover:translate-y-[-4px] hover:shadow-premium hover:border-brand/20 dark:hover:border-brand/30"
      : "";

    return (
      <div
        ref={ref}
        className={`${baseStyles} ${glassStyles} ${hoverStyles} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);
Card.displayName = "Card";

/**
 * Card Header subcomponent.
 * Containers title, subtitle, and layout spacing structures.
 */
export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {}
const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className = "", ...props }, ref) => (
    <div
      ref={ref}
      className={`p-6 flex flex-col space-y-1.5 ${className}`}
      {...props}
    />
  )
);
CardHeader.displayName = "CardHeader";

/**
 * Card Title subcomponent.
 * Implements styling for standard headers inside card structures.
 */
export interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {}
const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className = "", ...props }, ref) => (
    <h3
      ref={ref}
      className={`text-lg font-semibold leading-none tracking-tight text-neutral-900 dark:text-neutral-50 ${className}`}
      {...props}
    />
  )
);
CardTitle.displayName = "CardTitle";

/**
 * Card Description subcomponent.
 * Outputs metadata or helper descriptions inside the card headers.
 */
export interface CardDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {}
const CardDescription = forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ className = "", ...props }, ref) => (
    <p
      ref={ref}
      className={`text-sm text-neutral-500 dark:text-neutral-400 ${className}`}
      {...props}
    />
  )
);
CardDescription.displayName = "CardDescription";

/**
 * Main Card Content body container.
 */
export interface CardContentProps extends HTMLAttributes<HTMLDivElement> {}
const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
  ({ className = "", ...props }, ref) => (
    <div ref={ref} className={`p-6 pt-0 ${className}`} {...props} />
  )
);
CardContent.displayName = "CardContent";

/**
 * Card Footer container.
 * Typically hosts buttons, external links, or metadata labels at the bottom.
 */
export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {}
const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className = "", ...props }, ref) => (
    <div
      ref={ref}
      className={`p-6 pt-0 flex items-center ${className}`}
      {...props}
    />
  )
);
CardFooter.displayName = "CardFooter";

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };
