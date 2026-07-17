'use client';

import { motion } from 'framer-motion';
import { lineReveal, stagger, viewportOnce } from '@/lib/motion';

/**
 * Each line animates up from behind an overflow mask, staggered — the classic
 * editorial headline reveal. Pass lines as an array so masks clip per line.
 */
export function MaskText({
  lines,
  className,
  as = 'h2',
  gap = 0.08,
  delay = 0,
}: {
  lines: string[];
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  gap?: number;
  delay?: number;
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      variants={stagger(gap, delay)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          <motion.span variants={lineReveal} className="block will-change-transform">
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
