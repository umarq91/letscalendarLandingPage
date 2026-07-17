import { Hero } from '@/components/sections/hero';
import { TrustStrip } from '@/components/sections/trust-strip';
import { FeatureGrid } from '@/components/sections/feature-grid';
import { TemplateShowcase } from '@/components/sections/template-showcase';
import { AutoSendShowcase } from '@/components/sections/auto-send-showcase';
import { Stats } from '@/components/sections/stats';
import { HowPreview } from '@/components/sections/how-preview';
import { CTA } from '@/components/sections/cta';
import { SectionHeading } from '@/components/ui/section-heading';

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />

      <section className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading
          tag="everything in the box"
          lines={['built for', 'bulk sends.']}
          lead="From your SMTP connection to per-recipient variables and throttled delivery — the whole invite pipeline, none of the per-email pricing."
        />
        <div className="mt-14">
          <FeatureGrid limit={6} />
        </div>
      </section>

      <TemplateShowcase />
      <AutoSendShowcase />
      <Stats />
      <HowPreview />
      <CTA />
    </>
  );
}
