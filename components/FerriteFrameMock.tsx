"use client";

import { motion } from "framer-motion";
import { Activity, CheckCircle2, Clock3, Database, GitBranch, ShieldCheck } from "lucide-react";

export function FerriteFrameMock() {
  return (
    <div className="relative">
      {/* Drop shadow */}
      <div
        aria-hidden
        className="absolute -inset-4 -z-10 rounded-[28px]"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 50%, rgba(61,124,255,0.18), transparent 70%)",
        }}
      />

      <div className="relative overflow-hidden rounded-[24px] border border-border bg-graphite text-white shadow-[0_30px_80px_-30px_rgba(7,16,24,0.5)]">
        {/* Window chrome */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-white/20" />
            <span className="size-2.5 rounded-full bg-white/20" />
            <span className="size-2.5 rounded-full bg-white/20" />
          </div>
          <div className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-white/45">
            Ferrite Frame · prod
          </div>
          <div className="font-mono text-[0.65rem] tracking-widest text-white/45">
            v 4.18.0
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-12">
          {/* Sidebar */}
          <aside className="col-span-3 border-r border-white/10 p-4">
            <div className="mb-4 font-mono text-[0.6rem] uppercase tracking-[0.22em] text-white/40">
              Workspace
            </div>
            <ul className="space-y-1.5">
              {["Overview", "Workflows", "Approvals", "Data Objects", "Decisions", "Health"].map(
                (item, i) => (
                  <li
                    key={item}
                    className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-[0.78rem] ${
                      i === 0 ? "bg-white/10 text-white" : "text-white/55"
                    }`}
                  >
                    <span aria-hidden className="size-1 rounded-full bg-current opacity-60" />
                    {item}
                  </li>
                ),
              )}
            </ul>
            <div className="mt-6 rounded-lg border border-white/10 bg-white/[0.03] p-3">
              <div className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-white/45">
                System Health
              </div>
              <div className="mt-2 flex items-center gap-2">
                <span className="relative inline-flex size-2 rounded-full bg-teal">
                  <span className="absolute inset-0 animate-pulse-soft rounded-full bg-teal" />
                </span>
                <span className="text-[0.78rem] text-white/80">All services nominal</span>
              </div>
            </div>
          </aside>

          {/* Main */}
          <main className="col-span-9 p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-headline text-xl">Operating Overview</div>
                <div className="mt-0.5 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-white/40">
                  Mon · Q2 · 11:42 UTC
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-[0.7rem] text-white/65">
                  Owned data
                </span>
                <span className="rounded-full bg-blue/20 px-2.5 py-0.5 text-[0.7rem] text-blue-soft">
                  Live
                </span>
              </div>
            </div>

            {/* Stat row */}
            <div className="mt-5 grid grid-cols-3 gap-3">
              <Stat label="Open tasks" value="34" trend="−6 vs. last week" icon={<Clock3 className="size-3.5" />} />
              <Stat label="Approvals queued" value="7" trend="2 awaiting review" icon={<CheckCircle2 className="size-3.5" />} />
              <Stat label="Workflow health" value="98.2%" trend="+0.4%" accent icon={<Activity className="size-3.5" />} />
            </div>

            {/* Workflow status + signal chart */}
            <div className="mt-4 grid grid-cols-5 gap-3">
              <div className="col-span-3 rounded-lg border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center justify-between">
                  <div className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-white/45">
                    Workflow Status
                  </div>
                  <GitBranch className="size-3.5 text-white/45" />
                </div>
                <div className="mt-3 space-y-2.5">
                  {[
                    { label: "Onboarding · Tier 1", v: 0.82, color: "#3d7cff" },
                    { label: "Renewal · Enterprise", v: 0.64, color: "#41c7b7" },
                    { label: "Exception · Manual", v: 0.34, color: "#d9a441" },
                    { label: "Service · QBR Prep", v: 0.91, color: "#8b6dff" },
                  ].map((w, i) => (
                    <div key={w.label} className="flex items-center gap-3">
                      <span className="w-44 truncate text-[0.78rem] text-white/75">{w.label}</span>
                      <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/8">
                        <motion.span
                          className="absolute inset-y-0 left-0 block rounded-full"
                          style={{ background: w.color }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${w.v * 100}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.4, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </div>
                      <span className="w-10 text-right font-mono text-[0.7rem] text-white/55">
                        {Math.round(w.v * 100)}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-span-2 rounded-lg border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center justify-between">
                  <div className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-white/45">
                    Decision history
                  </div>
                  <Database className="size-3.5 text-white/45" />
                </div>
                <Sparkline />
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-[0.78rem] text-white/65">Decisions / day</span>
                  <span className="font-mono text-[0.78rem] text-white">412</span>
                </div>
              </div>
            </div>

            {/* Bottom row: enhancements + data objects */}
            <div className="mt-3 grid grid-cols-5 gap-3">
              <div className="col-span-3 rounded-lg border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center justify-between">
                  <div className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-white/45">
                    Recent enhancements
                  </div>
                  <ShieldCheck className="size-3.5 text-white/45" />
                </div>
                <ul className="mt-3 space-y-2">
                  {[
                    "Custom approval rule for Tier 2 vendors deployed",
                    "Renewal forecast model retrained",
                    "Exception-handling lane added to onboarding",
                  ].map((line, i) => (
                    <li
                      key={line}
                      className="flex items-start gap-2 text-[0.78rem] text-white/75"
                    >
                      <span aria-hidden className="mt-1.5 size-1 rounded-full bg-teal" />
                      <span className="flex-1">{line}</span>
                      <span className="font-mono text-[0.65rem] text-white/35">
                        {["2h", "1d", "3d"][i]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 rounded-lg border border-white/10 bg-white/[0.03] p-4">
                <div className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-white/45">
                  Data objects
                </div>
                <ul className="mt-3 space-y-2 text-[0.78rem]">
                  {[
                    ["Account", "12,408"],
                    ["Engagement", "3,210"],
                    ["Decision", "8,931"],
                    ["Exception", "184"],
                  ].map(([k, v]) => (
                    <li key={k} className="flex items-center justify-between text-white/75">
                      <span>{k}</span>
                      <span className="font-mono text-white">{v}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  trend,
  accent,
  icon,
}: {
  label: string;
  value: string;
  trend: string;
  accent?: boolean;
  icon: React.ReactNode;
}) {
  return (
    <div
      className={`rounded-lg border p-3 ${
        accent ? "border-blue/40 bg-blue/10" : "border-white/10 bg-white/[0.03]"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-white/45">
          {label}
        </span>
        <span className={accent ? "text-blue-soft" : "text-white/45"}>{icon}</span>
      </div>
      <div className="mt-2 font-headline text-2xl text-white">{value}</div>
      <div className="font-mono text-[0.65rem] text-white/50">{trend}</div>
    </div>
  );
}

function Sparkline() {
  // Smooth sparkline path
  const points = [22, 18, 24, 19, 26, 21, 28, 23, 32, 27, 34, 30, 38];
  const w = 220;
  const h = 64;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const step = w / (points.length - 1);
  const path = points
    .map((p, i) => {
      const x = i * step;
      const y = h - ((p - min) / (max - min)) * (h - 8) - 4;
      return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
  const area = `${path} L ${w} ${h} L 0 ${h} Z`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="mt-2 h-16 w-full" aria-hidden>
      <defs>
        <linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3d7cff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#3d7cff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={area}
        fill="url(#spark-fill)"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.4 }}
      />
      <motion.path
        d={path}
        fill="none"
        stroke="#3d7cff"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}
