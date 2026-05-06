"use client";

import { Logo } from "./Logo";

const LINKS = ["Model", "Architecture", "Solutions", "Economics", "Security", "Contact"];

export function Footer() {
  return (
    <footer className="relative bg-ink text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
      <div className="relative mx-auto w-full max-w-page px-6 py-20 md:px-10 md:py-24">
        {/* Mega wordmark */}
        <div
          className="select-none whitespace-nowrap font-headline text-[18vw] leading-none tracking-tightest text-white/[0.06] md:text-[16rem]"
          aria-hidden
        >
          Ferrite&nbsp;Labs
        </div>

        <div className="hairline-dark mt-12" />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <Logo className="size-5 text-white" />
              <span className="font-headline text-xl">Ferrite Labs</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/55">
              Business-native software for companies whose workflows have outgrown SaaS.
            </p>
          </div>

          <nav className="lg:col-span-4" aria-label="Footer">
            <div className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-white/40">
              Explore
            </div>
            <ul className="mt-5 grid grid-cols-2 gap-3">
              {LINKS.map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase()}`}
                    className="text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <div className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-white/40">
              Talk to us
            </div>
            <a
              href="mailto:hello@ferritelabs.com"
              className="mt-5 inline-block font-headline text-2xl text-white hover:opacity-80"
            >
              hello@ferritelabs.com
            </a>
            <p className="mt-3 text-sm text-white/55">
              SaaS was built for distribution.{" "}
              <span className="display-italic font-headline">Ferrite is built for fit.</span>
            </p>
          </div>
        </div>

        <div className="hairline-dark mt-16" />

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-[0.78rem] text-white/40 sm:flex-row sm:items-center">
          <span>© Ferrite Labs. All rights reserved.</span>
          <span className="font-mono uppercase tracking-[0.22em]">
            Business-native software · {new Date().getFullYear()}
          </span>
        </div>
      </div>
    </footer>
  );
}
