import React, { ButtonHTMLAttributes, forwardRef } from "react";

/**
 * Prop interface for the custom Button component.
 * Extends the default HTML button attributes to support standard functionalities.
 */
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Visual theme variants:
   * - "primary": Solid brand colored background with a prominent drop shadow.
   * - "secondary": Neutral light/dark background.
   * - "ghost": Transparent borderless background; acts like text but highlights on hover.
   */
  variant?: "primary" | "secondary" | "ghost";
  /**
   * If true, displays a spinning loading indicator and disables user interactions.
   */
  isLoading?: boolean;
}

/**
 * Custom Button Component.
 * Supports loading states, custom visual styling presets, and forwardRef reference integration.
 */
const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className = "",
      variant = "primary",
      isLoading = false,
      disabled,
      children,
      type = "button",
      ...props
    },
    ref
  ) => {
    // Base utility style tokens matching visual design system guidelines
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-button text-sm px-5 py-2.5 active:scale-[0.98]";

    // Style overrides for each visual style theme option
    const variants = {
      primary:
        "bg-brand text-white hover:bg-brand-600 shadow-premium hover:shadow-glow focus-visible:ring-brand",
      secondary:
        "bg-neutral-100 text-neutral-900 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-50 dark:hover:bg-neutral-700 focus-visible:ring-neutral-400",
      ghost:
        "text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-neutral-100 focus-visible:ring-neutral-400",
    };

    // Button interaction is disabled during pending operations or if explicit disabled prop is present
    const isButtonDisabled = disabled || isLoading;

    return (
      <button
        type={type}
        className={`${baseStyles} ${variants[variant]} ${className}`}
        disabled={isButtonDisabled}
        ref={ref}
        {...props}
      >
        {/* Animated SVGLoader shown during isPending/isLoading actions */}
        {isLoading && (
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
