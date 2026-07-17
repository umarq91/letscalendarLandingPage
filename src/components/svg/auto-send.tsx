'use client';

import { motion } from 'framer-motion';

const BLUE = '#2B2BFF';
const INK = '#0A0A0A';
const PAPER = '#F7F6F2';

const RAYS = 8;
const LOOP = 2.6;

/**
 * "Auto-sending" motif: a hub that continuously fans paper planes outward in every
 * direction with expanding pulse rings behind them — a batch draining itself.
 */
export function AutoSend({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 300" className={className} role="img" aria-label="Automatically sending invites outward">
      {/* expanding pulse rings */}
      {[0, 1, 2].map((i) => (
        <motion.circle
          key={`ring-${i}`}
          cx={150}
          cy={150}
          r={40}
          fill="none"
          stroke={BLUE}
          strokeWidth={1.5}
          animate={{ r: [40, 130], opacity: [0.5, 0] }}
          transition={{ duration: LOOP, repeat: Infinity, ease: 'easeOut', delay: (i * LOOP) / 3 }}
        />
      ))}

      {/* rotating dashed orbit */}
      <motion.circle
        cx={150}
        cy={150}
        r={100}
        fill="none"
        stroke={INK}
        strokeOpacity={0.2}
        strokeWidth={1.5}
        strokeDasharray="3 8"
        animate={{ rotate: 360 }}
        transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '150px 150px' }}
      />

      {/* fanned paper planes */}
      {Array.from({ length: RAYS }).map((_, i) => {
        const angle = (i / RAYS) * Math.PI * 2;
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);
        return (
          <motion.g
            key={`plane-${i}`}
            initial={{ opacity: 0 }}
            animate={{
              x: [0, dx * 118],
              y: [0, dy * 118],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: LOOP,
              repeat: Infinity,
              ease: 'easeOut',
              delay: (i / RAYS) * (LOOP / 2),
              opacity: { duration: LOOP, repeat: Infinity, delay: (i / RAYS) * (LOOP / 2), times: [0, 0.15, 0.7, 1] },
            }}
          >
            <g transform={`translate(150 150) rotate(${(angle * 180) / Math.PI})`}>
              <path d="M0,-5 L12,0 L0,5 L3,0 Z" fill={INK} />
            </g>
          </motion.g>
        );
      })}

      {/* hub */}
      <circle cx={150} cy={150} r={34} fill={INK} />
      <g transform="translate(150 150)">
        <rect x={-15} y={-10} width={30} height={20} rx={2} fill={PAPER} />
        <path d="M-15,-8 L0,3 L15,-8" fill="none" stroke={INK} strokeWidth={2} />
      </g>
    </svg>
  );
}
