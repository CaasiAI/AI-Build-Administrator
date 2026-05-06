"use client";

import { motion } from "framer-motion";
import { Section } from "./Section";
import { Reveal, RevealStagger, RevealItem } from "./Reveal";

const SAAS_COSTS = [
  "Licenses",
  "Integrations",
  "Consultants",
  "Admins",
  "Workarounds",
  "Data fragmentation",
];

const FERRITE = [
  "Dedicated software environment",
  "Owned data model",
  "Managed operation",
  "Continuous improvement",
  "Reduced tool sprawl",
  "Better workflow fit",
];

export function Economics() {
  return (
    <Section id="economics" eyebrow="Economics" variant="soft">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <h2 className="display text-[2.25rem] leading-[1.04] sm:text-[3rem] md:text-[3.875rem] lg:text-[4.25rem]">
              The SaaS Bill Is Bigger
              <br />
              <span className="display-italic">Than the Subscription.</span>
            </h2>
          </Reveal>
        </div>
        <div className="lg:col-span-5 lg:pt-3">
          <Reveal delay={0.1}>
            <p className="text-[1.0625rem] leading-relaxed text-muted md:text-lg">
              The real cost includes the licenses, integrations, admin work, implementation
              partners, renewal pressure, duplicate tools, data cleanup, reporting gaps, and
              manual work required to make generic software behave like your business.
              <br />
              <span className="text-ink">
                Ferrite helps replace fragmented software spend with systems designed around
                the actual operating need.
              </span>
            </p>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.15}>
        <figure className="mt-20 border-t border-b border-border py-10 md:py-14">
          <blockquote className="display text-[1.625rem] leading-snug sm:text-[2.25rem] md:text-[2.5rem]">
            The old model offered{" "}
            <span className="text-muted">80% fit because the last 20%</span>{" "}
            was too expensive.
            <br />
            <span className="display-italic">Ferrite changes that equation.</span>
          </blockquote>
        </figure>
      </Reveal>

      <div className="mt-20 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
        <CostColumn
          variant="saas"
          label="Stacked SaaS"
          sub="What companies actually pay for"
          items={SAAS_COSTS}
        />
        <CostColumn
          variant="ferrite"
          label="Ferrite"
          sub="What companies get instead"
          items={FERRITE}
        />
      </div>
    </Section>
  );
}

function CostColumn({
  variant,
  label,
  sub,
  items,
}: {
  variant: "saas" | "ferrite";
  label: string;
  sub: string;
  items: string[];
}) {
  const isFerrite = variant === "ferrite";

  return (
    <RevealStagger
      stagger={0.05}
      className={`relative rounded-3xl border p-8 md:p-10 ${
        isFerrite ? "border-ink bg-ink text-white" : "border-border bg-bg"
      }`}
    >
      <div className="flex items-center justify-between">
        <span
          className={`font-mono text-[0.7rem] uppercase tracking-[0.22em] ${
            isFerrite ? "text-white/55" : "text-muted"
          }`}
        >
          {sub}
        </span>
        {isFerrite ? (
          <span className="rounded-full bg-blue px-2.5 py-0.5 text-[0.7rem] font-medium text-white">
            New model
          </span>
        ) : (
          <span className="rounded-full border border-border px-2.5 py-0.5 text-[0.7rem] text-muted">
            Today
          </span>
        )}
      </div>

      <h3
        className={`mt-6 display text-[2rem] leading-tight md:text-[2.5rem] ${
          isFerrite ? "text-white" : ""
        }`}
      >
        {label}
      </h3>

      <ul className="mt-8 space-y-3">
        {items.map((item, i) => (
          <RevealItem key={item}>
            <li
              className={`flex items-center justify-between border-b py-3 text-[0.95rem] ${
                isFerrite ? "border-white/10 text-white/85" : "border-border text-ink"
              }`}
            >
              <span className="flex items-center gap-3">
                <span
                  aria-hidden
                  className={`size-1.5 rounded-full ${isFerrite ? "bg-teal" : "bg-amber"}`}
                />
                {item}
              </span>
              {/* Visualization bar to imply cost weight (saas) vs value (ferrite) */}
              <span className="hidden h-1 w-24 overflow-hidden rounded-full sm:block">
                <motion.span
                  className={`block h-full ${isFerrite ? "bg-teal" : "bg-amber"}`}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${isFerrite ? 100 - i * 8 : 35 + i * 11}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, delay: 0.2 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                />
              </span>
            </li>
          </RevealItem>
        ))}
      </ul>
    </RevealStagger>
  );
}
