import { MaskText } from '@/components/ui/mask-text';
import { Reveal } from '@/components/ui/reveal';
import { Tag } from '@/components/ui/tag';

/** Consistent section intro: eyebrow tag, masked display heading, optional lead. */
export function SectionHeading({
  tag,
  lines,
  lead,
  align = 'left',
  dark = false,
}: {
  tag: string;
  lines: string[];
  lead?: string;
  align?: 'left' | 'center';
  dark?: boolean;
}) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <div className={align === 'center' ? 'flex justify-center' : ''}>
        <Tag>{tag}</Tag>
      </div>
      <MaskText
        as="h2"
        lines={lines}
        className={`mt-5 font-display text-[clamp(2.2rem,5vw,4rem)] ${
          dark ? 'text-[var(--color-paper-white)]' : 'text-[var(--color-ink-black)]'
        }`}
      />
      {lead && (
        <Reveal delay={0.1}>
          <p
            className={`mt-5 text-[16px] leading-relaxed ${
              dark ? 'text-[var(--color-gray-300)]' : 'text-[var(--color-gray-600)]'
            } ${align === 'center' ? 'mx-auto' : ''}`}
          >
            {lead}
          </p>
        </Reveal>
      )}
    </div>
  );
}
