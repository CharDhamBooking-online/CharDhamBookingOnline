# Chardham Booking Online

Next.js App Router website for Chardham Booking Online, a part of VacationHolidays.

## Requirements

- Node.js 20.9 or later
- npm
- Supabase project for enquiry storage
- Resend account and a verified sender domain for enquiry emails

## Local setup

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Set the environment variables in `.env.local` before testing enquiry submission. Do not commit `.env.local` or share secret keys in chat.

## Supabase setup

1. Create a Supabase project.
2. Apply the SQL migrations in `supabase/migrations/` in filename order using the Supabase CLI or SQL editor.
3. Configure `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY`.
4. Keep the service role key server-side only. It must never use a `NEXT_PUBLIC_` prefix.
5. Create admin users through Supabase Auth, then add their user IDs to `public.admin_users` using a trusted database administrator account.

The enquiry API validates requests server-side, rate-limits submissions by a hashed client address, and saves each enquiry before attempting email delivery. Supabase is required for saving; Resend is optional for accepting an enquiry, and an email failure does not discard the saved request.

## Email setup

Configure `RESEND_API_KEY`, `FROM_EMAIL`, and `OWNER_EMAIL`. Use a sender address on a domain verified with Resend; `RESEND_FROM_EMAIL` remains a backwards-compatible fallback for `FROM_EMAIL`. Customer confirmation and owner notification are sent separately, and each delivery status is tracked on the enquiry. Resend accepting a message does not guarantee delivery to the recipient's inbox. Email failures are recorded without exposing provider details to customers, and the admin enquiry view shows the two statuses independently.

## Payments and production launch

Razorpay credentials are optional and are not used to accept payments in this initial implementation. Keep payment collection disabled until business pricing, provider availability, cancellation terms and payment policy are approved. Do not enable payments by adding keys alone.

Legal pages are editable drafts and require business and legal review before publication. Hotel, vehicle, package pricing and provider inventory are not represented as confirmed. Review travel guidance and replace external photography with licensed, optimized brand assets before launch.

## Verification

```powershell
npm run lint
npx tsc --noEmit
npm run build
```

## Deployment

Deploy the Next.js application to Vercel or another Node.js-compatible host. Set the environment variables from `.env.example` in the deployment environment, apply the Supabase migration, verify the sender domain with Resend, and configure `https://chardhambookingonline.com` as the production domain. Verify the sitemap, robots file, contact details, database policies and email delivery before launch.
