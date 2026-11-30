# Mart

Next.js App Router storefront and Route Handler backend with TypeScript, Tailwind CSS, Prisma, and PostgreSQL support for a future Supabase database.

The storefront currently uses local demo catalog data so it works without a database. It includes the screenshot-based header, hero slider, product carousels, search and category filtering, persistent cart, quantity controls, and informational pages.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Connect Supabase

1. Create a Supabase project and copy its PostgreSQL connection string.
2. Copy `.env.example` to `.env` and replace the placeholder `DATABASE_URL`.
3. Review the catalog models in `prisma/schema.prisma`.
4. Run `npm run db:migrate` to create and apply a development migration.
5. Check `http://localhost:3000/api/health`; it should report `databaseStatus: "connected"`.
6. Replace the local catalog source in `src/data/catalog.ts` and `src/app/api/products/route.ts` with Prisma queries when the database catalog is ready.

The health endpoint returns HTTP 503 with `not_configured` until `DATABASE_URL` is supplied, and `connection_failed` if PostgreSQL cannot be reached. It never returns the connection string.

## Available scripts

- `npm run lint` - run ESLint.
- `npm run typecheck` - run TypeScript without emitting files.
- `npm run build` - create a production build.
- `npm run db:generate` - generate Prisma Client.
- `npm run db:migrate` - create and apply a development migration.
- `npm run db:deploy` - apply migrations in production.
- `npm run db:push` - push the schema without a migration.
- `npm run db:studio` - open Prisma Studio.

## Storefront behavior

- `/` - hero slider, Trending Today, and Popular Red Wines.
- `/products` - search and category filtering; also available through `GET /api/products?q=...&category=...`.
- `/cart` - persistent cart with quantity updates and removal.
- `/info/[slug]` - placeholder Contact, About, Shipping & Returns, Privacy Policy, and Terms of Service pages until real content is supplied.
- `/api/health` - database configuration and connection status.

Checkout, payment, delivery calculations, and live catalog synchronization are intentionally pending the Supabase setup.
