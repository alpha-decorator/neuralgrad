-- The progress of each learner: one row for each account. Run it once, after Neon Auth and the Data API are on.
create table if not exists public.progress (
  user_id uuid primary key default auth.uid() references neon_auth."user" (id) on delete cascade,
  data jsonb not null check (jsonb_typeof(data) = 'object' and octet_length(data::text) < 800000),
  rev integer not null default 1,
  updated_at timestamptz not null default now()
);

-- The Data API can be reached from the internet, so the database itself decides: only a learner’s own row.
alter table public.progress enable row level security;
alter table public.progress force row level security;
revoke all on public.progress from public, anonymous, authenticated;
grant usage on schema public to authenticated;
grant select, insert, update on public.progress to authenticated;

drop policy if exists own_read on public.progress;
drop policy if exists own_add on public.progress;
drop policy if exists own_change on public.progress;
create policy own_read on public.progress for select to authenticated using (user_id = (select auth.uid()));
create policy own_add on public.progress for insert to authenticated with check (user_id = (select auth.uid()));
create policy own_change on public.progress for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
