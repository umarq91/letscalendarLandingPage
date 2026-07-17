import Link from 'next/link';
import { NAV_LINKS, BRAND, WAITLIST_ROUTE } from '@/lib/nav';
import { Marquee } from '@/components/ui/marquee';

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-[var(--color-ink-black)] text-[var(--color-paper-white)]">
      <div className="grid-lines-dark absolute inset-0 opacity-60" />

      <div className="relative border-b border-[var(--color-gray-900)] py-8">
        <Marquee items={['pick a date', 'bring your smtp', 'hit send', 'watch it land']} />
      </div>

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="font-display text-[3rem] leading-none text-[var(--color-paper-white)]">
            {BRAND}
          </div>
          <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-[var(--color-gray-300)]">
            Bulk calendar invites sent through your own SMTP. No middleman, no per-email fees, your
            reputation.
          </p>
          <Link
            href={WAITLIST_ROUTE}
            className="mt-6 inline-flex items-center gap-2 border border-[var(--color-paper-white)] px-4 py-2.5 text-[13px] lowercase transition-colors hover:bg-[var(--color-electric-blue)] hover:border-[var(--color-electric-blue)]"
          >
            join the waitlist →
          </Link>
        </div>

        <div>
          <div className="editorial-meta text-[var(--color-gray-300)]">pages</div>
          <ul className="mt-4 space-y-2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-[15px] lowercase text-[var(--color-paper-white)] transition-colors hover:text-[var(--color-electric-blue)]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="editorial-meta text-[var(--color-gray-300)]">built with</div>
          <ul className="mt-4 space-y-2 text-[15px] lowercase text-[var(--color-paper-white)]">
            <li>next.js 16</li>
            <li>supabase + vault</li>
            <li>your gmail smtp</li>
            <li>nodemailer</li>
          </ul>
        </div>
      </div>

      <div className="relative flex flex-col gap-2 border-t border-[var(--color-gray-900)] px-6 py-6 text-[var(--color-gray-300)] sm:flex-row sm:items-center sm:justify-between">
        <span className="editorial-meta">© {new Date().getFullYear()} {BRAND} — v0.1</span>
        <span className="editorial-meta">editorial brutalism · your smtp, your rules</span>
      </div>
    </footer>
  );
}
