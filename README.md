# CHE Uganda

A Next.js full-stack starter for CHE Uganda's creative design platform.

## Requirements
- Node.js 20+
- PostgreSQL database
- Cloudinary account for reference-image uploads

## Local setup
1. Copy `.env.example` to `.env`.
2. Set `DATABASE_URL` to your PostgreSQL connection string.
3. Generate a strong `AUTH_SECRET` (at least 32 characters).
4. Install dependencies: `npm install`
5. Generate Prisma client and create tables: `npx prisma db push`
6. Seed the service catalogue: `npm run db:seed`
7. Start the app: `npm run dev`

Open http://localhost:3000.

## Admin bootstrap
The first account created is a customer. Do not promote users by editing frontend data. For initial deployment, promote the intended owner account directly in the trusted database console:
`UPDATE "User" SET role = 'ADMIN' WHERE email = 'ronaldchrispus0@gmail.com';`
Only do this after that user has registered and verified their identity. Never expose database credentials.

## Deploy to Vercel
1. Push this project to a private GitHub repository.
2. Import it into Vercel.
3. Add all required environment variables.
4. Provision PostgreSQL (for example Neon or Supabase) and set `DATABASE_URL`.
5. Run `npx prisma db push` from a trusted deployment workflow or locally against the production database.
6. Deploy and connect `cheuganda.com` in Vercel domain settings; configure DNS at the registrar.

## Important production work still required
This starter includes working registration/login, customer session handling, quote submission and signed Cloudinary upload authorization. Before public launch, complete and test:
- Email verification and password reset using a transactional email provider.
- Admin CRUD screens for portfolio, services, quotations, orders and settings.
- Admin quotation issuance and customer approval flow.
- Payment gateway checkout, signed webhooks and server-side transaction verification.
- Manual payment instructions and reconciliation.
- WhatsApp Business API templates and delivery handling.
- Rate limiting, audit logs, backup policy, privacy policy and terms.
- Security review and end-to-end tests.

Payment and messaging credentials are intentionally not fabricated. No payment is marked successful without provider verification.

## Brand
CHE Uganda — Creativity That Defines Your Brand.
Palette: navy `#0B1D3A`, white `#FFFFFF`, electric blue `#168BFF`.
