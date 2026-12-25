alter table users add abha_id text;
alter table appointments add client_id text unique;
create table partners(id uuid primary key default gen_random_uuid(), kind text not null check(kind in('pharmacy','lab')), name text not null, phone text not null, pincode text not null);
create table orders(id uuid primary key default gen_random_uuid(), appointment_id uuid not null references appointments, partner_id uuid not null references partners,
  items text not null, status text not null default 'placed', created_at timestamptz default now(), unique(appointment_id,partner_id));
