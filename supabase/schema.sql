-- NGZY Badminton — initial schema
-- Run this once in the Supabase SQL Editor (Dashboard > SQL Editor > New query).

create extension if not exists "pgcrypto";

-- students -------------------------------------------------------------

create table public.students (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  fee_per_session numeric(10, 2) not null check (fee_per_session > 0),
  notes text,
  created_at timestamptz not null default now()
);

-- training_sessions ------------------------------------------------------

create table public.training_sessions (
  id uuid primary key default gen_random_uuid(),
  date date not null,
  time time not null,
  location text,
  notes text
);

-- attendance -------------------------------------------------------------

create table public.attendance (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.training_sessions (id) on delete cascade,
  student_id uuid not null references public.students (id) on delete cascade,
  fee_at_time numeric(10, 2) not null,
  invoiced boolean not null default false,
  invoice_id uuid,
  unique (session_id, student_id)
);

create index attendance_session_id_idx on public.attendance (session_id);
create index attendance_student_id_idx on public.attendance (student_id);
create index attendance_invoice_id_idx on public.attendance (invoice_id);

-- invoices -----------------------------------------------------------------

create sequence public.invoice_number_seq;

create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students (id) on delete restrict,
  invoice_number text not null unique
    default ('INV-' || lpad(nextval('public.invoice_number_seq')::text, 5, '0')),
  date_generated timestamptz not null default now(),
  subtotal numeric(10, 2) not null default 0,
  discount_type text not null default 'none' check (discount_type in ('none', 'percent', 'fixed')),
  discount_value numeric(10, 2) not null default 0,
  total numeric(10, 2) not null default 0,
  status text not null default 'draft' check (status in ('draft', 'finalized', 'paid')),
  notes text
);

create index invoices_student_id_idx on public.invoices (student_id);

alter table public.attendance
  add constraint attendance_invoice_id_fkey
  foreign key (invoice_id) references public.invoices (id) on delete set null;

-- invoice_line_items ---------------------------------------------------
-- Freeform custom charges on an invoice, in addition to session attendance.

create table public.invoice_line_items (
  id uuid primary key default gen_random_uuid(),
  invoice_id uuid not null references public.invoices (id) on delete cascade,
  description text not null,
  amount numeric(10, 2) not null
);

create index invoice_line_items_invoice_id_idx on public.invoice_line_items (invoice_id);

-- RLS ------------------------------------------------------------------
-- Single shared admin login: any authenticated user has full access.

alter table public.students enable row level security;
alter table public.training_sessions enable row level security;
alter table public.attendance enable row level security;
alter table public.invoices enable row level security;
alter table public.invoice_line_items enable row level security;

create policy "Authenticated full access" on public.students
  for all to authenticated using (true) with check (true);

create policy "Authenticated full access" on public.training_sessions
  for all to authenticated using (true) with check (true);

create policy "Authenticated full access" on public.attendance
  for all to authenticated using (true) with check (true);

create policy "Authenticated full access" on public.invoices
  for all to authenticated using (true) with check (true);

create policy "Authenticated full access" on public.invoice_line_items
  for all to authenticated using (true) with check (true);
