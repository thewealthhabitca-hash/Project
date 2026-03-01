-- Onboarding quiz submissions. Run in Supabase SQL editor (Dashboard → SQL Editor).
create table if not exists onboarding (
  id uuid default gen_random_uuid() primary key,
  email text not null unique,
  name text,
  goal text,
  emergency_fund text,
  has_debt text,
  debt_amount text,
  weekly_amount text,
  created_at timestamptz default now()
);

-- Allow anonymous insert when using the publishable/anon key (no auth required).
alter table onboarding enable row level security;

drop policy if exists "Allow anonymous insert for onboarding" on onboarding;
create policy "Allow anonymous insert for onboarding"
  on onboarding for insert
  with check (true);

-- Allow select so the API can check for duplicate email (server uses same key).
drop policy if exists "Allow select for duplicate check" on onboarding;
create policy "Allow select for duplicate check"
  on onboarding for select
  using (true);

-- If the table already exists without the unique constraint, run this:
-- alter table onboarding add constraint onboarding_email_key unique (email);
