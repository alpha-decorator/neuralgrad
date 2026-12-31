-- The learners’ own API keys for the tutor: one row for each account. Run it once, after db/progress.sql.
-- Each key in `data` is already encrypted by the Worker (worker/keys.mjs). The secret that opens it is only in Cloudflare, so this table alone is worth nothing to a thief.
create table if not exists public.tutor_keys (
  user_id uuid primary key default auth.uid() references neon_auth."user" (id) on delete cascade,
  data jsonb not null check (jsonb_typeof(data) = 'object' and octet_length(data::text) < 40000),
  rev integer not null default 1,
  updated_at timestamptz not null default now()
);

alter table public.tutor_keys enable row level security;
alter table public.tutor_keys force row level security;
revoke all on public.tutor_keys from public, anonymous, authenticated;
grant select, insert, update on public.tutor_keys to authenticated;

drop policy if exists own_read on public.tutor_keys;
drop policy if exists own_add on public.tutor_keys;
drop policy if exists own_change on public.tutor_keys;
create policy own_read on public.tutor_keys for select to authenticated using (user_id = (select auth.uid()));
create policy own_add on public.tutor_keys for insert to authenticated with check (user_id = (select auth.uid()));
create policy own_change on public.tutor_keys for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
