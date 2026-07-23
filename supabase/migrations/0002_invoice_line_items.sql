-- Adds freeform custom line items to invoices (in addition to session
-- attendance rows). Run this once in the Supabase SQL Editor if your
-- project already has the tables from supabase/schema.sql.

create table public.invoice_line_items (
  id uuid primary key default gen_random_uuid(),
  invoice_id uuid not null references public.invoices (id) on delete cascade,
  description text not null,
  amount numeric(10, 2) not null
);

create index invoice_line_items_invoice_id_idx on public.invoice_line_items (invoice_id);

alter table public.invoice_line_items enable row level security;

create policy "Authenticated full access" on public.invoice_line_items
  for all to authenticated using (true) with check (true);
