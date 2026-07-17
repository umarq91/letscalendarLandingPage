import type { Metadata } from 'next';
import { DM_Sans, Anton, Caveat } from 'next/font/google';
import './globals.css';
import { SmoothScroll } from '@/components/providers/smooth-scroll';
import { Nav } from '@/components/layout/nav';
import { Footer } from '@/components/layout/footer';

const dmSans = DM_Sans({ variable: '--font-body', subsets: ['latin'], display: 'swap' });
const anton = Anton({ variable: '--font-display-anton', subsets: ['latin'], weight: '400', display: 'swap' });
const caveat = Caveat({ variable: '--font-hand-caveat', subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  title: "let's calendar — bulk invites through your own smtp",
  description:
    'Send bulk calendar invites through your own SMTP server. Rich templates, per-recipient variables, throttled batches, reminders — no per-email fees.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${anton.variable} ${caveat.variable}`}>
      <body className="min-h-screen">
        <SmoothScroll>
          <Nav />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
