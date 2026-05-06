"use client";

import { motion } from "framer-motion";

/**
 * Architectural plane diagram showing Frame ↓ Core ↔ Fabric ↔ Forge.
 * Designed to feel like an infra-grade system map, not a product mock.
 */
export function ArchitectureDiagram() {
  return (
    <div className="relative w-full">
      {/* Desktop diagram */}
      <div className="hidden md:block">
        <DesktopDiagram />
      </div>
      {/* Mobile vertical */}
      <div className="md:hidden">
        <MobileDiagram />
      </div>
    </div>
  );
}

function DesktopDiagram() {
  return (
    <svg viewBox="0 0 960 560" className="w-full" aria-hidden>
      <defs>
        <linearGradient id="arch-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.3)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.05)" />
        </linearGradient>
        <linearGradient id="lane-blue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3d7cff" stopOpacity="0" />
          <stop offset="50%" stopColor="#3d7cff" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#3d7cff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="lane-h" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#41c7b7" stopOpacity="0.3" />
          <stop offset="50%" stopColor="#8b6dff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#d9a441" stopOpacity="0.3" />
        </linearGradient>
        <filter id="node-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      {/* Plane labels (left) */}
      <g style={{ fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: "0.22em" }}>
        <text x="40" y="80" className="fill-white/35">USERS</text>
        <text x="40" y="180" className="fill-white/35">EXPERIENCE</text>
        <text x="40" y="320" className="fill-white/35">CLIENT-SIDE INFRA</text>
        <text x="40" y="460" className="fill-white/35">CONNECTION · BUILD</text>
      </g>

      {/* Faint plane separators */}
      {[120, 240, 380].map((y) => (
        <line
          key={y}
          x1="40"
          x2="920"
          y1={y}
          y2={y}
          stroke="rgba(255,255,255,0.06)"
          strokeDasharray="2 6"
        />
      ))}

      {/* Client users node row */}
      <g>
        {[280, 360, 440, 520, 600, 680].map((x, i) => (
          <motion.g
            key={x}
            initial={{ opacity: 0, y: -6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
          >
            <circle cx={x} cy="80" r="6" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.3)" />
          </motion.g>
        ))}
        <text
          x="480"
          y="46"
          textAnchor="middle"
          className="fill-white/55"
          style={{ fontFamily: "var(--font-body)", fontSize: 12 }}
        >
          Client Users
        </text>
      </g>

      {/* Vertical flow Users → Frame → Core */}
      <motion.path
        d="M480 90 L480 170"
        stroke="url(#lane-blue)"
        strokeWidth="1.25"
        fill="none"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.4 }}
      />
      <motion.path
        d="M480 250 L480 320"
        stroke="url(#lane-blue)"
        strokeWidth="1.25"
        fill="none"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.8 }}
      />

      {/* Frame node (center top) */}
      <Node
        x={340}
        y={180}
        width={280}
        height={70}
        title="Ferrite Frame"
        sub="Experience layer"
        accent="#3d7cff"
        delay={0.2}
      />

      {/* Core node */}
      <Node
        x={300}
        y={320}
        width={360}
        height={80}
        title="Ferrite Core"
        sub="Client-side infrastructure"
        accent="#41c7b7"
        delay={0.5}
      />

      {/* Horizontal lane connecting Core ↔ Fabric ↔ Forge */}
      <motion.path
        d="M120 460 L840 460"
        stroke="url(#lane-h)"
        strokeWidth="1.25"
        fill="none"
        strokeDasharray="3 6"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, delay: 1 }}
      />

      {/* Travelling pulse along horizontal lane */}
      <motion.circle
        r="3"
        fill="#8b6dff"
        initial={{ cx: 120, cy: 460, opacity: 0 }}
        whileInView={{ cx: 840, cy: 460, opacity: [0, 1, 1, 0] }}
        viewport={{ once: false }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear", delay: 1.5 }}
      />

      {/* Vertical drop from Core into Fabric */}
      <motion.path
        d="M480 400 L480 460"
        stroke="rgba(139,109,255,0.45)"
        strokeWidth="1.25"
        fill="none"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 1.1 }}
      />

      {/* Fabric node */}
      <Node
        x={400}
        y={440}
        width={160}
        height={50}
        title="Ferrite Fabric"
        sub="Connection"
        accent="#8b6dff"
        delay={1.2}
        compact
      />

      {/* Forge node */}
      <Node
        x={680}
        y={420}
        width={200}
        height={90}
        title="Ferrite Forge"
        sub="Production & service"
        accent="#d9a441"
        delay={1.4}
      />

      {/* Forge subnodes */}
      <g style={{ fontFamily: "var(--font-mono)", fontSize: 8, letterSpacing: "0.18em" }}>
        {["BUILD", "TEST", "SERVICE", "MONITOR"].map((label, i) => (
          <motion.g
            key={label}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.8 + i * 0.08 }}
          >
            <circle cx={700 + i * 45} cy={530} r="3" fill="rgba(217,164,65,0.55)" />
            <text x={700 + i * 45} y={548} textAnchor="middle" className="fill-white/40">
              {label}
            </text>
          </motion.g>
        ))}
      </g>

      {/* Client environment bracket */}
      <motion.g
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1.6 }}
      >
        <path
          d="M100 130 L100 410 M100 130 L120 130 M100 410 L120 410"
          stroke="rgba(255,255,255,0.12)"
          fill="none"
        />
        <text
          x="78"
          y="280"
          transform="rotate(-90 78 280)"
          textAnchor="middle"
          className="fill-white/40"
          style={{ fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: "0.22em" }}
        >
          CLIENT ENVIRONMENT
        </text>
      </motion.g>

      {/* Ferrite environment bracket */}
      <motion.g
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1.7 }}
      >
        <path
          d="M900 410 L900 510 M900 410 L880 410 M900 510 L880 510"
          stroke="rgba(255,255,255,0.12)"
          fill="none"
        />
        <text
          x="922"
          y="460"
          transform="rotate(90 922 460)"
          textAnchor="middle"
          className="fill-white/40"
          style={{ fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: "0.22em" }}
        >
          FERRITE ENVIRONMENT
        </text>
      </motion.g>
    </svg>
  );
}

function Node({
  x,
  y,
  width,
  height,
  title,
  sub,
  accent,
  delay = 0,
  compact = false,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  title: string;
  sub: string;
  accent: string;
  delay?: number;
  compact?: boolean;
}) {
  return (
    <motion.g
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* glow */}
      <rect
        x={x - 4}
        y={y - 4}
        width={width + 8}
        height={height + 8}
        rx="14"
        fill={accent}
        opacity="0.06"
        filter="url(#node-shadow)"
      />
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx="12"
        fill="rgba(255,255,255,0.03)"
        stroke="rgba(255,255,255,0.12)"
      />
      {/* accent bar */}
      <rect x={x} y={y} width="3" height={height} rx="1.5" fill={accent} />
      <text
        x={x + 20}
        y={compact ? y + 22 : y + 28}
        className="fill-white"
        style={{ fontFamily: "var(--font-headline)", fontSize: compact ? 16 : 20 }}
      >
        {title}
      </text>
      <text
        x={x + 20}
        y={compact ? y + 38 : y + 48}
        className="fill-white/55"
        style={{ fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: "0.18em" }}
      >
        {sub.toUpperCase()}
      </text>
      <circle cx={x + width - 16} cy={y + 16} r="2.5" fill={accent}>
        <animate attributeName="opacity" values="0.4;1;0.4" dur="3s" repeatCount="indefinite" />
      </circle>
    </motion.g>
  );
}

function MobileDiagram() {
  const items = [
    { title: "Client Users", sub: "", accent: "#ffffff", border: "rgba(255,255,255,0.2)" },
    { title: "Ferrite Frame", sub: "Experience layer", accent: "#3d7cff" },
    { title: "Ferrite Core", sub: "Client-side infrastructure", accent: "#41c7b7" },
    { title: "Ferrite Fabric", sub: "Connection layer", accent: "#8b6dff" },
    { title: "Ferrite Forge", sub: "Production & service", accent: "#d9a441" },
  ];

  return (
    <div className="relative space-y-3">
      {items.map((it, i) => (
        <motion.div
          key={it.title}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: i * 0.08 }}
          className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-5"
        >
          <span
            aria-hidden
            className="absolute inset-y-3 left-0 w-px"
            style={{ background: it.accent }}
          />
          <div className="font-headline text-xl text-white">{it.title}</div>
          {it.sub ? (
            <div className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-white/55">
              {it.sub}
            </div>
          ) : null}
          {i < items.length - 1 ? (
            <span aria-hidden className="absolute -bottom-3 left-1/2 block h-3 w-px bg-white/15" />
          ) : null}
        </motion.div>
      ))}
    </div>
  );
}
