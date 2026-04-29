# Habit Tracker PWA

A mobile-first Progressive Web App for tracking daily habits with streak calculations, built as a Stage 3 technical implementation exercise.

---

## Project Overview

Habit Tracker is a fully client-side PWA that allows users to:

- Sign up and log in with email and password (local auth)
- Create, edit, and delete daily habits
- Mark habits complete or incomplete for today
- View live current streak counts
- Install the app as a PWA on any device
- Use the app offline after first load

All persistence is local — no backend or remote database. State is stored in `localStorage` using deterministic keys.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 App Router |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Persistence | localStorage |
| Unit Tests | Vitest + React Testing Library |
| E2E Tests | Playwright |
| PWA | Web App Manifest + Service Worker |

---

## Setup Instructions

### Prerequisites

- Node.js >= 18.x
- npm >= 9.x

### Install

```bash
git clone https://github.com/your-username/habit-tracker-pwa.git
cd habit-tracker-pwa
npm install
```

### Generate PWA Icons

```bash
node scripts/generate-icons.js
```

This creates `public/icons/icon-192.png` and `public/icons/icon-512.png`.

---

## Run Instructions

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

---

## Test Instructions

### All Tests

```bash
npm test
```

### Unit Tests (with coverage)

```bash
npm run test:unit
```

Coverage report is generated at `coverage/index.html`. The minimum threshold is 80% line coverage for `src/lib/`.

### Integration / Component Tests

```bash
npm run test:integration
```

### End-to-End Tests

```bash
# Requires the app to be running (handled automatically by Playwright config)
npm run test:e2e
```

To run E2E tests with a visible browser:

```bash
npx playwright test --headed
```

To view the Playwright report:

```bash
npx playwright show-report
```

---

## Local Persistence Structure

All data is stored in `localStorage` using these keys:

### `habit-tracker-users`

JSON array of registered users:

```json
[
  {
    "id": "uuid-v4",
    "email": "user@example.com",
    "password": "plain-text-password",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

> Note: Passwords are stored in plain text for this local-only stage. In production, hashing (bcrypt) would be required.

### `habit-tracker-session`

Active session object or `null`:

```json
{
  "userId": "uuid-v4",
  "email": "user@example.com"
}
```

### `habit-tracker-habits`

JSON array of all habits across all users:

```json
[
  {
    "id": "uuid-v4",
    "userId": "uuid-v4",
    "name": "Drink Water",
    "description": "8 glasses per day",
    "frequency": "daily",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "completions": ["2024-06-14", "2024-06-15"]
  }
]
```

Each habit is user-scoped via `userId`. The dashboard only renders habits matching the active session's `userId`.

---

## PWA Support

### Manifest

`public/manifest.json` declares the app name, theme color, icons, and `start_url`. It is linked from the root `<head>` via Next.js metadata.

### Service Worker

`public/sw.js` implements a **cache-first** strategy for the app shell and a **network-first** strategy for Next.js internal routes. The service worker is registered in `src/components/shared/ServiceWorkerRegistrar.tsx`, a client component rendered in the root layout.

On first load, the SW caches:
- `/` `/login` `/signup` `/dashboard`
- `/manifest.json`
- Icon files

On subsequent loads (including offline), the SW serves these from cache, preventing a hard crash.

### Install Prompt

On supported browsers, the browser will show its native "Add to Home Screen" prompt after the PWA criteria are met.

---

## Trade-offs and Limitations

| Trade-off | Reason |
|---|---|
| Plain-text passwords | Local-only auth; no server to hash on. Production must use bcrypt. |
| No token expiry | Sessions persist until explicit logout. Acceptable for local-only use. |
| Daily frequency only | Per spec; weekly/custom frequencies are out of scope for Stage 3. |
| No real-time sync | localStorage is tab-local. Multi-tab use may cause state divergence. |
| Icon generation script | Real icons should be SVG-designed; placeholder blue squares are used for CI. |
| SW caching Next.js chunks | Next.js generates hashed filenames; only the app shell HTML routes are pre-cached. JS chunks are network-first with cache fallback. |

---

