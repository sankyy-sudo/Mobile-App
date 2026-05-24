# MoveX Architecture

MoveX is structured for modular growth and later microservice extraction.

## Runtime

- API gateway: Express REST API under `/api/v1`.
- Realtime: Socket.io namespaces and rooms for users, drivers, rides, and admin operations.
- Data: PostgreSQL with Prisma models for users, drivers, rides, payments, wallets, documents, subscriptions, notifications, safety, and analytics.
- Cache: Redis for driver geo indexing, live tracking, ride cache, rate limits, and socket scaling.
- External services: Firebase OTP/FCM, Google Maps, Razorpay, Cloudinary.
- Shared contracts: `packages/shared` owns validation schemas, roles, socket events, and cross-app types.

## Service Boundaries

The API is organized so modules can later move into separate services:

- Identity: Firebase OTP, JWT, RBAC.
- Mobility: rides, matching, ETA, tracking.
- Driver: availability, verification, earnings.
- Payments: Razorpay orders, signature verification, refunds, wallet ledger.
- Safety: SOS, route deviation, live sharing.
- Growth: subscriptions, promotions, notifications.
- Intelligence: route optimization, dynamic pricing, demand prediction foundations.

## Scaling Path

1. Add Redis adapter for Socket.io horizontal scaling.
2. Move high-volume location updates to Kafka or NATS.
3. Split payments and safety into isolated services.
4. Add PostGIS queries for precise nearby-driver search.
5. Use Kubernetes HPA with queue lag, CPU, and socket connection metrics.
