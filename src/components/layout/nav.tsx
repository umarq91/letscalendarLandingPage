'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { useState } from 'react';
import { NAV_LINKS, BRAND, WAITLIST_ROUTE } from '@/lib/nav';
import { Magnetic } from '@/components/ui/magnetic';

export function Nav() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24));

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
      className="fixed inset-x-0 top-0 z-[80]"
    >
      <div
        className={`flex items-center justify-between px-5 sm:px-8 transition-all duration-500 ${
          scrolled
            ? 'py-3 bg-[color:var(--color-paper-white)]/85 backdrop-blur-md border-b border-[var(--color-gray-300)]'
            : 'py-5 bg-transparent border-b border-transparent'
        }`}
      >
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center bg-[var(--color-ink-black)] text-[var(--color-paper-white)] font-display text-lg leading-none">
            l
          </span>
          <span className="font-display text-[1.35rem] leading-none">{BRAND}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="group relative px-4 py-2 text-[13px] lowercase tracking-wide"
              >
                <span className="editorial-meta mr-1 text-[var(--color-electric-blue)]">
                  {link.index}
                </span>
                <span className={active ? 'text-[var(--color-electric-blue)]' : 'text-[var(--color-ink-black)]'}>
                  {link.label}
                </span>
                <span
                  className={`absolute inset-x-4 -bottom-0 h-[2px] bg-[var(--color-electric-blue)] origin-left transition-transform duration-300 ${
                    active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <Magnetic strength={0.4}>
          <Link
            href={WAITLIST_ROUTE}
            className="group inline-flex items-center gap-2 border border-[var(--color-ink-black)] bg-[var(--color-ink-black)] px-4 py-2.5 text-[13px] lowercase text-[var(--color-paper-white)] transition-colors hover:bg-[var(--color-electric-blue)] hover:border-[var(--color-electric-blue)]"
          >
            join waitlist
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </Magnetic>
      </div>
    </motion.header>
  );
}
