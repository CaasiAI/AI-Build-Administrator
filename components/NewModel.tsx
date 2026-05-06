"use client";

import { motion } from "framer-motion";
import { Section } from "./Section";
import { Reveal, RevealStagger, RevealItem } from "./Reveal";

const SUPPORTING = ["Not the vendor.", "Not the roadmap.", "Not the pricing tier.", "Not the default object model."];

export function NewModel() {
  return (
    <Section variant="ink" eyebrow="The new model" className="overflow-hidden">
      {/* Subtle dotted grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
      {/* Drifting magnetic field accent */}
      <MagneticField />

      <div className="relative grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <Reveal>
            <h2 className="display text-[2.75rem] leading-[1.04] text-white sm:text-[3.5rem] md:text-[4.5rem] lg:text-[5rem]">
              Business-Native
              <br />
              <span className="display-italic text-white/85">Software.</span>
            </h2>
          </Reveal>
        </div>

        <div className="lg:col-span-5 lg:pt-3">
          <Reveal delay={0.1}>
            <div className="space-y-5 text-[1.0625rem] leading-relaxed text-white/65 md:text-lg">
              <p>
                Ferrite Labs gives companies a new path between off-the-shelf SaaS and
                traditional custom development.
              </p>
              <p>
                We build software around how your business actually operates, deploy it
                into your environment, connect it to our service engine, and continuously
                improve it as your needs evolve.
              </p>
              <p className="text-white/40">
                Not another rented app.
                <br />
                Not a one-time custom build.
              </p>
              <p className="text-white">
                A managed software capability built around your business.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="hairline-dark mt-28" />

      <Reveal>
        <p className="mt-20 max-w-3xl display text-[2.25rem] leading-[1.1] text-white sm:text-[3rem] md:text-[3.75rem]">
          Your business should
          <br />
          <span className="display-italic">define the software.</span>
        </p>
      </Reveal>

      <RevealStagger className="mt-12 grid max-w-2xl grid-cols-1 gap-2 sm:grid-cols-2">
        {SUPPORTING.map((line) => (
          <RevealItem key={line}>
            <div className="flex items-start gap-3 border-l border-white/15 py-2 pl-4 text-white/70">
              <motion.span
                initial={{ scale: 0.6, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                aria-hidden
                className="mt-2.5 inline-block size-1.5 rounded-full bg-blue"
              />
              <span>{line}</span>
            </div>
          </RevealItem>
        ))}
      </RevealStagger>
    </Section>
  );
}

function MagneticField() {
  return (
    <div aria-hidden className="pointer-events-none absolute -right-24 top-12 hidden md:block">
      <svg width="540" height="540" viewBox="0 0 540 540" fill="none">
        <defs>
          <radialGradient id="mf-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="rgba(61,124,255,0.45)" />
            <stop offset="60%" stopColor="rgba(61,124,255,0.06)" />
            <stop offset="100%" stopColor="rgba(61,124,255,0)" />
          </radialGradient>
        </defs>
        <circle cx="270" cy="270" r="180" fill="url(#mf-glow)" />
        {Array.from({ length: 7 }).map((_, i) => (
          <motion.ellipse
            key={i}
            cx="270"
            cy="270"
            rx={60 + i * 28}
            ry={140 + i * 12}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
            initial={{ rotate: -10 }}
            animate={{ rotate: [-10, 10, -10] }}
            transition={{
              duration: 16 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.2,
            }}
            style={{ transformOrigin: "270px 270px" }}
          />
        ))}
        <circle cx="270" cy="270" r="3" fill="#3d7cff" />
      </svg>
    </div>
  );
}
