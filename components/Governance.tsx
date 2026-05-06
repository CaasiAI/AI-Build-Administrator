"use client";

import { Section } from "./Section";
import { Reveal, RevealStagger, RevealItem } from "./Reveal";

const POINTS = [
  {
    name: "Deployment-aware",
    body: "Ferrite Core is deployed into your operating environment so software can be built around your real systems and constraints.",
  },
  {
    name: "Governed by design",
    body: "Access, changes, updates, and service workflows are designed to be auditable and controlled.",
  },
  {
    name: "Secure connection",
    body: "Ferrite Fabric creates a governed connection between your environment and Ferrite Forge.",
  },
  {
    name: "Continuously serviced",
    body: "Ferrite does not disappear after launch. Ferrite Forge supports ongoing enhancement, maintenance, QA, monitoring, and improvement.",
  },
  {
    name: "Built to evolve",
    body: "Your business will change. Your software should be able to change with it.",
  },
];

export function Governance() {
  return (
    <Section eyebrow="Trust & governance" variant="light">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <h2 className="display text-[2.25rem] leading-[1.04] sm:text-[3rem] md:text-[3.875rem] lg:text-[4.25rem]">
              Built for Real
              <br />
              <span className="display-italic">Operating Environments.</span>
            </h2>
          </Reveal>
        </div>
        <div className="lg:col-span-5 lg:pt-3">
          <Reveal delay={0.1}>
            <p className="text-[1.0625rem] leading-relaxed text-muted md:text-lg">
              Ferrite is designed for companies that care about security, control,
              governance, serviceability, and long-term operational value.
              <br />
              <span className="text-ink">This is not disposable software.</span>
              <br />
              Ferrite systems are designed to be deployed, monitored, improved, and governed.
            </p>
          </Reveal>
        </div>
      </div>

      <RevealStagger className="mt-20 divide-y divide-border border-t border-b border-border">
        {POINTS.map((p, i) => (
          <RevealItem key={p.name}>
            <article className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:gap-12 md:py-10">
              <div className="md:col-span-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span aria-hidden className="block h-px w-8 bg-border" />
                </div>
                <h3 className="mt-3 display text-[1.5rem] leading-tight md:text-[1.875rem]">
                  {p.name}
                </h3>
              </div>
              <div className="md:col-span-8">
                <p className="text-[1.0625rem] leading-relaxed text-muted md:text-lg">
                  {p.body}
                </p>
              </div>
            </article>
          </RevealItem>
        ))}
      </RevealStagger>
    </Section>
  );
}
