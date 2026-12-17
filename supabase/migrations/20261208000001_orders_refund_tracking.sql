-- Refund tracking: record amounts, not just a status enum, so a partial
-- refund isn't reported as a full refund and so a replayed
-- checkout.session.completed can be checked against what's already been
-- refunded.
--
-- orders.status gains two more possible values alongside the existing
-- 'paid': 'partially_refunded' and 'refunded'. It stays a plain text
-- column (no enum type), consistent with how it was already defined.

alter table public.orders
  add column if not exists amount_refunded integer not null default 0;

alter table public.training_payments
  add column if not exists amount_refunded integer not null default 0;

-- Guard at the database layer (not just in application code) against a
-- duplicate or out-of-order checkout.session.completed event flipping a
-- refunded/partially-refunded order back to "paid". This makes the
-- invariant hold no matter which code path writes to this table, now or
-- later.
create or replace function public.orders_guard_refund_status()
returns trigger
language plpgsql
as $$
begin
  if old.status in ('refunded', 'partially_refunded') and new.status = 'paid' then
    new.status := old.status;
    new.amount_refunded := old.amount_refunded;
  end if;
  return new;
end;
$$;

drop trigger if exists orders_guard_refund_status on public.orders;
create trigger orders_guard_refund_status
  before update on public.orders
  for each row execute function public.orders_guard_refund_status();
