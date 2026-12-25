# Teleconsultation Hub backend (starter)

## Run in dev
1. `cp .env.example .env` and delete the `#` comments after values
2. `docker compose up --build`
3. POST /auth/otp `{"phone":"9000000001"}`, then /auth/verify `{"phone":"9000000001","code":"123456","role":"mitra"}`
4. POST /appointments `{"patientId":"00000000-0000-0000-0000-000000000003","doctorId":"00000000-0000-0000-0000-000000000002"}`
5. POST /dev/pay `{"orderId":"...","amountPaise":30000}`
6. POST /consultations/{appointmentId}/token
7. Log in as doctor (9000000002) and POST /consultations/{appointmentId}/complete

The API listens on localhost only. On a remote server use an SSH tunnel; never expose dev mode (the OTP is fixed).

## Going to prod
- Set APP_MODE=prod, real secrets and the prod keys. The app refuses to start if any are missing.
- Do not use this compose file or 02-seed-dev.sql. Use a managed or hardened Postgres, a production LiveKit with TLS, and HTTPS in front of the API.
- Verify Fast2SMS, Razorpay Route and KYC request shapes in their sandboxes; fill in the KYC TODO.
- Point the Razorpay webhook to /webhooks/razorpay.

## Not included yet
IP rate limiting, KYC endpoints, patient registration, offline sync, prescriptions, refunds, audit logs, website and apps.
