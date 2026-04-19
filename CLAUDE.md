# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Green Power EMS — a React 19 SPA client portal for an energy management system. The frontend authenticates against a Django REST backend and displays dashboard data for users with the CLIENT role.

## Commands

- `npm run dev` — Start Vite dev server (port 5173, proxies `/api/*` to `http://127.0.0.1:8000`)
- `npm run build` — Production build to `/dist`
- `npm run preview` — Preview production build locally

No test runner or linter is configured.

## Architecture

**Feature-based module structure** under `src/`:

- `app/` — Bootstrap (`AppProviders.jsx` wraps BrowserRouter + AuthProvider), route definitions (`router.jsx`), and global styles/theme (`styles.css`)
- `features/` — Domain modules, each with `components/` and optionally `context/`. Currently: `auth/` and `dashboard/`
- `layouts/` — Page shells: `AuthShellLayout` (login pages) and `DashboardLayout` (authenticated pages)
- `pages/` — Thin route-level components that compose layouts + feature components
- `shared/lib/` — `api.js` (fetch wrapper with error parsing), `config.js` (env vars), `storage.js` (localStorage session persistence)
- `shared/ui/` — Cross-feature UI primitives (`BrandMark`, `LoadingScreen`)

**Routing** (React Router v6): Public routes use `PublicOnlyGuard`, protected routes use `AuthenticatedClientGuard` (requires authenticated + CLIENT role + primary_mapping). Catch-all redirects to `/`.

**Auth flow**: JWT tokens stored in localStorage under key `"green-power-ems-client-auth"`. `AuthContext` provides `login`, `logout`, `authenticatedRequest` (auto-refreshes on 401), and `loadPortalContext`. Token refresh uses rotation.

**Styling**: Tailwind CSS v4 with custom theme variables (`gp-emerald-*`, `gp-slate-*`) defined in `src/app/styles.css`.

## Environment Variables

- `VITE_API_BASE_URL` — Backend API base URL (empty string in production for relative paths via nginx proxy)
- `VITE_ADMIN_BASE_URL` — Admin panel URL

`.env` files are committed to the repo (not gitignored).

## Deployment

Multi-stage Docker build: Node 24-alpine → nginx 1.27-alpine. Nginx proxies `/api/*` to the backend and serves the SPA with fallback to `index.html`. Static assets under `/assets/*` get 1-year cache headers.
