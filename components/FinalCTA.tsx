"use client";

import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { Button } from "./Button";
import { PRIMARY_CTA_LONG, TALK_CTA } from "@/lib/constants";

export function FinalCTA() {
  return (
    <Section id="contact" variant="light">
      <Reveal>
        <h2 className="display text-[2.5rem] leading-[1.02] sm:text-[3.5rem] md:text-[5rem] lg:text-[6rem]">
          The Next System You Buy
          <br />
          <span className="display-italic">Should Actually Fit.</span>
        </h2>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal delay={0.1}>
            <p className="text-[1.0625rem] leading-relaxed text-muted md:text-lg">
              Whether you need net-new software, a better-fit layer over SaaS, or a smarter
              way to reduce software spend, Ferrite Labs gives you a new path forward.
            </p>
          </Reveal>
        </div>
        <div className="lg:col-span-6">
          <Reveal delay={0.15}>
            <ol className="space-y-3">
              {[
                "Start with the workflow.",
                "Map the operating reality.",
                "Build the system around it.",
              ].map((line, i) => (
                <li
                  key={line}
                  className="flex items-baseline gap-3 border-b border-border py-3 text-[1.125rem] text-ink"
                >
                  <span className="font-mono text-[0.7rem] tracking-[0.22em] text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {line}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.2}>
        <div className="mt-12 flex flex-wrap items-center gap-3">
          <Button href="mailto:hello@ferritelabs.com" variant="primary" size="lg">
            {PRIMARY_CTA_LONG}
          </Button>
          <Button href="mailto:hello@ferritelabs.com" variant="secondary" size="lg" arrow={false}>
            {TALK_CTA}
          </Button>
        </div>
      </Reveal>

      <Reveal delay={0.3}>
        <p className="mt-20 max-w-3xl border-t border-border pt-8 font-headline text-[1.5rem] leading-snug text-ink md:text-[1.875rem]">
          Business-native software.{" "}
          <span className="text-muted">Built around your workflow.</span>{" "}
          Operated as a service.{" "}
          <span className="display-italic">Owned by you.</span>
        </p>
      </Reveal>
    </Section>
  );
}
