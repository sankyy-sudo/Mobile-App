# Deployment

## API on Render or Railway

1. Create PostgreSQL and Redis services.
2. Set every variable from `.env.example`.
3. Build command for first deploy: `pnpm install --no-frozen-lockfile && pnpm --filter @movex/api prisma:generate && pnpm --filter @movex/api build`.
4. Start command: `pnpm --filter @movex/api start`.
5. Run migrations from a trusted CI job: `pnpm db:migrate`.

## Web on Vercel

1. Project root: `apps/web`.
2. Install command for first deploy: `pnpm install --no-frozen-lockfile`.
3. Build command: `pnpm --filter @movex/web build`.
4. Set `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SOCKET_URL`, and Google Maps env vars.

## Mobile with Expo EAS

1. Configure Firebase native files.
2. Set Expo secrets for API, socket, and Google Maps keys.
3. Run `eas build --platform android` or `eas build --platform ios`.
