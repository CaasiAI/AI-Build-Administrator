"use client";

import { Section } from "./Section";
import { Reveal, RevealStagger, RevealItem } from "./Reveal";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { ARCHITECTURE } from "@/lib/constants";

export function Architecture() {
  return (
    <Section id="architecture" eyebrow="The Ferrite system" variant="ink" className="overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-50" />

      <div className="relative grid grid-cols-1 gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <h2 className="display text-[2.75rem] leading-[1.04] text-white sm:text-[3.5rem] md:text-[4.5rem] lg:text-[5rem]">
              The Ferrite
              <br />
              <span className="display-italic">System.</span>
            </h2>
          </Reveal>
        </div>
        <div className="lg:col-span-5 lg:pt-3">
          <Reveal delay={0.1}>
            <p className="text-[1.0625rem] leading-relaxed text-white/65 md:text-lg">
              Ferrite is not just a faster way to build software.
              <br />
              <span className="text-white">
                It is an architecture for deploying, servicing, and improving business-native
                software at scale.
              </span>
            </p>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.15}>
        <div className="relative mt-20 rounded-3xl border border-white/10 bg-white/[0.02] p-6 md:p-10">
          <ArchitectureDiagram />
        </div>
      </Reveal>

      <RevealStagger className="mt-20 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
        {ARCHITECTURE.map((c) => (
          <RevealItem key={c.name} className="bg-graphite">
            <article className="group relative h-full p-7 transition-colors duration-300 hover:bg-ink">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-white/45">
                  {c.role}
                </span>
                <span
                  aria-hidden
                  className="size-1.5 rounded-full"
                  style={{ background: `var(--color-${c.accent})` }}
                />
              </div>
              <h3 className="mt-8 display text-2xl text-white md:text-[1.75rem]">
                {c.fullName}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">{c.long}</p>
              <p
                className="mt-6 font-mono text-[0.7rem] uppercase tracking-[0.22em]"
                style={{ color: `var(--color-${c.accent})` }}
              >
                {c.short}
              </p>
            </article>
          </RevealItem>
        ))}
      </RevealStagger>

      <Reveal delay={0.1}>
        <p className="mt-16 max-w-3xl font-headline text-[1.5rem] leading-snug text-white/85 sm:text-[1.875rem]">
          Frame is where your team works.{" "}
          <span className="text-white/55">Core runs in your environment.</span>{" "}
          Fabric connects the system.{" "}
          <span className="text-white/55">Forge powers the service.</span>
        </p>
      </Reveal>
    </Section>
  );
}
