"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "./Button";
import { FragmentToFrameVisual } from "./FragmentToFrameVisual";
import { PRIMARY_CTA_LONG, SECONDARY_CTA } from "@/lib/constants";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -60]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate overflow-hidden pt-28 pb-24 md:pt-36 md:pb-32"
    >
      {/* Ambient soft gradients */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 40% at 50% 0%, rgba(61,124,255,0.08), transparent 60%), radial-gradient(40% 35% at 90% 30%, rgba(65,199,183,0.07), transparent 60%)",
        }}
      />

      <motion.div
        style={{ y, opacity }}
        className="mx-auto grid w-full max-w-page grid-cols-1 gap-16 px-6 md:px-10 lg:grid-cols-12 lg:gap-10"
      >
        <div className="lg:col-span-7 lg:pt-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 flex items-center gap-3 eyebrow text-muted"
          >
            <span aria-hidden className="inline-block size-1.5 rounded-full bg-blue" />
            <span>Business-native software</span>
          </motion.div>

          <h1 className="display text-[3.25rem] leading-[1.02] sm:text-[4rem] md:text-[5rem] lg:text-[5.5rem]">
            <RevealLine delay={0.05}>Stop Renting</RevealLine>
            <RevealLine delay={0.15}>Someone Else&rsquo;s</RevealLine>
            <RevealLine delay={0.25}>
              <span className="display-italic">Operating Model</span>
              <span aria-hidden className="ml-3 inline-block h-[0.85em] w-[3px] translate-y-[-0.05em] bg-ink animate-pulse-soft align-middle" />
            </RevealLine>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 max-w-xl text-[1.0625rem] leading-relaxed text-muted md:text-lg"
          >
            For years, companies accepted generic software because building custom systems
            was too expensive, too slow, and too hard to maintain.
            <br />
            <span className="text-ink">That tradeoff is breaking.</span>
            <br />
            Ferrite Labs builds business-native software around your workflows, your data,
            and your operating reality, then operates and improves it as a managed service.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Button href="#contact" variant="primary" size="lg">
              {PRIMARY_CTA_LONG}
            </Button>
            <Button href="#architecture" variant="secondary" size="lg" arrow={false}>
              {SECONDARY_CTA}
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 1.1 }}
            className="mt-14 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:gap-6"
          >
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-muted">
              Proof
            </p>
            <p className="text-[0.95rem] text-ink">
              Custom-fit software. Owned data. Managed operation.{" "}
              <span className="text-muted">Lower total cost than stacked SaaS.</span>
            </p>
          </motion.div>
        </div>

        <div className="lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <FragmentToFrameVisual />
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="pointer-events-none mt-24 hidden items-center justify-center gap-3 md:flex"
      >
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-muted">
          Scroll
        </span>
        <span className="relative block h-8 w-px overflow-hidden bg-border">
          <motion.span
            className="absolute inset-x-0 top-0 h-3 bg-ink"
            animate={{ y: [-12, 32] }}
            transition={{
              repeat: Infinity,
              duration: 1.6,
              ease: "easeInOut",
              repeatDelay: 0.4,
            }}
          />
        </span>
      </motion.div>
    </section>
  );
}

function RevealLine({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className="relative block overflow-hidden">
      <motion.span
        className="block"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}
