# The Vegan App

Veganize recipes with AI-powered substitutions. React + TypeScript + Tailwind CSS + Supabase + Claude API.

## Commands

- `npm run dev` — start dev server
- `npm run build` — production build
- `npx tsc --noEmit --project tsconfig.app.json` — type check

## Architecture

- **Frontend:** Vite + React 19 + TypeScript, Tailwind CSS v4 (via @tailwindcss/vite plugin)
- **Backend:** Supabase (auth, PostgreSQL), Claude API via Vercel serverless
- **API Route:** `/api/veganize` — POST endpoint calling Claude for vegan substitutions
- **Deployment:** Vercel (auto-deploys from GitHub)

## Key Files

- `src/App.tsx` — root component, auth gating
- `src/pages/Dashboard.tsx` — main view with tabs: Veganize, My Recipes, Community
- `src/components/` — AuthForm, Header, RecipeForm, VeganizeResult, RecipeCard, RecipeDetail
- `src/lib/` — supabase client, useAuth/useRecipes/useVeganize/useCommunityRecipes hooks
- `src/types/index.ts` — TypeScript types
- `api/veganize.js` — Vercel serverless function for Claude API
- `supabase/schema.sql` — database schema

## Setup

1. Create a Supabase project at supabase.com
2. Copy `.env.example` to `.env` and fill in Supabase credentials
3. Run `supabase/schema.sql` in the SQL Editor
4. Set `ANTHROPIC_API_KEY` in Vercel env vars
5. `npm install && npm run dev`
