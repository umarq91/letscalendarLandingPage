'use client';

import { motion } from 'framer-motion';

const BLUE = '#2B2BFF';
const INK = '#0A0A0A';
const PAPER = '#F7F6F2';

const NODES = [
  { x: 60, label: 'compose' },
  { x: 200, label: 'your smtp' },
  { x: 340, label: 'batches' },
  { x: 480, label: 'inboxes' },
];
const Y = 60;

/**
 * Horizontal delivery pipeline with a pulse of data travelling node-to-node — used
 * on the how-it-works page to show compose → SMTP → throttled batches → inboxes.
 */
export function Pipeline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 540 130" className={className} role="img" aria-label="Delivery pipeline from compose to inboxes">
      {/* base wire */}
      <line x1={NODES[0].x} y1={Y} x2={NODES[NODES.length - 1].x} y2={Y} stroke={INK} strokeOpacity={0.2} strokeWidth={2} />

      {/* travelling pulse */}
      <motion.circle
        cy={Y}
        r={5}
        fill={BLUE}
        animate={{ cx: [NODES[0].x, NODES[NODES.length - 1].x] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.circle
        cy={Y}
        r={14}
        fill={BLUE}
        fillOpacity={0.15}
        animate={{ cx: [NODES[0].x, NODES[NODES.length - 1].x] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {NODES.map((n, i) => (
        <g key={n.label}>
          <motion.rect
            x={n.x - 20}
            y={Y - 20}
            width={40}
            height={40}
            rx={4}
            fill={PAPER}
            stroke={INK}
            strokeWidth={2}
            animate={{ scale: [1, 1.14, 1] }}
            transition={{
              duration: 2.6,
              repeat: Infinity,
              ease: 'easeInOut',
              times: [0, 0.5, 1],
              delay: (i / (NODES.length - 1)) * 2.6 - 0.1,
            }}
            style={{ transformOrigin: `${n.x}px ${Y}px` }}
          />
          <circle cx={n.x} cy={Y} r={6} fill={BLUE} />
          <text
            x={n.x}
            y={Y + 42}
            textAnchor="middle"
            fontSize={11}
            fill={INK}
            style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'var(--font-body)' }}
          >
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
