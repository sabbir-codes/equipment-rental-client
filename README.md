# EquipRent — Equipment Rental Platform (Client)

A marketplace where equipment owners list construction, photography, vehicle, agriculture, electronics and event equipment for rent, and customers browse, book and pay for it online. Admins review listings and manage users and rentals.

This repository is the **Next.js frontend**. The REST API lives in [equipment-rental-server](https://github.com/sabbir-codes/equipment-rental-server).

## Live URL & repositories

- **Live site:** https://equipment-rental-client-seven.vercel.app
- **API:** https://equipment-rental-server-self.vercel.app
- **GitHub (client):** https://github.com/sabbir-codes/equipment-rental-client
- **GitHub (server):** https://github.com/sabbir-codes/equipment-rental-server

## Demo credentials

| Role | Email | Password |
|---|---|---|
| Admin | `admin@admin.com` | `Admin123` |
| Owner | `owner@owner.com` | `Owner123` |
| Customer | `customer@customer.com` | `Customer123` |

Test payments: card `4242 4242 4242 4242`, any future expiry, any CVC.

## Key features

**Everyone**
- Animated home page: hero banner, featured equipment (6 approved items from the API), categories, how it works, why choose us, trusted owners and customer reviews
- All Equipment page with **server-side** search (name, category, location), filters (category, rental type, price range, availability), sorting (newest, price low–high, high–low) and pagination — all kept in the URL, so links and reloads keep the results
- Responsive layout from 390px phones to wide desktops; loading, empty and error states throughout

**Authentication** (Better Auth + MongoDB adapter)
- Email/password registration with name, email, photo URL and password rules (uppercase, lowercase, 6+ characters) enforced in the form and on the server
- Google sign-in; new accounts, including Google ones, get the **Customer** role
- Sessions persist across reloads; private routes redirect to login and return you to the page you wanted
- Short-lived JWTs (via Better Auth's JWT plugin) authenticate calls to the Express API

**Customers**
- Equipment details page with owner information and rental terms
- Add/remove favorites
- Booking modal with date range, quantity, contact and delivery details, a live price estimate, and a server-side availability check
- Secure payment with **Stripe Checkout**; the success page confirms the booking from the server, never from the redirect alone
- Dashboard: My Rentals, Favorites, My Profile (edit name, photo, phone, address)

**Owners**
- Add equipment with **imgbb image upload** (uploaded through a server route, so the API key never reaches the browser); new listings start as *pending*
- My Equipment with status, edit and delete; Equipment Rentals with customer and payment details
- Analytics: listed equipment, completed rentals, total and monthly earnings (charts)

**Admins**
- All Users with search, role filter and role changes
- All Equipment with approve / reject (with reason) / edit / delete
- All Rentals with start, complete, cancel and cancel-with-refund actions
- Analytics: users, equipment, bookings, pending approvals, completed rentals, revenue and monthly charts
- Every admin action asks for confirmation and gives toast feedback; permissions are enforced by the API, not just the UI

## Tech stack

Next.js 16 (App Router, React 19, TypeScript) · Tailwind CSS 4 · shadcn/ui (Radix) · Better Auth · Motion (Framer Motion) · Recharts · Stripe Checkout (via the API) · imgbb

## npm packages

| Package | Used for |
|---|---|
| `next`, `react`, `react-dom` | App framework (App Router, Server Components) |
| `better-auth` | Authentication, sessions, Google login, JWT plugin |
| `mongodb` | MongoDB driver for Better Auth's adapter |
| `react-hook-form`, `@hookform/resolvers`, `zod` | Forms and validation |
| `radix-ui`, `class-variance-authority`, `cn`, `lucide-react` | shadcn/ui components, styling helpers, icons |
| `motion` | Animations ([Motion for React](https://motion.dev), formerly Framer Motion) |
| `recharts` | Dashboard charts (via shadcn/ui Chart) |
| `sonner` | Toast notifications |
| `tailwindcss`, `@tailwindcss/turbopack`, `tw-animate-css` | Styling *(dev)* |
| `shadcn` | Component CLI and base styles *(dev)* |
| `typescript`, `eslint`, `eslint-config-next`, `babel-plugin-react-compiler`, `@types/*` | Tooling *(dev)* |

## Getting started

### Prerequisites
- Node.js 20+
- A MongoDB database (MongoDB Atlas works)
- The [API server](https://github.com/sabbir-codes/equipment-rental-server) running locally
- Optional: Google OAuth credentials and an imgbb API key

### 1. Install
```bash
npm install
```

### 2. Environment variables
Create `.env.local` in the project root (it is git-ignored):

```env
# Server-only
BETTER_AUTH_SECRET=<random 32+ character string>   # e.g. npx @better-auth/cli secret
BETTER_AUTH_URL=http://localhost:3000              # this app's URL, no trailing slash
MONGODB_URI=<your MongoDB connection string>       # same database as the API
DB_NAME=equipment_rental
GOOGLE_CLIENT_ID=<google oauth client id>          # optional: enables Google login
GOOGLE_CLIENT_SECRET=<google oauth client secret>
IMGBB_API_KEY=<imgbb api key>                      # used by the server-side upload route

# Public (sent to the browser)
NEXT_PUBLIC_API_URL=http://localhost:5000          # API base URL, no trailing slash

# Optional: only if you see "querySrv ECONNREFUSED" locally
# DNS_SERVERS=8.8.8.8,1.1.1.1
```

Only `NEXT_PUBLIC_API_URL` reaches the browser; every other value stays on the server.
For Google login, add `http://localhost:3000/api/auth/callback/google` (and your live URL's equivalent) as an authorized redirect URI in Google Cloud Console.

### 3. Run
```bash
npm run dev     # http://localhost:3000
```

New accounts are customers. To create the first admin, set `role: "admin"` on that user in the `user` collection; after that, roles can be changed from **Dashboard → All Users**.

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |

## Project structure

```
src/
  app/
    (main)/        public pages: home, all equipment, equipment details, login, register, payment
    dashboard/     customer, owner and admin dashboards + analytics overview
    api/           Better Auth handler and the imgbb upload route
  components/      UI building blocks (shadcn/ui in components/ui)
  lib/             auth, API client, data fetchers, validation, pricing helpers
  config/          site, categories and dashboard navigation
  proxy.ts         redirects signed-out users away from private routes
```
