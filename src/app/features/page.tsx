import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/page-header';
import { FeatureGrid } from '@/components/sections/feature-grid';
import { AutoSendShowcase } from '@/components/sections/auto-send-showcase';
import { TemplateShowcase } from '@/components/sections/template-showcase';
import { CTA } from '@/components/sections/cta';

export const metadata: Metadata = {
  title: "features — let's calendar",
  description: 'Your own SMTP, rich templates, per-recipient variables, throttled batches, reminders, Zoom links, and vault-encrypted secrets.',
};

export default function FeaturesPage() {
  return (
    <>
      <PageHeader
        tag="02 · features"
        lines={['the whole', 'invite stack.']}
        lead="Everything you need to fire hundreds of personalized calendar invites through your own mail server — and nothing you don't."
      />

      <section className="mx-auto max-w-6xl px-6 pb-8">
        <FeatureGrid />
      </section>

      <TemplateShowcase />
      <AutoSendShowcase />
      <CTA lines={['want in', 'early?']} sub="These features are landing soon. Join the waitlist and get founding-user access the day we launch." />
    </>
  );
}
