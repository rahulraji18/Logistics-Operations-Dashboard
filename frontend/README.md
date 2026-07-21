# Manifest — Logistics Operations Dashboard (Frontend)

Next.js 14 (App Router) + TypeScript + Tailwind frontend for the Logistics Operations
Dashboard assignment. Built to match the Express/Swagger backend routes for auth,
dashboard KPIs/analytics, shipments, and delivery executives.

## Features

- **Login** — JWT-based sign in against `POST /api/auth/login`, token stored in a cookie,
  attached to every request via an axios interceptor, auto-redirect to `/login` on 401.
- **Dashboard** — KPI cards (`GET /api/dashboard/kpis`) and an area chart of delivered /
  in-transit / delayed shipments over time (`GET /api/dashboard/analytics`).
- **Shipment listing** — debounced search, status filter, sortable columns, and
  server-side pagination against `GET /api/shipments`.
- **Shipment details** — route summary, customer/executive/weight details, and a
  history timeline (`GET /api/shipments/:id`, `GET /api/shipments/history/:id`).
- **Responsive UI** — sidebar collapses on mobile, tables scroll horizontally, cards
  reflow to a single column.

## Getting started

```bash
npm install
cp .env.local.example .env.local
# edit .env.local to point at your backend, e.g. http://localhost:4000/api
npm run dev
```

Visit `http://localhost:3000` — it redirects to `/login`.

## Project structure

```
app/
  login/page.tsx              Sign-in screen
  (dashboard)/layout.tsx       Auth-guarded shell with sidebar
  (dashboard)/dashboard/page.tsx
  (dashboard)/shipments/page.tsx
  (dashboard)/shipments/[id]/page.tsx
components/                   Sidebar, KPICard, ShipmentTable, AnalyticsChart, etc.
lib/api.ts                     Axios client + typed calls for every backend route
lib/auth-context.tsx           Auth state (login/logout/profile) via React context
types/index.ts                 Shared TypeScript types matching the API models
```

## Notes on the backend contract

The API client in `lib/api.ts` expects:

- `POST /api/auth/login` → `{ accessToken, user }`
- `GET /api/dashboard/kpis` → `{ totalShipments, inTransit, deliveredToday, delayed, activeExecutives, onTimeRate }`
- `GET /api/dashboard/analytics?range=30d` → `[{ label, delivered, inTransit, delayed }, ...]`
- `GET /api/shipments?page&limit&search&status&sortBy&order` → `{ data, meta: { page, limit, total, totalPages } }`

Adjust the response shapes in `types/index.ts` and `lib/api.ts` if your actual backend
controllers return slightly different field names.
