'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/section-heading';
import { Reveal } from '@/components/ui/reveal';

const SAMPLES = [
  { name: 'Alex', email: 'alex@acme.io', time: '3:00 PM' },
  { name: 'Priya', email: 'priya@studio.co', time: '3:00 PM' },
  { name: 'Sam', email: 'sam@northwind.dev', time: '3:00 PM' },
];

const VARIABLES = ['{{first_name}}', '{{event_title}}', '{{start_date}}', '{{start_time}}', '{{location}}', '{{join_url}}'];

export function TemplateShowcase() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % SAMPLES.length), 2400);
    return () => clearInterval(id);
  }, []);
  const s = SAMPLES[i];

  return (
    <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 py-24 lg:grid-cols-2">
      <div>
        <SectionHeading
          tag="templates + variables"
          lines={['one template.', 'every name', 'filled in.']}
          lead="Start from a template, edit it in a rich editor, and drop in variables that resolve per recipient the moment each invite sends."
        />
        <div className="mt-8 flex flex-wrap gap-2">
          {VARIABLES.map((v, idx) => (
            <Reveal key={v} delay={idx * 0.05}>
              <span className="border border-[var(--color-gray-300)] bg-[var(--color-pure-white)] px-3 py-1.5 font-mono text-[12px] text-[var(--color-electric-blue)]">
                {v}
              </span>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal>
        <div className="border border-[var(--color-ink-black)] bg-[var(--color-pure-white)] shadow-[8px_8px_0_0_var(--color-electric-blue)]">
          <div className="flex items-center justify-between border-b border-[var(--color-gray-300)] px-5 py-3">
            <span className="editorial-meta text-[var(--color-gray-600)]">to</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={s.email}
                initial={{ y: 8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -8, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="text-[13px]"
              >
                {s.name} &lt;{s.email}&gt;
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="space-y-4 px-6 py-7 text-[15px] leading-relaxed">
            <p>
              Hi{' '}
              <AnimatePresence mode="wait">
                <motion.span
                  key={s.name}
                  initial={{ y: 6, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -6, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="inline-block font-medium text-[var(--color-electric-blue)]"
                >
                  {s.name}
                </motion.span>
              </AnimatePresence>
              ,
            </p>
            <p>
              You&apos;re invited to <strong>Quarterly Roadmap Sync</strong>.
            </p>
            <p className="text-[var(--color-gray-600)]">
              <strong className="text-[var(--color-ink-black)]">When:</strong> Monday, July 20 at {s.time}
              <br />
              <strong className="text-[var(--color-ink-black)]">Where:</strong> Online
            </p>
            <p>The calendar invite is attached — add it in one tap.</p>
          </div>
          <div className="flex items-center gap-2 border-t border-dashed border-[var(--color-gray-300)] px-6 py-3 text-[12px] text-[var(--color-gray-600)]">
            <span className="inline-block h-4 w-4 border border-[var(--color-gray-600)]" /> invite.ics attached
          </div>
        </div>
      </Reveal>
    </section>
  );
}
