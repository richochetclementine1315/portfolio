---
title: Taurus
kicker: Production-grade payments backend
year: 2026
order: 2
status: building
summary: A multi-service payments platform in Go built around a double-entry ledger, with concurrency-safe transfers, idempotency keys, an auth service, a gRPC and gateway layer, event-driven sagas on NATS JetStream, and observability, security hardening and Kubernetes deployment planned across a 24-part build.
stack: [Go, PostgreSQL, sqlc, pgx, Redis, gRPC, NATS JetStream, Kubernetes]
repo: https://github.com/richochetclementine1315/Taurus
parts:
  - Production-grade payments backend — project setup and wallet service skeleton
  - Designing a double-entry ledger — ledger schema and migrations
  - Type-safe SQL with sqlc + pgx — sqlc queries, pgx pool and ledger store
  - Config, logging & errors — slog logging, request IDs, middleware and HTTP errors
  - The wallet API — deposits, validation and keyset pagination
  - Moving money safely — concurrency-safe transfers with row locks, lock ordering and retries
  - Idempotency keys — for deposits and transfers, with a Redis fast path
  - The auth service — argon2id passwords, EdDSA access tokens and rotating refresh tokens
  - gRPC between services — buf, interceptors, error codes and a client with deadlines
  - The API gateway — JWT at the edge, Redis rate limits, CORS and timeouts; wallets owned by users
  - Events with NATS JetStream — transactional outbox, relay and a durable consumer
  - Transfer service & sagas — holds in the wallet, retries and compensation
  - Notification service — idempotent consumers, retries with backoff and a dead-letter queue
  - Observability — OpenTelemetry tracing across HTTP, gRPC and NATS, Prometheus metrics and Grafana dashboards
  - Testing like a pro — testcontainers, table tests, ledger invariants, race and fuzz fixes, and a k6 load test
  - Shipping it — distroless images, probes with draining, embedded migrations, CI, and the system in compose
  - Outbound webhooks — signed deliveries with retries, a delivery log, replay, and a verifying receiver
  - Multi-currency & FX — expiring quotes, exact rates and rounding, four-entry postings, and fees
  - Fraud & risk checks — velocity limits in Redis, a rules engine, and manual review of risky transfers
  - Reconciliation & reporting — scheduled jobs with leader election, nightly ledger reconciliation, CSV statements and trial balances
  - Security hardening — mTLS between services, least-privilege database roles, an audit log, and govulncheck
  - Performance — an honest load test, pprof behind mTLS, a proxy buffer pool, a statements index, and a bulkhead for reports
  - Kubernetes — a kind cluster, one Helm chart for six services, rolling updates under load, and autoscaling
  - Chaos & the final demo — a chaos harness that proves the books balance, Toxiproxy for network faults, and a game day
---
