import type { Metadata } from 'next';
import { createSupabase } from '@/lib/supabase';
import { WaitlistForm } from '@/components/sections/waitlist-form';
import { FAQ } from '@/components/sections/faq';
import { MaskText } from '@/components/ui/mask-text';
import { Tag } from '@/components/ui/tag';
import { Reveal } from '@/components/ui/reveal';

export const metadata: Metadata = {
  title: "waitlist — let's calendar",
  description: "let's calendar is launching soon. Join the waitlist and we'll email you the moment the doors open.",
};

async function getWaitlistCount(): Promise<number | null> {
  try {
    const supabase = createSupabase();
    const { data } = await supabase.rpc('waitlist_size');
    return typeof data === 'number' ? data : null;
  } catch {
    return null;
  }
}

export default async function WaitlistPage() {
  const count = await getWaitlistCount();

  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-24 sm:pt-48">
        <div className="grid-lines absolute inset-0 -z-10 opacity-70" />
        <div className="absolute left-1/2 top-40 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-[var(--color-electric-blue)]/10 blur-3xl" />

        <div className="mx-auto max-w-2xl px-6 text-center">
          <div className="flex justify-center">
            <Tag>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-electric-blue)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-electric-blue)]" />
              </span>
              in active development
            </Tag>
          </div>

          <MaskText
            as="h1"
            lines={['coming', 'soon.']}
            className="mt-6 font-display text-[clamp(4rem,15vw,9rem)]"
            delay={0.35}
          />

          <Reveal delay={0.5}>
            <p className="mx-auto mt-6 max-w-lg text-[17px] leading-relaxed text-[var(--color-gray-600)]">
              let&apos;s calendar isn&apos;t open to the public yet. Drop your email and you&apos;ll be first
              through the door — bulk calendar invites through your own SMTP, no per-email fees.
            </p>
          </Reveal>

          <div className="mt-10">
            <WaitlistForm initialCount={count} />
          </div>

          <Reveal delay={0.2}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 editorial-meta text-[var(--color-gray-600)]">
              <span>◆ early access</span>
              <span>◆ founding-user pricing</span>
              <span>◆ shape the roadmap</span>
            </div>
          </Reveal>
        </div>
      </section>

      <FAQ />
    </>
  );
}
