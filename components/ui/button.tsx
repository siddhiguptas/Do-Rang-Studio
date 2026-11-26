import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "terracotta" | "crochet" | "art" | "whatsapp";
  size?: "sm" | "md" | "lg" | "icon";
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", isLoading, children, disabled, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

    const variants = {
      primary: "bg-brand-brown text-brand-cream hover:bg-[#4E3F33] focus-visible:ring-brand-brown shadow-soft",
      secondary: "bg-brand-creamDark text-brand-brown hover:bg-[#E5DDCB] border border-brand-border",
      outline: "border border-brand-border bg-transparent text-brand-brown hover:bg-brand-creamDark",
      ghost: "bg-transparent text-brand-brown hover:bg-brand-creamDark",
      terracotta: "bg-brand-terracotta text-white hover:bg-brand-terracottaDark focus-visible:ring-brand-terracotta shadow-soft",
      crochet: "bg-crochet-primary text-white hover:bg-[#6C795E] focus-visible:ring-crochet-primary shadow-soft",
      art: "bg-art-primary text-white hover:bg-[#4E3F33] focus-visible:ring-art-primary shadow-soft",
      whatsapp: "bg-[#25D366] text-white hover:bg-[#20BA5C] focus-visible:ring-[#25D366] shadow-soft font-semibold",
    };

    const sizes = {
      sm: "text-xs px-3.5 py-1.5 gap-1.5",
      md: "text-sm px-5 py-2.5 gap-2",
      lg: "text-base px-7 py-3.5 gap-2.5",
      icon: "h-10 w-10 p-2",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && (
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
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
