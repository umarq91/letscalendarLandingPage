/**
 * Infinite horizontal marquee. Content is duplicated so the -50% keyframe loops
 * seamlessly. Pure CSS (see `.marquee-track`) — cheap and reduced-motion aware.
 */
export function Marquee({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  const row = [...items, ...items];
  return (
    <div className={`relative flex overflow-hidden ${className ?? ''}`}>
      <div className="marquee-track flex shrink-0 items-center gap-10 pr-10">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-display text-[3rem] leading-none text-[var(--color-ink-black)]">
              {item}
            </span>
            <span className="h-3 w-3 rotate-45 bg-[var(--color-electric-blue)]" />
          </span>
        ))}
      </div>
    </div>
  );
}
