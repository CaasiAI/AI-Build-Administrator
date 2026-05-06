"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Section } from "./Section";
import { Reveal, RevealStagger, RevealItem } from "./Reveal";

const PATHS = [
  {
    code: "01",
    title: "Build What Does Not Exist",
    body: "Launch brand-new software tailored to your exact use case, workflow, data model, and operating flow.",
    examples: [
      "Client portals",
      "Vendor management systems",
      "Internal workflow tools",
      "Compliance systems",
      "Revenue operations tools",
      "Custom dashboards",
      "Service delivery platforms",
      "Operational command centers",
    ],
    cta: "Explore New Software Builds",
    accent: "var(--color-blue)",
  },
  {
    code: "02",
    title: "Extend What Almost Fits",
    body: "Most SaaS tools are not useless. They are incomplete. Ferrite helps companies keep the standardized foundation where SaaS works, then build the missing layer around the workflows, exceptions, approvals, insights, and experiences that SaaS leaves out.",
    aside: "You get the 80%. And the 20%.",
    cta: "Extend Beyond SaaS",
    accent: "var(--color-teal)",
  },
  {
    code: "03",
    title: "Replace What Should Not Be There",
    body: "Many companies are paying for tier 2 and tier 3 tools that solve narrow problems, duplicate functionality, fragment data, and create hidden operational drag.",
    aside: "Fewer tools. Cleaner workflows. Better data ownership. Lower total cost.",
    cta: "Reduce SaaS Sprawl",
    accent: "var(--color-violet)",
  },
] as const;

export function ThreeWays() {
  return (
    <Section id="solutions" eyebrow="Three ways to start" variant="light">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <Reveal>
            <h2 className="display text-[2.5rem] leading-[1.05] sm:text-[3.5rem] md:text-[4.25rem]">
              Three Ways
              <br />
              <span className="display-italic">to Start.</span>
            </h2>
          </Reveal>
        </div>
        <div className="lg:col-span-6 lg:pt-4">
          <Reveal delay={0.1}>
            <p className="text-[1.0625rem] leading-relaxed text-muted md:text-lg">
              Ferrite can meet the buyer at the point of greatest leverage: a new system,
              an incomplete SaaS fit, or the cost pressure of software sprawl.
            </p>
          </Reveal>
        </div>
      </div>

      <RevealStagger className="mt-20 flex flex-col gap-6">
        {PATHS.map((p, i) => (
          <RevealItem key={p.code}>
            <PathCard {...p} index={i} />
          </RevealItem>
        ))}
      </RevealStagger>
    </Section>
  );
}

function PathCard({
  code,
  title,
  body,
  examples,
  aside,
  cta,
  accent,
}: {
  code: string;
  title: string;
  body: string;
  examples?: readonly string[];
  aside?: string;
  cta: string;
  accent: string;
  index: number;
}) {
  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-3xl border border-border bg-bg-soft/40 p-8 md:p-12"
    >
      {/* Accent bar */}
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 w-px"
        style={{ background: `linear-gradient(to bottom, transparent, ${accent}, transparent)` }}
      />
      <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-4">
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-muted">
              {code} / 03
            </span>
            <span aria-hidden className="size-1.5 rounded-full" style={{ background: accent }} />
          </div>
          <h3 className="mt-6 display text-[2rem] leading-[1.08] md:text-[2.5rem]">
            {title}
          </h3>
        </div>

        <div className="md:col-span-7">
          <p className="text-[1.0625rem] leading-relaxed text-muted md:text-lg">{body}</p>

          {examples ? (
            <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-2 md:grid-cols-2">
              {examples.map((e) => (
                <li key={e} className="flex items-center gap-2 text-sm text-ink/85">
                  <span aria-hidden className="size-1 rounded-full bg-ink/30" />
                  {e}
                </li>
              ))}
            </ul>
          ) : null}

          {aside ? (
            <p className="mt-6 display text-[1.5rem] leading-snug text-ink md:text-[1.75rem]">
              {aside}
            </p>
          ) : null}

          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink underline-offset-4 hover:underline"
          >
            {cta}
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
