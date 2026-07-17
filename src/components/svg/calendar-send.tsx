'use client';

import { motion } from 'framer-motion';

const BLUE = '#2B2BFF';
const INK = '#0A0A0A';
const PAPER = '#F7F6F2';

const SEND = { x: 196, y: 196 };

const RECIPIENTS = [
  { x: 384, y: 78 },
  { x: 410, y: 150 },
  { x: 410, y: 232 },
  { x: 384, y: 304 },
];

const LOOP = 3.4;
const TRAVEL = 1.5;

/** Curved 3-point waypoints from the calendar's send point to a recipient chip. */
function arc(to: { x: number; y: number }) {
  const midX = (SEND.x + to.x) / 2;
  const lift = to.y < SEND.y ? -34 : 34;
  return {
    x: [SEND.x, midX, to.x - 34],
    y: [SEND.y, (SEND.y + to.y) / 2 + lift, to.y],
  };
}

/**
 * The hero illustration: a calendar that fires envelopes down flowing wires to a
 * column of recipients, who light up on arrival — the whole "pick a date, everyone
 * gets the invite automatically" idea in one looping animation.
 */
export function CalendarSend({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 460 380" className={className} role="img" aria-label="Calendar sending invites to recipients">
      {/* flowing connector wires */}
      {RECIPIENTS.map((r, i) => {
        const midX = (SEND.x + r.x) / 2;
        const lift = r.y < SEND.y ? -34 : 34;
        return (
          <path
            key={`wire-${i}`}
            d={`M${SEND.x},${SEND.y} Q${midX},${(SEND.y + r.y) / 2 + lift} ${r.x - 34},${r.y}`}
            fill="none"
            stroke={INK}
            strokeOpacity={0.18}
            strokeWidth={1.5}
            strokeDasharray="2 6"
          />
        );
      })}

      {/* calendar card */}
      <g>
        <rect x={40} y={78} width={168} height={224} rx={4} fill={PAPER} stroke={INK} strokeWidth={2} />
        {/* header */}
        <rect x={40} y={78} width={168} height={40} rx={4} fill={INK} />
        <rect x={40} y={104} width={168} height={14} fill={INK} />
        <circle cx={78} cy={70} r={7} fill="none" stroke={INK} strokeWidth={2} />
        <circle cx={170} cy={70} r={7} fill="none" stroke={INK} strokeWidth={2} />
        {/* weekday ticks */}
        {Array.from({ length: 5 }).map((_, i) => (
          <rect key={i} x={58 + i * 28} y={92} width={14} height={4} rx={2} fill={PAPER} opacity={0.7} />
        ))}
        {/* day grid */}
        {Array.from({ length: 20 }).map((_, i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          const cx = 66 + col * 28;
          const cy = 148 + row * 34;
          const active = i === 12;
          if (active) return null;
          return <circle key={i} cx={cx} cy={cy} r={5} fill={INK} opacity={0.16} />;
        })}
        {/* highlighted date */}
        <motion.g
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: LOOP, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '150px 216px' }}
        >
          <rect x={138} y={204} width={26} height={26} rx={3} fill={BLUE} />
          <motion.circle
            cx={151}
            cy={217}
            r={20}
            fill="none"
            stroke={BLUE}
            strokeWidth={2}
            animate={{ r: [16, 26], opacity: [0.6, 0] }}
            transition={{ duration: LOOP / 2, repeat: Infinity, ease: 'easeOut' }}
          />
        </motion.g>
      </g>

      {/* recipient chips */}
      {RECIPIENTS.map((r, i) => {
        const arrival = (i * (LOOP / RECIPIENTS.length) + TRAVEL) % LOOP;
        return (
          <g key={`chip-${i}`}>
            <rect x={r.x - 30} y={r.y - 20} width={74} height={40} rx={4} fill={PAPER} stroke={INK} strokeWidth={2} />
            <circle cx={r.x - 12} cy={r.y} r={9} fill={BLUE} />
            <rect x={r.x + 2} y={r.y - 7} width={32} height={4} rx={2} fill={INK} opacity={0.5} />
            <rect x={r.x + 2} y={r.y + 3} width={22} height={4} rx={2} fill={INK} opacity={0.25} />
            {/* received check pops on arrival */}
            <motion.g
              animate={{ scale: [0, 0, 1, 1, 0], opacity: [0, 0, 1, 1, 0] }}
              transition={{
                duration: LOOP,
                repeat: Infinity,
                ease: 'easeOut',
                times: [0, arrival / LOOP - 0.02, arrival / LOOP, 0.9, 1],
              }}
              style={{ transformOrigin: `${r.x - 12}px ${r.y}px` }}
            >
              <circle cx={r.x - 12} cy={r.y} r={9} fill={BLUE} />
              <path
                d={`M${r.x - 16},${r.y} l3,3 l6,-6`}
                fill="none"
                stroke={PAPER}
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.g>
          </g>
        );
      })}

      {/* flying envelopes */}
      {RECIPIENTS.map((r, i) => {
        const path = arc(r);
        const delay = i * (LOOP / RECIPIENTS.length);
        return (
          <motion.g
            key={`env-${i}`}
            initial={{ opacity: 0 }}
            animate={{
              x: path.x,
              y: path.y,
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: TRAVEL,
              ease: 'easeInOut',
              repeat: Infinity,
              repeatDelay: LOOP - TRAVEL,
              delay,
              opacity: { duration: TRAVEL, repeat: Infinity, repeatDelay: LOOP - TRAVEL, delay, times: [0, 0.15, 0.8, 1] },
            }}
          >
            <g transform="translate(-14 -10)">
              <rect width={28} height={20} rx={2} fill={INK} />
              <path d="M0,2 L14,12 L28,2" fill="none" stroke={PAPER} strokeWidth={2} />
            </g>
          </motion.g>
        );
      })}
    </svg>
  );
}
