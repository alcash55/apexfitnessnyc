-- The token hook used to copy client_id only when a link existed. Refreshing
-- a session keeps the previous token's claims as the starting point, so an
-- unlinked user kept the old client_id until they signed in again. Remove
-- the claim when no clients row points at the user.

create or replace function public.custom_access_token_hook(event jsonb)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  claims jsonb;
  user_id uuid := (event->>'user_id')::uuid;
  is_admin_user boolean;
  linked_client_id uuid;
begin
  select exists(select 1 from public.admins where auth_user_id = user_id)
    into is_admin_user;

  select id into linked_client_id
  from public.clients
  where auth_user_id = user_id;

  claims := coalesce(event->'claims', '{}'::jsonb);
  claims := jsonb_set(claims, '{is_admin}', to_jsonb(is_admin_user));
  if linked_client_id is not null then
    claims := jsonb_set(claims, '{client_id}', to_jsonb(linked_client_id));
  else
    claims := claims - 'client_id';
  end if;

  event := jsonb_set(event, '{claims}', claims);
  return event;
end;
$$;

grant execute on function public.custom_access_token_hook(jsonb) to supabase_auth_admin;
revoke execute on function public.custom_access_token_hook(jsonb) from authenticated, anon, public;
