# MoveX

MoveX is an AI-powered mobility platform scaffolded as a production-oriented monorepo:

- `apps/api` - Node.js, Express, Prisma, PostgreSQL, Redis, Socket.io, Firebase Admin, Razorpay, FCM.
- `apps/web` - Next.js 15 admin and rider web dashboard with Tailwind CSS and Zustand.
- `apps/mobile` - React Native Expo rider/driver app with Zustand, maps, sockets, notifications, and background location hooks.
- `packages/shared` - shared constants, validation schemas, and TypeScript types.

## Quick Start

```bash
pnpm install
cp .env.example .env
docker compose up -d postgres redis
pnpm db:generate
pnpm db:migrate
pnpm dev
```

If Windows blocks Corepack from creating the global `pnpm` shim, use `corepack pnpm` directly:

```bash
corepack prepare pnpm@9.15.0 --activate
corepack pnpm install --no-frozen-lockfile
corepack pnpm dev
```

## Production Notes

- Use Vercel for `apps/web`.
- Use Render, Railway, ECS, or Kubernetes for `apps/api`.
- Use Expo EAS for mobile builds.
- Configure Firebase OTP/FCM, Google Maps APIs, Razorpay keys, and Cloudinary credentials in environment variables.
- Run `pnpm test` and GitHub Actions before deploying.
