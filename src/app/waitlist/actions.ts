'use server';

import { createSupabase } from '@/lib/supabase';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type WaitlistResult =
  | { ok: true; already: boolean; count: number | null }
  | { ok: false; error: string };

/** Add an email to the pre-launch waitlist. Idempotent — a repeat address is
 *  treated as a friendly "already in". */
export async function joinWaitlist(rawEmail: unknown): Promise<WaitlistResult> {
  const email = typeof rawEmail === 'string' ? rawEmail.trim().toLowerCase() : '';
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return { ok: false, error: 'Enter a valid email address.' };
  }

  let supabase;
  try {
    supabase = createSupabase();
  } catch {
    return { ok: false, error: 'Waitlist is not available right now.' };
  }

  const { error } = await supabase.from('waitlist').insert({ email, source: 'landing' });

  // 23505 = unique violation → already on the list. Anything else is a real error.
  const already = error?.code === '23505';
  if (error && !already) {
    return { ok: false, error: 'Could not add you right now — try again.' };
  }

  const { data: count } = await supabase.rpc('waitlist_size');
  return { ok: true, already, count: typeof count === 'number' ? count : null };
}
