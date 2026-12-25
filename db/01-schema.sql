create table users(id uuid primary key default gen_random_uuid(), role text not null check(role in('patient','mitra','doctor','admin')),
  phone text not null, name text not null, created_at timestamptz default now());
create table otps(phone text primary key, hash text not null, attempts int not null default 0, sent_at timestamptz default now());
create table clinics(id uuid primary key default gen_random_uuid(), owner_id uuid not null unique references users,
  name text not null, razorpay_account text, kyc_status text not null default 'pending');
create table doctors(user_id uuid primary key references users, fee_paise int not null,
  razorpay_account text, kyc_status text not null default 'pending');
create table appointments(id uuid primary key, patient_id uuid not null references users, doctor_id uuid references doctors,
  clinic_id uuid references clinics, status text not null default 'booked');
create table payments(id uuid primary key default gen_random_uuid(), appointment_id uuid not null references appointments,
  order_id text unique not null, payment_id text unique, amount_paise int not null, status text not null);
create table ledger_entries(id bigserial primary key, payment_id uuid not null references payments, party text not null,
  amount_paise int not null, transfer_id text, status text not null default 'held', unique(payment_id,party));
create table webhook_events(event_id text primary key, received_at timestamptz default now());
