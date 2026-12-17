-- The privacy policy promises consent before collecting contact/health
-- information, but nothing persisted that the submitter actually checked
-- the consent box -- the old gate lived only in the browser (disabled
-- submit button), leaving no server-side record. Nullable: existing rows
-- predate this column and never captured the checkbox.
alter table public.contacts
  add column consent_at timestamptz;
