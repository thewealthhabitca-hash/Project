import { createClient, SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const anonKey =
  process.env.SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

/** Server-side. Prefer service role (bypasses RLS); else anon/publishable key (requires RLS policy for insert). */
export const supabaseAdmin: SupabaseClient | null =
  url && (serviceRoleKey || anonKey)
    ? createClient(url, serviceRoleKey || anonKey!, { auth: { persistSession: false } })
    : null;
