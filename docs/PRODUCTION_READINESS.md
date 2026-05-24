# MoveX Production Readiness

## Launch Gates

- `corepack pnpm lint` passes.
- `corepack pnpm test` passes.
- `corepack pnpm db:generate` runs in CI before build.
- Production `.env` uses managed PostgreSQL, managed Redis, Firebase service account, Razorpay live keys, Google Maps keys, and Cloudinary keys.
- No secret values are committed.

## QA Checklist

- OTP login: user, driver, admin roles.
- Refresh-token recovery after access token expiry.
- Rider: estimate, book, cancel, payment order, payment verification, ride history.
- Driver: online/offline, location updates, ride room join, status transitions, earnings.
- Admin: dashboard analytics, SOS queue, driver verification, push notification send.
- Realtime: disconnect/reconnect, duplicate listeners, app background/foreground, stale ride room access.
- Payments: duplicate order click, invalid Razorpay signature, failed payment retry, already captured verification.
- GPS: low accuracy, network loss, background tracking, Android battery saver.

## Monitoring Hooks

- Winston JSON logs are ready for Render/Railway log drains.
- Add Sentry DSNs to web, API, and mobile before launch.
- Add Datadog/New Relic agents around API container if using paid infra.
- Track business metrics: booking conversion, ride acceptance latency, cancellation rate, payment failure rate, SOS response time.

## Play Store Release

- Build preview APK: `cd apps/mobile && corepack pnpm exec eas build --profile preview --platform android`.
- Build production AAB: `cd apps/mobile && corepack pnpm exec eas build --profile production --platform android`.
- Verify location permission copy, privacy policy, support email, screenshots, and data safety form.
- Use production API URLs in Expo secrets.

