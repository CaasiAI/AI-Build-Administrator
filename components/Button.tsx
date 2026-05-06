"use client";

import { type AnchorHTMLAttributes, forwardRef } from "react";
import { ArrowUpRight } from "lucide-react";

type Variant = "primary" | "secondary" | "ghost" | "outline-light";
type Size = "md" | "lg";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
};

const base =
  "group relative inline-flex items-center gap-2 whitespace-nowrap font-body font-medium tracking-tight transition-all duration-300 ease-out-expo will-change-transform";

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[0.9375rem] rounded-full",
  lg: "h-13 px-7 text-base rounded-full py-4",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-bg hover:bg-graphite hover:-translate-y-[1px] shadow-[0_1px_0_rgba(255,255,255,0.06)_inset,0_8px_24px_-12px_rgba(7,16,24,0.6)]",
  secondary:
    "bg-bg text-ink border border-border hover:bg-bg-soft hover:-translate-y-[1px]",
  ghost: "text-ink hover:opacity-70",
  "outline-light":
    "border border-white/20 text-white hover:bg-white hover:text-ink hover:-translate-y-[1px]",
};

export const Button = forwardRef<HTMLAnchorElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", arrow = true, className = "", children, href = "#", ...rest },
  ref,
) {
  return (
    <a
      ref={ref}
      href={href}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...rest}
    >
      <span>{children}</span>
      {arrow ? (
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
          strokeWidth={1.5}
        />
      ) : null}
    </a>
  );
});
