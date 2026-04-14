# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Artifacts

### Website (`artifacts/website`)
- React + Vite app served at `/`
- **Leverage RCM Solutions** medical billing website
- Pages: Home, Services, Service Detail (8 service subpages), About, Contact
- Services (consistent across all pages):
  - Reduced Denials → `/services/reduced-denials`
  - Increased Revenue → `/services/increased-revenue`
  - Bigger Savings → `/services/bigger-savings`
  - Denial Handling → `/services/denial-handling`
  - Flexible Pricing → `/services/flexible-pricing`
  - Dedicated Team → `/services/dedicated-team`
  - Billing Transparency → `/services/billing-transparency`
  - Revenue Cycle → `/services/revenue-cycle`
- Service data centralized in `src/lib/services-data.ts`
- All "Read More" / "Learn More" buttons link to correct service subpages
- Footer includes correct service links

### API Server (`artifacts/api-server`)
- Express 5 API server
- Routes defined in `src/routes/`
- Served at `/api`

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
