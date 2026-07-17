'use client';

import { AutoSend } from '@/components/svg/auto-send';
import { MaskText } from '@/components/ui/mask-text';
import { Reveal } from '@/components/ui/reveal';
import { Tag } from '@/components/ui/tag';

const POINTS = [
  { k: '01', t: 'drop it in the queue', d: 'Submitting an event returns instantly. The background worker owns delivery from there.' },
  { k: '02', t: 'drain per provider', d: 'Each tick sends a capped slice to any one mailbox provider, then waits — spam filters stay calm.' },
  { k: '03', t: 'watch it land live', d: 'The event page streams sent / failed counts as the batch works through hundreds of recipients.' },
];

export function AutoSendShowcase() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-ink-black)] py-24 text-[var(--color-paper-white)]">
      <div className="grid-lines-dark absolute inset-0 opacity-50" />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="order-2 flex justify-center lg:order-1">
          <div className="relative w-full max-w-sm">
            <div className="absolute inset-0 rounded-full bg-[var(--color-electric-blue)]/15 blur-3xl" />
            <AutoSend className="relative w-full" />
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <Tag>auto-sending</Tag>
          <MaskText
            as="h2"
            lines={['send once.', 'it delivers', 'itself.']}
            className="mt-6 font-display text-[clamp(2.4rem,5vw,4.2rem)] text-[var(--color-paper-white)]"
          />
          <div className="mt-10 space-y-6">
            {POINTS.map((p, i) => (
              <Reveal key={p.k} delay={i * 0.08}>
                <div className="flex gap-5 border-t border-[var(--color-gray-900)] pt-5">
                  <span className="font-display text-[1.8rem] leading-none text-[var(--color-electric-blue)]">
                    {p.k}
                  </span>
                  <div>
                    <h3 className="text-[17px] font-medium lowercase">{p.t}</h3>
                    <p className="mt-1.5 max-w-md text-[14px] leading-relaxed text-[var(--color-gray-300)]">
                      {p.d}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
