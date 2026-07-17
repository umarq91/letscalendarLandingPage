import {
  Server,
  MailCheck,
  LayoutTemplate,
  Braces,
  Timer,
  BellRing,
  CalendarSync,
  ShieldCheck,
  Video,
  type LucideIcon,
} from 'lucide-react';

export type Feature = {
  icon: LucideIcon;
  title: string;
  body: string;
};

export const FEATURES: Feature[] = [
  {
    icon: Server,
    title: 'your own smtp',
    body: 'Send through your Gmail connection, not a shared pool. Your domain, your reputation, your deliverability.',
  },
  {
    icon: LayoutTemplate,
    title: 'rich templates',
    body: 'Three starter templates plus a full editor. Save your own and reuse them across every event.',
  },
  {
    icon: Braces,
    title: 'per-recipient variables',
    body: '{{first_name}}, {{event_title}}, {{start_time}} — every invite is personalized, filled at send time.',
  },
  {
    icon: Timer,
    title: 'throttled batches',
    body: 'Per-provider rate caps drain the queue in the background so a bulk run never trips a spam filter.',
  },
  {
    icon: BellRing,
    title: 'multi-reminders',
    body: 'Up to five before-event nudges per event, each on its own lead time over email or SMS.',
  },
  {
    icon: CalendarSync,
    title: 'edit in place',
    body: 'Change the time and every attendee’s calendar updates via ICS SEQUENCE — no duplicate events.',
  },
  {
    icon: MailCheck,
    title: 'real delivery proof',
    body: 'Verify sends with a live test email before a single invite goes out. No half-configured batches.',
  },
  {
    icon: Video,
    title: 'zoom links',
    body: 'Online events auto-register each recipient for their own unique Zoom join link.',
  },
  {
    icon: ShieldCheck,
    title: 'vault-encrypted',
    body: 'SMTP passwords never touch a column — they live inside Supabase Vault, decrypted only to send.',
  },
];
