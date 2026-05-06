"use client";

import { Section } from "./Section";
import { Reveal, RevealStagger, RevealItem } from "./Reveal";
import { FerriteFrameMock } from "./FerriteFrameMock";

const POINTS = [
  {
    title: "Own the software",
    body: "Your systems are shaped around how your company actually works.",
  },
  {
    title: "Own the data model",
    body: "Your operating reality is not forced into someone else's schema.",
  },
  {
    title: "Own the workflow intelligence",
    body: "Your unique way of working becomes a reusable, improvable, compounding asset.",
  },
  {
    title: "Own the path forward",
    body: "Your software can evolve as the business changes, without waiting on a vendor roadmap.",
  },
];

export function Ownership() {
  return (
    <Section id="why" eyebrow="Ownership" variant="light">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <h2 className="display text-[2.25rem] leading-[1.04] sm:text-[3rem] md:text-[3.875rem] lg:text-[4.25rem]">
              Your Software Should Work for You.
              <br />
              <span className="display-italic">So Should Your Data.</span>
            </h2>
          </Reveal>
        </div>
        <div className="lg:col-span-5 lg:pt-3">
          <Reveal delay={0.1}>
            <p className="text-[1.0625rem] leading-relaxed text-muted md:text-lg">
              Your workflows are not generic.
              <br />
              Your customer paths, approval rules, exceptions, operational signals, and
              decision patterns are part of what makes your business valuable.
              <br />
              <span className="text-ink">
                Ferrite helps you turn that operating reality into software you control.
              </span>
            </p>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.15}>
        <div className="mt-16">
          <FerriteFrameMock />
        </div>
      </Reveal>

      <RevealStagger className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {POINTS.map((p, i) => (
          <RevealItem key={p.title}>
            <div className="border-t border-border pt-6">
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-muted">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 display text-[1.5rem] leading-tight md:text-[1.75rem]">
                {p.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.body}</p>
            </div>
          </RevealItem>
        ))}
      </RevealStagger>
    </Section>
  );
}
