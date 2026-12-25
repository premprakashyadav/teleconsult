alter table users add pass_hash text;
create unique index account_phone on users(phone) where pass_hash is not null;
alter table clinics add reg_no text;
alter table doctors add reg_no text;
alter table appointments add complaint text, add vitals jsonb, add consent_at timestamptz, add created_at timestamptz default now();
create table prescriptions(appointment_id uuid primary key references appointments, diagnosis text not null, medicines text not null, advice text, signed_at timestamptz default now());
