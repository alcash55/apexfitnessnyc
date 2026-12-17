# Supabase settings only the project owner can change

Project: `derekw0803's Project` (`syjbeztrbuezlmzmspfz`). Alex has the Developer role, which can run SQL and read keys but cannot change Auth settings. These steps need the Owner, in the Supabase dashboard.

`supabase/config.toml` and `supabase/templates/` hold the same settings for a local stack.

## 1. Turn on the access token hook

Authentication → Hooks → Customize Access Token (JWT) Claims → Postgres function `public.custom_access_token_hook` → Enable.

Without it, tokens carry no `is_admin` or `client_id`. Admins get a 404 on `/admin`, and linked clients see "Your account isn't linked to a client profile yet."

## 2. Make signup invite-only

Authentication → Sign In / Providers → turn off "Allow new users to sign up". Keep the Email provider on.

The app has no signup form, but the Auth API accepts signups from anyone holding the public key until this is off. Admin invites still work.

## 3. URLs

Authentication → URL Configuration:

- Site URL: the production origin, such as `https://apexfitnessnyc.com`. Email links are built from it.
- Redirect URLs: add `http://localhost:3000/**` and the production origin followed by `/**`.

## 4. Email templates

Authentication → Emails → Templates. Paste these over the defaults:

- Invite user: `supabase/templates/invite.html`, subject "You're invited to APEX"
- Reset password: `supabase/templates/recovery.html`, subject "Reset your APEX password"

The default links put the session in a URL fragment the server never sees, so invite links fail. The new links send a `token_hash` to `/auth/callback`, which verifies it server-side in any browser.

## 5. Email delivery

Authentication → Emails → SMTP Settings. Supabase's built-in sender only delivers to members of the project's organization, and only a few emails an hour. Clients need a real provider, such as Resend or Postmark, before invites and resets reach them.

## 6. Password length

Authentication → Sign In / Providers → Email → minimum password length 8, to match the app's form.
