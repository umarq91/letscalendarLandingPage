import { Marquee } from '@/components/ui/marquee';

export function TrustStrip() {
  return (
    <section className="border-y border-[var(--color-ink-black)] bg-[var(--color-pure-white)] py-6">
      <Marquee items={['gmail smtp', 'ics invites', 'zoom links', 'sms reminders', 'supabase vault', 'nodemailer']} />
    </section>
  );
}
