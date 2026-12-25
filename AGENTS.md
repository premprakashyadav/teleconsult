# Teleconsult Hub - Development Guide

## Project Overview

Clinic-to-MBBS teleconsultation platform built with Angular 22.3.4, Ionic 9.1.1, Capacitor 9.2.0, Node.js 24, and deployed to Utho India + Cloudflare Pages.

## Tech Stack

- **Frontend**: Angular 22.3.4 (standalone, Signals, zoneless mode)
- **Mobile**: Ionic 9.1.1 + Capacitor 9.2.0 (Android API 36, iOS 16+)
- **Desktop**: Tauri 2.0 + Electron 33
- **Backend**: Node.js 24 with Express
- **Database**: PostgreSQL with Prisma ORM
- **Auth**: Argon2id password hashing + MFA (speakeasy)
- **Video**: LiveKit for real-time consultations
- **Payments**: Razorpay Route (on_hold transfers) + Cashfree Easy Split
- **Deployment**: Docker + GitHub Actions → Utho VM + Cloudflare Pages

## Project Structure

```
teleconsult-hub/
├── apps/
│   └── web/              # Angular + Ionic PWA
├── packages/
│   ├── shared/           # Shared libraries
│   ├── ui/               # UI components
│   └── api-client/       # API client
├── server/               # Node.js backend
│   ├── src/
│   │   ├── routes/       # API routes
│   │   │   ├── auth.ts   # Argon2id auth + MFA
│   │   │   ├── rpacpc.ts # MBBS verification
│   │   │   ├── livekit.ts # Video + server-locked presence
│   │   │   ├── payment.ts # Razorpay + Cashfree
│   │   │   ├── clinic.ts # Dispatch workflow
│   │   │   ├── doctor.ts # Doctor operations
│   │   │   └── admin.ts  # Admin dashboard
│   │   └── index.ts
│   └── prisma/
│       └── schema.prisma
├── desktop/
│   ├── tauri/            # Tauri desktop wrapper
│   └── electron/         # Electron desktop wrapper
├── docker/
│   └── nginx.conf
├── .github/
│   └── workflows/
│       ├── ci-cd.yml
│       └── cloudflare-pages.yml
├── Dockerfile            # Multi-stage Node 24
├── docker-compose.yml    # Utho deployment
└── package.json
```

## Development Commands

```bash
# Install dependencies
npm install

# Start Angular dev server
cd apps/web && npm run start

# Start backend server
cd server && npm run dev

# Run tests
npm run test

# Lint code
npm run lint

# Build for production
npm run build:prod

# Docker development
docker-compose up -d

# Desktop apps
npm run desktop:tauri    # Tauri
npm run desktop:electron # Electron
```

## Key Features Implemented

### 1. Public & Legal Pages
- Home (/), About (/about), Services (/services), Contact (/contact)
- Terms & Conditions (/termsand-conditions)
- Privacy Policy (/privacy-policy) with DPDP Grievance Officer, AI consent, zero ad-sharing
- Account Deletion (/account-deletion) with in-app flow and statutory retention disclosure

### 2. Authentication
- Argon2id password hashing (server-side)
- Register, Login, Forgot Password, Reset Password
- Roles: DOCTOR, CLINIC, PATIENT, ADMIN
- MFA-protected admin routes with TOTP

### 3. MBBS Verification
- RPACPC API integration for doctor verification
- Consent-based verification (consent="Y")
- Fields: registration_number, year_of_registration, state_medical_council_code

### 4. Clinic Dispatch Workflow
- 4-step: Intake → Doctors → Preview → Sent
- AI extraction for patient data
- Zero-re-entry followup tracking (followup_number)
- Initial vs follow-up fee preview
- Idempotent Confirm & Send

### 5. LiveKit Integration
- Signed webhooks for CONSULTING presence
- Server-locked CONSULTING (HTTP 400 for manual attempts)
- Real-time video consultations

### 6. Payment Gateway
- Razorpay Route: on_hold: true transfers on doctor acceptance
- PATCH /v1/transfers/:id with on_hold: false on Rx confirmation
- Cashfree Easy Split: scheduled/on-demand vendor settlement
- Clinic prepaid wallet top-ups
- Verified doctor payout accounts (UPI/SAVINGS/CURRENT)

### 7. Admin Routes
- /admin/approvals - Doctor/Clinic approvals
- /admin/directory - User directory
- /admin/connection-timeline - Consultation tracking
- /admin/escrow-ledger - Transaction management

## Deployment

### Utho India (₹1,435/mo VM)
- Docker Compose deployment
- PostgreSQL, Redis, API Server, Nginx
- SSH deployment via GitHub Actions

### Cloudflare Pages
- Angular PWA deployment
- Automatic builds on push to main
- Global CDN

### GitHub Actions
- CI: Test, lint, build
- CD: Docker push to GHCR, deploy to Utho, deploy to Cloudflare Pages
- Android/iOS builds via Capacitor

## Compliance

- **DPDP Compliant**: Full Digital Personal Data Protection Act compliance
- **Medical Record Retention**: Statutory retention periods (3-7 years)
- **AI Consent**: Third-party AI usage disclosure
- **Zero Ad-Sharing**: No data sharing with advertisers

## Environment Variables

See `server/.env.example` for required environment variables:
- DATABASE_URL
- JWT_SECRET
- LIVEKIT_URL, LIVEKIT_API_KEY, LIVEKIT_API_SECRET
- RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET
- CASHFREE_APP_ID, CASHFREE_API_KEY, CASHFREE_API_SECRET
- RPACPC_API_URL, RPACPC_API_KEY

## Database Setup

```bash
cd server
npx prisma migrate dev
npx prisma generate
npx prisma studio  # Open Prisma Studio
```

## Capacitor Configuration

```bash
cd apps/web
npm run capacitor:sync
npm run capacitor:build:android
npm run capacitor:build:ios
```

## Desktop Build

```bash
# Tauri
cd desktop/tauri
npm run build

# Electron
cd desktop/electron
npm run build:win    # Windows
npm run build:mac    # macOS
npm run build:linux  # Linux
```
