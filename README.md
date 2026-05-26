# Sparki — AI Influencer Marketing Agency OS

Production-oriented monorepo for a solo agency automation platform.

## Stack
- Frontend: Next.js 15, React, Tailwind-ready foundation
- Backend: Fastify (Node.js)
- Data: PostgreSQL + Prisma
- Queue/automation: Redis + BullMQ-ready architecture
- AI: OpenAI + Ollama routing pattern
- Automation: n8n/webhooks/cron-ready modules

## Modules delivered
- Influencer Discovery Engine
- Brand Discovery Engine
- Outreach + CRM pipeline
- Analytics/ROI/Authenticity
- AI Assistant endpoint
- Automation + scraping architecture skeleton
- Reports + export architecture

## Monorepo structure
- `apps/web` – dashboard + module pages
- `apps/api` – Fastify API
- `prisma` – schema for workspaces, influencers, brands, outreach, campaigns
- `infra/docker` – local infra stack
- `scripts/seed.js` – sample seed script

## Run
```bash
npm install
cp .env.example .env
npm run dev:api
npm run dev:web
```

## API endpoints
- `GET /health`
- `GET /api/influencers`
- `GET /api/brands`
- `GET /api/analytics/overview`
- `POST /api/ai/outreach-generate`

## Automation design
- Daily influencer refresh cron -> queue -> scoring worker -> DB upsert
- Brand discovery queue -> enrichment worker -> CRM stage update
- Outreach sequence queue -> send worker -> reply parser -> pipeline stage transitions
- Report generator queue -> PDF + CSV artifact

## Scraping safety architecture
- Prefer official APIs first.
- Playwright/Puppeteer jobs isolated per platform adapter.
- Proxy manager + backoff + jitter.
- Compliance toggles, platform-specific cooldowns, and account-risk telemetry.

## Scaling roadmap
1. Add Clerk multi-workspace auth + RBAC middleware.
2. Add Prisma migrations and seeders with realistic time-series metrics.
3. Add BullMQ workers for scraping, outreach, AI scoring, reporting.
4. Add vector DB (pgvector) for influencer-brand matching with embeddings.
5. Add n8n connector templates and webhook orchestrations.
6. Add command palette, global search, keyboard shortcuts, and workflow builder.
7. Add PDF renderer and CSV export service.
8. Add observability stack (OpenTelemetry + Prometheus/Grafana).

## Deployment
- Frontend: Vercel (`apps/web`)
- Backend: Railway/VPS Docker (`apps/api`)
- DB: managed PostgreSQL
- Redis: Upstash/Redis Cloud
- Storage: S3/R2 for reports and assets

