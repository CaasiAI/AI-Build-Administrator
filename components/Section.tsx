import { type ReactNode } from "react";

type Variant = "light" | "soft" | "dark" | "ink";

type SectionProps = {
  id?: string;
  eyebrow?: string;
  children: ReactNode;
  className?: string;
  variant?: Variant;
  bleed?: boolean;
};

const variants: Record<Variant, string> = {
  light: "bg-bg text-text",
  soft: "bg-bg-soft text-text",
  dark: "bg-graphite text-white",
  ink: "bg-ink text-white",
};

export function Section({
  id,
  eyebrow,
  children,
  className = "",
  variant = "light",
  bleed = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative ${variants[variant]} ${bleed ? "" : "py-28 md:py-36"} ${className}`}
    >
      <div className="relative z-10 mx-auto w-full max-w-page px-6 md:px-10">
        {eyebrow ? (
          <div className="mb-10 flex items-center gap-3 eyebrow text-muted">
            <span className="block h-px w-8 bg-current opacity-40" />
            <span>{eyebrow}</span>
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}
