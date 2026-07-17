'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { SectionHeading } from '@/components/ui/section-heading';

const FAQS = [
  {
    q: 'do you send my email, or do i?',
    a: 'You do. Invites go out through your own Gmail SMTP connection — we never relay through a shared pool, so deliverability and reputation stay entirely yours.',
  },
  {
    q: 'why do i need a gmail app password?',
    a: 'Gmail rejects regular passwords over SMTP. An app password is a scoped credential you generate once. We store it inside Supabase Vault, decrypted only at send time.',
  },
  {
    q: 'will a big batch get flagged as spam?',
    a: 'The worker caps how many invites hit any one mailbox provider per tick and waits between batches. Large lists just take a little longer to drain — they never burst.',
  },
  {
    q: 'can recipients update their calendars when i edit an event?',
    a: 'Yes. Edits re-issue the invite with a bumped ICS SEQUENCE, so every attendee’s existing calendar entry updates in place instead of creating a duplicate.',
  },
  {
    q: 'is there really no per-email fee?',
    a: 'Correct. You bring the SMTP, so there’s no metered email cost. Plans are flat — you’re paying for the app, not per message.',
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-3xl px-6 py-24">
      <SectionHeading tag="questions" lines={['the fine', 'print.']} align="center" />

      <div className="mt-14 border-t border-[var(--color-ink-black)]">
        {FAQS.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.q} className="border-b border-[var(--color-ink-black)]">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className="text-[18px] lowercase">{item.q}</span>
                <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.3 }}>
                  <Plus className="h-5 w-5 text-[var(--color-electric-blue)]" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 pr-10 text-[15px] leading-relaxed text-[var(--color-gray-600)]">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
