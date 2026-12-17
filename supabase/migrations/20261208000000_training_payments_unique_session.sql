-- Prevent duplicate training_payments rows when Stripe redelivers (or
-- concurrently delivers) the same checkout.session.completed event.
--
-- One Stripe checkout session should produce at most one training_payments
-- row. The webhook now upserts on this column instead of unconditionally
-- inserting. Historical rows migrated from Apple Notes predate Stripe and
-- have no session, so the column is nullable — Postgres unique indexes
-- allow any number of NULLs, so those rows are unaffected.

alter table public.training_payments
  add column if not exists stripe_session_id text;

create unique index if not exists training_payments_stripe_session_id_key
  on public.training_payments (stripe_session_id);
