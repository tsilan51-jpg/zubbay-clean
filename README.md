# ZubBay

A ZubBay-only social discovery application scaffold. This archive intentionally excludes Vyntra screens, product assets, business logic, migrations, and environment secrets.

## Included
- ZubBay brand UI: responsive feed, explore, notifications, messages, lobbies, premium, profile, and sign-in/register screens.
- Existing ZubBay domain helpers (`src/lib/zubbay.ts`).
- Existing ZubBay server actions (`src/lib/zubbay.functions.ts`).
- ZubBay database schema (`.lovable/zubbay-schema.sql`) and ZubBay migrations only.
- Existing Supabase integration scaffolding.

## Setup
1. Install dependencies with `bun install` (or `npm install`).
2. Copy `.env.example` to `.env` and fill in your own Supabase project values.
3. Apply `.lovable/zubbay-schema.sql` to the intended Supabase project. Review it first and back up existing data.
4. Start with `bun run dev`.

## Important status
The UI screens and navigation are implemented as a front-end foundation. Existing server functions/schema provide a partial social backend (feed, onboarding, posts, likes/saves, comments, follow, blocks, reports, channels, admin tools). Messaging requests, full notification delivery, paid subscriptions, music licensing/playback, and production-grade moderation still require additional backend tables, policies, provider integrations, and end-to-end testing. Some UI actions intentionally show a sign-in or setup notice instead of pretending that an unfinished backend operation succeeded.

Do not publish service-role or secret keys in frontend variables. Keep privileged keys server-side only.
