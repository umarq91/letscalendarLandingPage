'use client';

import Link from 'next/link';
import { Pipeline } from '@/components/svg/pipeline';
import { SectionHeading } from '@/components/ui/section-heading';
import { Reveal } from '@/components/ui/reveal';

export function HowPreview() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          tag="how it works"
          lines={['four steps', 'to inbox.']}
          lead="Compose the invite, hand it to your SMTP, let the worker throttle it into inboxes. You watch the counts climb."
        />
        <Reveal delay={0.15}>
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-2 border border-[var(--color-ink-black)] px-5 py-3 text-[13px] lowercase transition-colors hover:bg-[var(--color-ink-black)] hover:text-[var(--color-paper-white)]"
          >
            full walkthrough →
          </Link>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <div className="mt-14 border border-[var(--color-ink-black)] bg-[var(--color-pure-white)] p-8 sm:p-12">
          <Pipeline className="w-full" />
        </div>
      </Reveal>
    </section>
  );
}
