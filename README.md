# WealthHabit

Habit-first, AI-guided money app landing: one weekly ritual, no bank syncing. Next.js, TypeScript, Tailwind, Framer Motion. Onboarding quiz stores signups in Supabase.

## Setup

```bash
npm install
cp .env.example .env.local
# Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY (or SUPABASE_SERVICE_ROLE_KEY)
npm run dev
```

Run the SQL in `supabase/migrations/` in your Supabase project (table + RPC for duplicate-email check).

## Deploy

Vercel, Netlify, or any Next.js host. Set the same env vars in the dashboard.
