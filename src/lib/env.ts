export const publicSupabaseReady =
  Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
  Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

export const serviceRoleConfigured = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);
