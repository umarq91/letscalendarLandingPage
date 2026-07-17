'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Loader2 } from 'lucide-react';
import { joinWaitlist } from '@/app/waitlist/actions';
import { EASE } from '@/lib/motion';

export function WaitlistForm({ initialCount }: { initialCount: number | null }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ already: boolean; count: number | null }>({
    already: false,
    count: initialCount,
  });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'loading') return;
    setError(null);
    setStatus('loading');
    const res = await joinWaitlist(email);
    if (!res.ok) {
      setError(res.error);
      setStatus('idle');
      return;
    }
    setResult({ already: res.already, count: res.count });
    setStatus('done');
  };

  return (
    <div className="mx-auto w-full max-w-md">
      <AnimatePresence mode="wait">
        {status !== 'done' ? (
          <motion.form
            key="form"
            onSubmit={submit}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <div className="group flex items-stretch border border-[var(--color-ink-black)] bg-[var(--color-pure-white)] transition-shadow focus-within:shadow-[6px_6px_0_0_var(--color-electric-blue)]">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === 'loading'}
                placeholder="you@company.com"
                aria-label="Email address"
                className="w-full bg-transparent px-5 py-4 text-[15px] outline-none placeholder:text-[var(--color-gray-600)] disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="flex shrink-0 items-center gap-2 bg-[var(--color-ink-black)] px-6 text-[14px] lowercase text-[var(--color-paper-white)] transition-colors hover:bg-[var(--color-electric-blue)] disabled:opacity-70"
              >
                {status === 'loading' ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    join
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>

            <div className="mt-3 flex min-h-[1.2rem] items-center justify-between px-1">
              <AnimatePresence mode="wait">
                {error ? (
                  <motion.span
                    key="err"
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-[12px] uppercase tracking-[0.08em] text-[var(--color-electric-blue)]"
                  >
                    {error}
                  </motion.span>
                ) : (
                  <span className="editorial-meta text-[var(--color-gray-600)]">
                    no spam · one email when we open the doors
                  </span>
                )}
              </AnimatePresence>
              {result.count != null && result.count > 0 && (
                <span className="editorial-meta text-[var(--color-gray-600)]">
                  {result.count.toLocaleString()} waiting
                </span>
              )}
            </div>
          </motion.form>
        ) : (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="border border-[var(--color-ink-black)] bg-[var(--color-ink-black)] p-8 text-center text-[var(--color-paper-white)]"
          >
            <motion.svg
              viewBox="0 0 48 48"
              className="mx-auto h-12 w-12"
              initial="hidden"
              animate="visible"
            >
              <motion.circle
                cx={24}
                cy={24}
                r={21}
                fill="none"
                stroke="#2B2BFF"
                strokeWidth={3}
                variants={{ hidden: { pathLength: 0 }, visible: { pathLength: 1 } }}
                transition={{ duration: 0.6, ease: EASE }}
              />
              <motion.path
                d="M15,24 l6,6 l12,-13"
                fill="none"
                stroke="#F7F6F2"
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
                variants={{ hidden: { pathLength: 0 }, visible: { pathLength: 1 } }}
                transition={{ duration: 0.4, delay: 0.45, ease: EASE }}
              />
            </motion.svg>
            <h3 className="mt-5 font-display text-[2rem] leading-none">
              {result.already ? "already in." : "you're on the list."}
            </h3>
            <p className="mt-3 text-[14px] leading-relaxed text-[var(--color-gray-300)]">
              {result.already
                ? "This address was already saved — we'll email you the moment we launch."
                : "We'll send one email the moment let's calendar opens up."}
              {result.count != null && result.count > 0 && (
                <>
                  {' '}
                  <span className="text-[var(--color-paper-white)]">
                    {result.count.toLocaleString()} people
                  </span>{' '}
                  are waiting with you.
                </>
              )}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
