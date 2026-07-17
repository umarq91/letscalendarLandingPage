import { createClient } from '@supabase/supabase-js';

/**
 * Anon Supabase client for the public landing site. Only ever used to insert
 * waitlist rows and read the aggregate count — the anon key is public by design
 * and RLS blocks everything else. No session persistence (stateless requests).
 */
export function createSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    throw new Error('Supabase env not configured — set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.');
  }
  return createClient(url, key, { auth: { persistSession: false } });
}
