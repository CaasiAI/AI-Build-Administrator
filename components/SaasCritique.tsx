"use client";

import { Section } from "./Section";
import { Reveal, RevealStagger, RevealItem } from "./Reveal";

const CARDS = [
  {
    title: "Someone else's workflow",
    body: "Your team adapts to the platform.",
  },
  {
    title: "Someone else's data model",
    body: "Your operating reality gets forced into vendor-defined structures.",
  },
  {
    title: "Someone else's economics",
    body: "Your costs expand through modules, seats, integrations, renewals, and support layers.",
  },
];

export function SaasCritique() {
  return (
    <Section id="model" eyebrow="The current state" variant="light">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <Reveal>
            <h2 className="display text-[2.5rem] leading-[1.05] sm:text-[3.25rem] md:text-[4rem] lg:text-[4.25rem]">
              SaaS Solved <span className="display-italic">Distribution.</span>
              <br />
              Not Fit.
            </h2>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <Reveal delay={0.1}>
            <div className="space-y-5 text-[1.0625rem] leading-relaxed text-muted md:text-lg">
              <p>SaaS made software easier to buy.</p>
              <p>It did not make software fit the way every business works.</p>
              <p>
                It gave companies the 80%, then left them to patch the rest with licenses,
                admins, integrations, spreadsheets, consultants, and workarounds.
              </p>
              <p>
                That made sense when the last 20% was too expensive to build.
                <br />
                <span className="text-ink">It makes far less sense now.</span>
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Callout */}
      <Reveal delay={0.15}>
        <figure className="mt-24 border-t border-b border-border py-12 md:py-16">
          <blockquote className="display text-[1.75rem] leading-[1.2] text-ink sm:text-[2.25rem] md:text-[2.75rem]">
            <span className="text-muted">&ldquo;</span>
            The 80% was never the product strategy.
            <br />
            <span className="display-italic">It was the cost constraint.</span>
            <span className="text-muted">&rdquo;</span>
          </blockquote>
        </figure>
      </Reveal>

      <RevealStagger className="mt-24 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
        {CARDS.map((c, i) => (
          <RevealItem key={c.title} className="bg-bg">
            <div className="group relative h-full p-8 transition-colors duration-300 hover:bg-bg-soft md:p-10">
              <div className="mb-12 flex items-center justify-between">
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-muted">
                  {String(i + 1).padStart(2, "0")} / 03
                </span>
                <span aria-hidden className="block size-2 rounded-full bg-ink/20 transition-all duration-500 group-hover:bg-blue group-hover:scale-110" />
              </div>
              <h3 className="display text-2xl leading-tight md:text-[1.75rem]">
                {c.title}
              </h3>
              <p className="mt-4 text-muted">{c.body}</p>
            </div>
          </RevealItem>
        ))}
      </RevealStagger>
    </Section>
  );
}
