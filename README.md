Auth Project
============

A minimal Next.js (App Router) authentication example with API routes for signup, login, logout, and a protected user endpoint.

Features
--------

-   Email/password signup and login flows
-   JWT/session handling for authenticated requests
-   Simple user model and DB config
-   Lightweight React UI components for forms

Quick Start
-----------

-   Requirements: Node 18+, npm or pnpm
-   Install:

-   Environment: set variables used by `database/dbconfig.ts` and auth (e.g. `DATABASE_URL`, `JWT_SECRET`)
-   Run dev server:

API Endpoints
-------------

-   `POST /api/users/signup` --- create a new user
-   `POST /api/users/login` --- authenticate and return token/session
-   `POST /api/users/logout` --- clear session/token
-   `GET /api/users/me` --- return current authenticated user

(Endpoints implemented under `app/api/users/*`.)

Structure (key files)
---------------------

-   `app/` --- Next.js app routes and pages
-   `components/` --- form and UI components
-   `database/dbconfig.ts` --- DB connection/config
-   `models/userModel.ts` --- user schema/model
-   `lib/` --- validation/util helpers
-   `helpers/getDataFromToken.ts` --- token parsing helper

Notes
-----

-   Adapt environment and DB settings before running in production.
-   Expand validation and error handling for production readiness.