# GREENPULSE — Community Renewable Energy Awareness and Management Portal

**GREENPULSE** is a full-stack community and campus sustainability web application designed for an engineering college societal outreach initiative. It helps Indian households, resident welfare associations, and students understand renewable energy—especially rooftop solar—estimate preliminary sizing and environmental benefits transparently, review sample electricity consumption patterns, and participate in local sustainability drives.

---

## Project Objectives

- Demystify grid-tied rooftop solar PV systems and state net-metering fundamentals for Indian communities.
- Provide transparent preliminary solar sizing and CO₂ offset calculators with clearly disclosed engineering assumptions.
- Demonstrate household and campus electricity consumption analytics using clearly labelled sample data (without connecting to live smart meters).
- Coordinate campus workshops, energy audits, and neighbourhood solar literacy initiatives.
- Maintain strict security boundaries using Firebase Authentication, user-scoped Firestore rules, and role-based administrator access.

---

## Key Features (8 Portal Sections)

1. **Public Home Page** — Mission overview, reference engineering baselines, and direct navigation to all portal capabilities.
2. **Renewable Energy Awareness Hub** — Categorized learning guides (`Solar PV`, `Net Metering`, `Microgrids`, `Efficiency`) with expandable engineering notes.
3. **Solar Energy Calculator** — Validated inputs (state irradiance preset, shade-free roof area, monthly bill, illustrative tariff) with live preliminary kW sizing and optional saving to Firestore.
4. **Energy Monitoring Dashboard** — Chart.js visualization of clearly labelled sample monthly consumption vs. illustrative solar output, with loading, empty, and error states.
5. **Environmental Impact Estimator** — Annual CO₂ avoided, tree-absorption proxy, and thermal coal equivalent using disclosed Indian grid baselines (`0.82 kg CO₂/kWh`).
6. **Community Initiatives** — Filterable directory of campus workshops, energy audits, and neighbourhood drives with member sign-in RSVP support.
7. **User Dashboard** — Authenticated workspace synced with Firebase Authentication and Firestore for managing saved solar estimates and electricity logs.
8. **Administrator Dashboard** — Role-gated governance console protected by Firestore security rules and `/admins/{uid}` verification.

---

## Technology Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Lucide Icons, Chart.js (`react-chartjs-2`)
- **Backend:** Node.js, Express (`server.ts`)
- **Database & Auth:** Firebase Firestore, Firebase Authentication (Google Sign-In)
- **Security & Validation:** Hardened Firestore Security Rules (`firestore.rules`), ESLint Security Rules Plugin (`@firebase/eslint-plugin-security-rules`), synchronized client validators

---

## Installation & Local Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env.local` (never commit `.env` or `.env.local`):
   ```bash
   cp .env.example .env.local
   ```
   Update values as needed:
   - `APP_URL`: Base URL where the application is hosted
   - `GEMINI_API_KEY`: Optional server-side key if AI features are added later (not used in Stage 1)

3. **Configure Firebase**
   - Either provide `firebase-applet-config.json` locally or set the `VITE_FIREBASE_*` environment variables (recommended for Vercel deployments).
   - Add your deployed domain (e.g., `*.vercel.app`) to **Firebase Console → Authentication → Settings → Authorized domains** for Google Sign-In.
   - Deploy `firestore.rules` to your Firebase project before production use.

4. **Run in development mode**
   ```bash
   npm run dev
   ```
   The Express + Vite server runs on `http://localhost:3000`.

5. **Type-check & production build**
   ```bash
   npm run lint
   npm run build
   npm start
   ```

6. **Deploy to Vercel**
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Serverless API endpoints in `api/` (`/api/health`, `/api/reference/assumptions`) and SPA routing rewrites in `vercel.json` are preconfigured.

---

## Project Structure

```text
├── api/                            # Vercel serverless API routes (/api/health, /api/reference/assumptions)
├── shared/                         # Shared reference constants used by both Express and Vercel functions
├── server.ts                       # Node.js Express server for local & standalone Node hosting
├── vercel.json                     # Vercel Vite build & SPA rewrite configuration
├── index.html                      # HTML entry point & typography setup
├── package.json                    # Scripts and dependencies
├── firebase-blueprint.json         # Firestore entity schemas and collection map
├── firestore.rules                 # Hardened Firestore security rules
├── firestore.rules.test.ts         # Adversarial security test cases
├── security_spec.md                # Phase 0 security invariants specification
├── eslint.config.mjs               # ESLint config for Firestore security rules
├── .env.example                    # Environment variable template
└── src/
    ├── App.tsx                     # Root application & hash-based section routing
    ├── index.css                   # Global Tailwind CSS v4 design tokens
    ├── assets/images/              # Generated community & campus solar photography
    ├── components/
    │   ├── charts/                 # Chart.js visualization components
    │   ├── common/                 # BrandMark, ErrorBoundary, ViewStates, AssumptionBanner, ResilientImage
    │   └── layout/                 # TopBar, Sidebar, AppShell
    ├── config/
    │   ├── assumptions.ts          # Disclosed calculation parameters & labelled sample datasets
    │   └── navigation.ts           # Portal section definitions and access tiers
    ├── context/
    │   └── AuthContext.tsx         # Firebase Auth provider & role state
    ├── lib/
    │   ├── firebase.ts             # Firebase SDK initialization & connection check
    │   ├── firestoreErrorHandler.ts# Structured Firestore error reporting
    │   └── validators.ts           # Input validators synced with firebase-blueprint.json
    ├── pages/                      # Page views for all 8 GREENPULSE sections
    ├── services/
    │   ├── apiService.ts           # Backend API client
    │   ├── energyCalculations.ts   # Pure solar sizing and CO2 calculation logic
    │   └── firestoreService.ts     # Firestore CRUD and query services
    └── types/
        └── domain.ts               # Shared TypeScript interfaces
```

---

## Scope & Assumption Disclosures

- GREENPULSE does **not** connect to real smart meters or utility DISCOM billing APIs.
- All baseline dashboards and starter initiatives use **clearly labelled sample data**.
- Government solar subsidy amounts are **not** fabricated or hardcoded, as eligibility and rates vary by state DISCOM and MNRE policy updates.
