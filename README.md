# Aura Tech website

A lightweight Next.js site for Aura Tech with eight KSh packages and Paystack-hosted card checkout. Payment secrets remain server-side; package amounts are validated on the server and the return page verifies transactions with Paystack before showing confirmation.

## Run locally

1. Install Node.js 20.9+ (Node 20 LTS or newer recommended; required by Next.js 16).
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and set `PAYSTACK_SECRET_KEY` to a Paystack **test** secret key. Keep it private; never add it to frontend code or commit it.
4. Run `npm run dev` and open `http://localhost:3000`.
5. Test a complete checkout using Paystack's test environment before switching to live credentials.

## Deploy to Vercel

1. Push this folder to a Git repository and import it into Vercel (framework: Next.js; default build command is `next build`).
2. In Vercel → Project → Settings → Environment Variables, set:
   - `PAYSTACK_SECRET_KEY` — use the live secret only when approved and ready to accept real payments. This is server-only; do not use a `NEXT_PUBLIC_` prefix.
   - `NEXT_PUBLIC_SITE_URL` — the canonical HTTPS URL for the deployed site, e.g. `https://your-domain.example` (no trailing slash).
3. Add the same variables to Preview/Development with test keys as appropriate. Redeploy after adding or changing variables.
4. In the Paystack dashboard, complete the business/account setup, enable the relevant Kenya/KES payment channels and verify your live payment configuration. Test successful, cancelled, and failed payments end-to-end.
5. Update the contact email `hello@auratech.co.ke` in `app/page.tsx` and `app/payment/complete/page.tsx` to the real monitored Aura Tech address before launch. Connect the desired domain in Vercel and set that exact URL as `NEXT_PUBLIC_SITE_URL`.

Paystack calls happen only from `/api/paystack/initialize` and `/api/paystack/verify`. Do not put secret keys in browser code, Git, a public issue, or a chat. After you provide keys, add them directly to Vercel's encrypted environment variables rather than the source files.

## Package prices

Quick Start KSh 300; Starter Website KSh 10,000; Business Website KSh 30,000; Commerce Website KSh 75,000; AI Chatbot KSh 80,000; Business Automation KSh 100,000; Growth Suite KSh 200,000; Custom Build KSh 500,000.

The KSh 300 Quick Start is positioned as a paid discovery booking. Package wording, scope, timelines, taxes, and contact details should be reviewed/confirmed by Aura Tech before live launch. This site does not yet save orders in a database or send automated order emails; add those integrations if needed for operations.
