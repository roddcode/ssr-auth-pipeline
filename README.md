# SSR Auth Pipeline

A production-grade, Next.js 16 authentication architecture designed to handle concurrent network requests during token expiration seamlessly. This project implements a **client-side Mutex Queue** paired with Edge-native JWT validation to guarantee zero workflow interruptions, even on unstable connections or fast-paced UI interactions.

## ⚡ The Mutex Architecture

In a standard SPA/SSR hybrid, if an access token expires and the user performs an action that triggers 5 concurrent API requests, the backend will reject all 5 with `401 Unauthorized`. Naive implementations will attempt to refresh the token 5 times or instantly redirect the user to login, causing race conditions and losing state.

This pipeline solves this at the fetcher level:
1. Intercepts the first `401`.
2. Freezes subsequent outgoing requests, placing them into a Promise-based Mutex queue.
3. Issues a single, silent `POST /api/auth/refresh` request.
4. Upon successful refresh, resolves the queue and retries the frozen requests.
5. Only redirects to `/login` if the refresh token itself is expired or invalid.

The result is a completely uninterrupted user experience.

## 🛠️ Stack

- **Framework**: Next.js 16 (App Router + Turbopack)
- **Language**: TypeScript Strict Mode (Zero `any` policy)
- **Authentication**: `jose` (Edge-compatible symmetric JWT cryptography)
- **Validation**: `zod`
- **Linting & Formatting**: Biome (Replacing ESLint + Prettier)
- **Styling**: Tailwind CSS v4 (`@theme` CSS-first integration)
- **Package Manager**: pnpm

## 🔒 Security Posture

- **Fail-Fast Initialization**: The environment strictly requires `JWT_SECRET`. Auto-generation fallbacks are intentionally disabled to prevent silent session invalidation across server restarts.
- **Edge-First**: The `proxy.ts` (middleware) uses `jose` to validate symmetric HS256 signatures directly at the Edge without hitting the Node runtime, keeping latency under ~5ms.
- **Strict Cookies**: All tokens are strictly `HttpOnly`, `Secure` (in production), and scoped to `SameSite=lax`.
- **Server Actions**: Form submissions use React 19 Server Actions, eliminating client-side JS parsing for authentication boundaries.

## 🚀 Getting Started

1. Clone the repository and install dependencies:
   ```bash
   pnpm install
   ```

2. Set your environment variables:
   ```bash
   export JWT_SECRET="your_secure_random_string_here"
   ```

3. Start the Turbopack development server:
   ```bash
   pnpm dev
   ```

4. Navigate to `http://localhost:3000` to interact with the authentication flow.

## 🧪 Testing the Mutex

A visual testing harness is built directly into the Dashboard:
1. Login to access the secure `/dashboard` route.
2. Open your browser's Developer Tools -> Application -> Cookies.
3. Manually delete the `access_token` to simulate expiration.
4. Click the **"Fire 10 Requests"** button rapidly.
5. Observe the Network tab: You will see exactly **one** call to `/api/auth/refresh`, followed by the 10 original requests completing successfully in order.

## 💅 UI & Ergonomics

Built under a philosophy of "Surgical Minimalism", specifically tailored for fast-paced professional environments (e.g., Clinical CRMs):
- **Oklch Color Space**: Precise lightness-based color management avoiding intermediate grays.
- **Touch Ergonomics**: Enforced minimum `44x44px` touch targets across all interactive elements.
- **High Contrast**: Enforced hierarchical typography using weight tracking instead of font-size variance. 

---
*Built for absolute resilience at the network boundary.*
