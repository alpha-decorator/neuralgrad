-- TEMPORARY: the free answers of Claude (lib/gift.ts says how to remove them). Run it once, after db/progress.sql, and then refresh the schema cache of the Data API in Neon.
-- To remove it: drop function public.gift(boolean); drop table public.gift_used;
create table if not exists public.gift_used (
  user_id uuid not null references neon_auth."user" (id) on delete cascade,
  day date not null,
  n integer not null default 0,
  primary key (user_id, day)
);
create index if not exists gift_used_day on public.gift_used (day);

-- The Data API can be reached from the internet, so nobody may touch the table itself: a learner could set their own count back to zero. Only the function below counts.
alter table public.gift_used enable row level security;
revoke all on public.gift_used from public, anonymous, authenticated;

-- take = true uses up one answer, if there is one. Both limits are here and nowhere else: run this part again to change them. A day ends at midnight UTC.
create or replace function public.gift(take boolean default false) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  each_learner constant integer := 10;
  all_together constant integer := 1000; -- So that many new accounts can't use up the whole credit in one day.
  me uuid := auth.uid();
  today date := (now() at time zone 'utc')::date;
  used integer;
  ok boolean := false;
begin
  if me is null then raise exception 'nobody is logged in' using errcode = '42501'; end if;
  if (select coalesce(sum(g.n), 0) from public.gift_used g where g.day = today) >= all_together then
    return jsonb_build_object('ok', false, 'left', 0, 'of', each_learner);
  end if;
  if take then
    -- One step, so two questions at the same moment can't share one answer.
    insert into public.gift_used as g (user_id, day, n) values (me, today, 1)
      on conflict (user_id, day) do update set n = g.n + 1 where g.n < each_learner
      returning g.n into used;
    ok := used is not null;
    delete from public.gift_used g where g.user_id = me and g.day < today;
  end if;
  if used is null then select g.n into used from public.gift_used g where g.user_id = me and g.day = today; end if;
  return jsonb_build_object('ok', ok, 'left', greatest(0, each_learner - coalesce(used, 0)), 'of', each_learner);
end $$;
revoke all on function public.gift(boolean) from public, anonymous;
grant execute on function public.gift(boolean) to authenticated;
