# Hommywell

Hommywell is a Next.js storefront for home appliances, wired to the Express/Mongo API in [`hommywell-backend`](./hommywell-backend).

## Stack

- **Frontend:** Next.js (App Router) on port `3000`
- **Backend:** Express API on port `4600` (`/api/v1`)
- **Database:** MongoDB
- **Sessions:** Redis + httpOnly cookies (`hw_access` / `hw_refresh`)

## Local setup

### 1. Backend

```bash
cd hommywell-backend
cp .env.example .env
npm install
# Requires MongoDB + Redis running locally
npm run seed          # electronics catalog + admin/seller/customer
npm run dev           # http://localhost:4600
```

Default seed credentials (password `123456` unless `SEED_PASSWORD` is set):

| Role | Email |
|------|--------|
| Admin | `admin@hommywell.com` |
| Seller | `seller@hommywell.com` |
| Customer | `customer@hommywell.com` |

### 2. Frontend

```bash
# from repo root
cp .env.local.example .env.local
npm install
npm run dev           # http://localhost:3000
```

`NEXT_PUBLIC_API_URL` should point at `http://localhost:4600/api/v1`.

## What is wired

- Public catalog (home featured, products, categories, PDP, search)
- Auth (register / login / logout) with cookie sessions
- Guest cart/wishlist in `localStorage`; merges into server cart/wishlist on login
- COD checkout via `POST /customer/order` with `paymentMethod: "cod"`
- Account order history

Cashfree, Shiprocket, and Google OAuth remain available through backend env vars but are optional.

## Smoke checklist

1. Seed backend and open storefront — featured products and categories load
2. `/products?search=heater` returns matches
3. Open a PDP by slug, add to cart as guest
4. Register/login — cart merges to server
5. Checkout with COD — order number shown; cart cleared
6. Account page lists the order
7. Grep: no remaining `paridhan` / `Paridhan` / `pa_access` strings
