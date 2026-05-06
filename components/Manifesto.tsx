"use client";

import { motion } from "framer-motion";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

const LINES = [
  ["Software shaped around the", "workflow."],
  ["Data models shaped around the", "business."],
  ["Interfaces shaped around the", "team."],
  ["Operating intelligence that", "belongs to the company."],
];

export function Manifesto() {
  return (
    <Section variant="ink" eyebrow="Manifesto" className="overflow-hidden">
      {/* Animated marquee strip across top */}
      <div className="hairline-dark mb-20" />

      <Reveal>
        <h2 className="display text-[2.5rem] leading-[1.04] text-white sm:text-[3.5rem] md:text-[4.5rem] lg:text-[5.5rem]">
          The Future Is
          <br />
          <span className="display-italic">Better-Fit Software.</span>
        </h2>
      </Reveal>

      <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal delay={0.1}>
            <p className="text-[1.125rem] leading-relaxed text-white/65 md:text-xl">
              The next era of business software will not be defined by more apps.
              <br />
              <span className="text-white">It will be defined by systems that fit.</span>
            </p>
          </Reveal>

          <ul className="mt-10 space-y-2">
            {LINES.map(([before, after], i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-baseline gap-3 border-b border-white/10 py-3 font-headline text-[1.5rem] text-white/85 md:text-[2rem]"
              >
                <span aria-hidden className="size-1.5 rounded-full bg-blue" />
                <span className="flex-1">
                  {before}{" "}
                  <span className="display-italic text-white">{after}</span>
                </span>
              </motion.li>
            ))}
          </ul>
        </div>

        <aside className="lg:col-span-5 lg:pt-12">
          <Reveal delay={0.2}>
            <div className="relative">
              <FerriteCoreVisual />
            </div>
          </Reveal>
        </aside>
      </div>

      <div className="hairline-dark mt-24" />

      {/* Closing two-line statement */}
      <Reveal delay={0.1}>
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          <p className="font-headline text-[1.875rem] leading-tight text-white/55 md:text-[2.5rem]">
            SaaS was built for distribution.
          </p>
          <p className="font-headline text-[1.875rem] leading-tight text-white md:text-[2.5rem]">
            <span className="display-italic">Ferrite is built for fit.</span>
          </p>
        </div>
      </Reveal>
    </Section>
  );
}

function FerriteCoreVisual() {
  return (
    <svg viewBox="0 0 420 420" className="w-full" aria-hidden>
      <defs>
        <radialGradient id="core-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="rgba(61,124,255,0.55)" />
          <stop offset="100%" stopColor="rgba(61,124,255,0)" />
        </radialGradient>
      </defs>
      <circle cx="210" cy="210" r="180" fill="url(#core-glow)" />
      {/* Concentric */}
      {[170, 140, 110, 80].map((r, i) => (
        <motion.circle
          key={r}
          cx="210"
          cy="210"
          r={r}
          stroke="rgba(255,255,255,0.1)"
          fill="none"
          strokeDasharray="2 4"
          initial={{ rotate: 0 }}
          animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
          transition={{ repeat: Infinity, duration: 30 + i * 5, ease: "linear" }}
          style={{ transformOrigin: "210px 210px" }}
        />
      ))}
      {/* Magnetic poles */}
      <line x1="210" y1="40" x2="210" y2="380" stroke="rgba(255,255,255,0.18)" strokeDasharray="3 5" />
      <line x1="40" y1="210" x2="380" y2="210" stroke="rgba(255,255,255,0.18)" strokeDasharray="3 5" />

      {/* Core */}
      <circle cx="210" cy="210" r="16" fill="#3d7cff" />
      <circle cx="210" cy="210" r="28" fill="none" stroke="rgba(61,124,255,0.6)">
        <animate attributeName="r" values="28;52;28" dur="4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.5;0;0.5" dur="4s" repeatCount="indefinite" />
      </circle>

      {/* Orbiting fragments */}
      {[0, 1, 2, 3].map((i) => (
        <motion.g
          key={i}
          initial={{ rotate: i * 90 }}
          animate={{ rotate: 360 + i * 90 }}
          transition={{ repeat: Infinity, duration: 18 + i * 3, ease: "linear" }}
          style={{ transformOrigin: "210px 210px" }}
        >
          <circle cx={210 + 140} cy="210" r="3.5" fill="#41c7b7" />
        </motion.g>
      ))}
    </svg>
  );
}
