# Server setup (Ubuntu 24.04, 2 vCPU / 4 GB is enough to start)

## A. Test on your own computer (dev, mocks)
1. `cp .env.example .env`, remove the `#` comments.
2. `docker compose up --build -d`
3. `docker compose exec api node dist/create-admin.js 9000000000 'ChooseALongPassword'`
4. Open http://localhost:3000. OTP is always 123456. Register a doctor and a clinic, then approve both as admin (any account id, e.g. acc_test1).

## B. Production server
1. Point a domain (A record) to the server IP.
2. `ssh root@SERVER_IP`, then `apt update && apt upgrade -y && curl -fsSL https://get.docker.com | sh`
3. `ufw allow OpenSSH && ufw allow 80 && ufw allow 443 && ufw enable`
4. From your computer: `scp teleconsult-hub-full.zip root@SERVER_IP:`; on the server: `apt install -y unzip && unzip teleconsult-hub-full.zip && cd hub`
5. Create video keys: a LiveKit Cloud project (simplest) or self-hosted LiveKit with TLS.
6. `cp .env.example .env`, remove comments, then set:
   - APP_MODE=prod, DOMAIN=app.example.com
   - DB_PASSWORD=(output of `openssl rand -hex 16`), DATABASE_URL=postgres://hub:THAT_PASSWORD@db:5432/hub
   - JWT_SECRET and RAZORPAY_WEBHOOK_SECRET (`openssl rand -hex 32`)
   - LIVEKIT_URL=wss://..., LIVEKIT_API_KEY, LIVEKIT_API_SECRET
   - FAST2SMS_API_KEY, RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, KYC_API_URL, KYC_API_KEY
7. `docker compose -f docker-compose.prod.yml up --build -d`
8. `docker compose -f docker-compose.prod.yml exec api node dist/create-admin.js YOUR_MOBILE 'LongPassword'`
9. In Razorpay: enable Route, create linked accounts, add webhook https://YOUR_DOMAIN/webhooks/razorpay for `payment.captured` with the same secret.
10. Logs: `docker compose -f docker-compose.prod.yml logs -f api`
11. Backup daily: `docker compose -f docker-compose.prod.yml exec -T db pg_dump -U hub hub > backup.sql`

## Before real patients
Update the KYC mapping in src/providers.ts (approval fails in prod until then). Test SMS, payment, held transfer and release with test keys. Add OTP rate limiting by IP, audit logs and refunds. Get legal review (DPDP Act, Telemedicine Practice Guidelines).
