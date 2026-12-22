import { createBrowserClient } from '@supabase/ssr';
import { getSupabaseAuthConfig } from '@/lib/supabase/getSupabaseAuthConfig';

/**
 * Client-component Supabase client, authenticated with the public anon key.
 *
 * This is used ONLY to call Supabase Auth endpoints (sign in, sign out,
 * update password) from 'use client' components — never to read/write
 * public-schema tables. Every table in this project has RLS enabled with no
 * anon/authenticated policies (see backend/supabase/migrations/), so a
 * query through this client against public.* would just get an empty
 * result — all real data access goes through server-side code using
 * lib/getDb.ts's service-role client instead.
 */
export function createBrowserSupabaseClient(): ReturnType<typeof createBrowserClient> {
  const config = getSupabaseAuthConfig();
  if (!config) {
    throw new Error('NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY must be set.');
  }
  return createBrowserClient(config.url, config.anonKey);
}
