"use client";

import { motion, useReducedMotion } from "framer-motion";

const FRAGMENTS = [
  { label: "CRM", x: 14, y: 22 },
  { label: "ERP", x: 6, y: 48 },
  { label: "Ops", x: 22, y: 70 },
  { label: "Finance", x: 12, y: 88 },
  { label: "CS", x: 30, y: 32 },
  { label: "Analytics", x: 4, y: 14 },
];

export function FragmentToFrameVisual() {
  const reduced = useReducedMotion();

  return (
    <div className="relative aspect-[5/4] w-full">
      {/* Soft glow */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 70% 50%, rgba(61,124,255,0.18), transparent 60%), radial-gradient(35% 35% at 25% 60%, rgba(65,199,183,0.10), transparent 70%)",
        }}
      />

      <svg
        viewBox="0 0 800 640"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        <defs>
          <linearGradient id="frame-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#091527" />
            <stop offset="100%" stopColor="#141a20" />
          </linearGradient>
          <linearGradient id="line-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(16,20,25,0.0)" />
            <stop offset="50%" stopColor="rgba(16,20,25,0.35)" />
            <stop offset="100%" stopColor="rgba(61,124,255,0.7)" />
          </linearGradient>
          <radialGradient id="halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(61,124,255,0.45)" />
            <stop offset="60%" stopColor="rgba(61,124,255,0.06)" />
            <stop offset="100%" stopColor="rgba(61,124,255,0)" />
          </radialGradient>
          <filter id="soft-shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>

        {/* Flow lines from fragments → frame */}
        {FRAGMENTS.map((f, i) => {
          const sx = (f.x / 100) * 800;
          const sy = (f.y / 100) * 640;
          const cx = 480;
          const cy = 320;
          return (
            <motion.path
              key={f.label}
              d={`M ${sx} ${sy} C ${sx + 140} ${sy}, ${cx - 220} ${cy + (i - 2) * 12}, ${cx} ${cy}`}
              stroke="url(#line-grad)"
              strokeWidth="1.25"
              fill="none"
              strokeDasharray="2 6"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={reduced ? { pathLength: 1, opacity: 1 } : { pathLength: 1, opacity: 0.85 }}
              transition={{ duration: 1.6, delay: 0.4 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            />
          );
        })}

        {/* Halo behind Frame */}
        <circle cx="540" cy="320" r="220" fill="url(#halo)" />

        {/* Frame container */}
        <motion.g
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <rect
            x="380"
            y="180"
            width="320"
            height="280"
            rx="20"
            fill="url(#frame-grad)"
            filter="url(#soft-shadow)"
            opacity="0.18"
            transform="translate(8 10)"
          />
          <rect
            x="380"
            y="180"
            width="320"
            height="280"
            rx="20"
            fill="url(#frame-grad)"
          />
          <rect
            x="380"
            y="180"
            width="320"
            height="280"
            rx="20"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
          />

          {/* Frame internal layout */}
          <g opacity="0.85">
            <rect x="400" y="208" width="120" height="6" rx="3" fill="rgba(255,255,255,0.55)" />
            <rect x="400" y="222" width="60" height="6" rx="3" fill="rgba(255,255,255,0.25)" />

            <rect x="400" y="252" width="280" height="60" rx="10" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.08)" />
            <circle cx="420" cy="282" r="6" fill="#3d7cff" />
            <rect x="436" y="276" width="120" height="5" rx="2.5" fill="rgba(255,255,255,0.55)" />
            <rect x="436" y="287" width="80" height="5" rx="2.5" fill="rgba(255,255,255,0.22)" />
            <rect x="640" y="276" width="30" height="12" rx="6" fill="rgba(65,199,183,0.65)" />

            <rect x="400" y="328" width="135" height="100" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.07)" />
            <rect x="412" y="344" width="60" height="5" rx="2.5" fill="rgba(255,255,255,0.45)" />
            <rect x="412" y="356" width="40" height="5" rx="2.5" fill="rgba(255,255,255,0.22)" />
            <path
              d="M412 410 L432 388 L452 396 L472 372 L492 380 L512 360"
              stroke="#41c7b7"
              strokeWidth="1.5"
              fill="none"
            />

            <rect x="545" y="328" width="135" height="100" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.07)" />
            <rect x="557" y="344" width="60" height="5" rx="2.5" fill="rgba(255,255,255,0.45)" />
            <rect x="557" y="356" width="40" height="5" rx="2.5" fill="rgba(255,255,255,0.22)" />
            <g>
              <circle cx="612" cy="390" r="22" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
              <motion.circle
                cx="612"
                cy="390"
                r="22"
                fill="none"
                stroke="#3d7cff"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray="138.23"
                initial={{ strokeDashoffset: 138.23 }}
                animate={{ strokeDashoffset: 41.4 }}
                transition={{ duration: 2, delay: 1, ease: [0.22, 1, 0.36, 1] }}
              />
            </g>
          </g>

          {/* Top bar dots */}
          <g>
            <circle cx="396" cy="196" r="3" fill="rgba(255,255,255,0.25)" />
            <circle cx="406" cy="196" r="3" fill="rgba(255,255,255,0.25)" />
            <circle cx="416" cy="196" r="3" fill="rgba(255,255,255,0.25)" />
          </g>

          <text
            x="680"
            y="200"
            textAnchor="end"
            className="fill-white/40"
            style={{ fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: "0.18em" }}
          >
            FERRITE FRAME
          </text>
        </motion.g>

        {/* Underline labels: Core / Fabric / Forge */}
        <g style={{ fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: "0.22em" }}>
          <text x="400" y="492" className="fill-ink/55">CORE</text>
          <text x="510" y="492" className="fill-ink/55">FABRIC</text>
          <text x="640" y="492" className="fill-ink/55">FORGE</text>
          <line x1="380" y1="478" x2="700" y2="478" stroke="rgba(16,20,25,0.18)" strokeDasharray="2 4" />
        </g>

        {/* Fragment tiles */}
        {FRAGMENTS.map((f, i) => {
          const x = (f.x / 100) * 800;
          const y = (f.y / 100) * 640;
          return (
            <motion.g
              key={`tile-${f.label}`}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 * i, ease: [0.22, 1, 0.36, 1] }}
            >
              <rect
                x={x - 40}
                y={y - 14}
                width="78"
                height="28"
                rx="6"
                fill="rgba(16,20,25,0.04)"
                stroke="rgba(16,20,25,0.18)"
              />
              <circle cx={x - 28} cy={y} r="3" fill="rgba(16,20,25,0.45)" />
              <text
                x={x - 18}
                y={y + 3.5}
                style={{ fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: "0.16em" }}
                className="fill-ink/70"
              >
                {f.label.toUpperCase()}
              </text>
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}
