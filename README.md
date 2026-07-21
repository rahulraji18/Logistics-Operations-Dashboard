# Logistics-Operations-Dashboard

## Deployment & Submission

- **Live application URL:** https://logistics-operations-dashboard-git-299e01-rahulraji18s-projects.vercel.app/
- **GitHub repository:** https://github.com/rahulraji18/Logistics-Operations-Dashboard

### Quick Setup (Local)

Backend
```
cd backend
npm install
cp .env.example .env
# edit .env with your Postgres and JWT settings
npm run db:migrate
npm run db:seed
npm run dev
```

Frontend
```
cd frontend
npm install
cp .env.local.example .env.local
# set NEXT_PUBLIC_API_URL to your backend, e.g. http://localhost:4000/api
npm run dev
```

### Demo credentials

- Email: `admin@logistics.com`
- Password: `Admin@123`

### Technology stack

- Backend: Node.js, Express, Sequelize, PostgreSQL, TypeScript, JWT, Zod
- Frontend: Next.js (App Router), React, TypeScript, Tailwind CSS, Recharts, Axios

### Database (recommended schema overview)

- `users` — id, first_name, last_name, email, password, role, is_active, created_at, updated_at
- `delivery_executives` — id, name, phone, vehicle_number, status, created_at, updated_at
- `shipments` — id, tracking_number, customer_name, customer_phone, pickup_address, delivery_address, package_weight, status (enum), executive_id, created_by, created_at, updated_at
- `shipment_histories` — id, shipment_id, status (enum), remarks, updated_by, created_at

Status enum values (existing): `PENDING`, `PICKED_UP`, `IN_TRANSIT`, `OUT_FOR_DELIVERY`, `DELIVERED`, `FAILED`, `CANCELLED`.

### Approximate time taken

- Development + testing: ~6-10 hours (approximate)

### Package / ZIP

A zip of the repository has been created in the workspace as `logistics-operations-dashboard.zip`.

If you want, I can also push this README change to `main` and attach the zip for download.
