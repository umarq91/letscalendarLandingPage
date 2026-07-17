import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/page-header';
import { Pipeline } from '@/components/svg/pipeline';
import { Reveal } from '@/components/ui/reveal';
import { CTA } from '@/components/sections/cta';

export const metadata: Metadata = {
  title: "how it works — let's calendar",
  description: 'Connect SMTP, compose the invite, add recipients and reminders, hit send. The worker throttles delivery into inboxes while you watch live.',
};

const STEPS = [
  {
    k: '01',
    t: 'connect your smtp',
    d: 'Add your Gmail app password once. We verify it three ways — schema, handshake, and a real test email to your own inbox — so a broken connection can never ship a batch.',
    tags: ['gmail', 'app password', 'vault-encrypted'],
  },
  {
    k: '02',
    t: 'compose the invite',
    d: 'Pick a starter template or one of your saved ones, edit it in the rich editor, and drop in variables like {{first_name}} and {{start_time}} that fill per recipient. Live preview tracks the event as you type.',
    tags: ['templates', 'variables', 'live preview'],
  },
  {
    k: '03',
    t: 'add recipients & reminders',
    d: 'Paste a list or upload a CSV — names, emails, phones, per-recipient login URLs. Stack up to five before-event reminders, each on its own lead time over email or SMS.',
    tags: ['csv upload', 'up to 100 / batch', '5 reminders'],
  },
  {
    k: '04',
    t: 'hit send',
    d: 'Submitting queues the batch and returns instantly. The background worker drains it in throttled per-provider slices, registers Zoom links, and streams sent / failed counts to the event page in real time.',
    tags: ['throttled', 'background worker', 'live counts'],
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader
        tag="03 · how it works"
        lines={['from date', 'to inbox.']}
        lead="Four steps, and the last one runs itself. Here's the whole path a calendar invite takes."
      />

      <section className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="border border-[var(--color-ink-black)] bg-[var(--color-pure-white)] p-8 sm:p-12">
            <Pipeline className="w-full" />
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="border-t border-[var(--color-gray-300)]">
          {STEPS.map((s) => (
            <Reveal key={s.k}>
              <div className="grid grid-cols-1 gap-6 border-b border-[var(--color-gray-300)] py-12 lg:grid-cols-[10rem_1fr]">
                <div className="font-display text-[clamp(3rem,7vw,5.5rem)] leading-none text-[var(--color-electric-blue)]">
                  {s.k}
                </div>
                <div>
                  <h2 className="font-display text-[2rem] leading-none">{s.t}</h2>
                  <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[var(--color-gray-600)]">
                    {s.d}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {s.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-[var(--color-gray-300)] px-3 py-1 text-[11px] uppercase tracking-[0.1em] text-[var(--color-ink-black)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTA lines={['be first', 'in line.']} sub="This is the flow you'll get at launch. Join the waitlist and we'll email you the moment it opens." />
    </>
  );
}
