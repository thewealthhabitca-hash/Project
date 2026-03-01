-- Case-insensitive duplicate check. Runs with definer rights so it works regardless of RLS.
-- Run in Supabase SQL Editor.
create or replace function onboarding_email_exists(check_email text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from onboarding where lower(trim(email)) = lower(trim(check_email))
  );
$$;

grant execute on function onboarding_email_exists(text) to anon;
grant execute on function onboarding_email_exists(text) to service_role;
