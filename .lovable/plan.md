# Fix Ask NaTAA "could not answer right now"

## What I found

I asked the assistant the same test question on each address:

| Address | Result |
| --- | --- |
| www.nataagambia.com and nataa-gambia.vercel.app | Fails in a quarter of a second with "The assistant could not answer right now…" |
| Lovable preview | Fails with "…its AI credits need replenishing." |
| naa-tide-gambia-discoveries.lovable.app | Answers normally |

Two separate causes, both confirmed:

1. **Your OpenAI account has no credits.** Calling OpenAI with your saved key returns: "You have no credits remaining. Add credits to continue using the API." The assistant is switched on with OpenAI (gpt-6.1-sol), so every host that uses your key fails until credits are added.
2. **Your domain is missing its settings in Vercel.** The CMS on www.nataagambia.com still reports `CMS_DATABASE_URL`, `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` as missing. Without the storage settings the assistant cannot read your "switched on with OpenAI" choice, so it falls back to Lovable's built-in AI service, which only exists on Lovable hosting. That fallback fails instantly and produces the message you saw. The exact failure code on Vercel is not visible from here; step 1 below records it.

The message is therefore honest but unhelpful: nothing is wrong with the chat window itself.

## What I will change in the site

1. **Record the real reason.** When the assistant fails, write the cause (no key on this host, provider refused, out of credits, monthly cap reached) to the server log, never to the visitor.
2. **Stop calling a service that is not there.** On a host without Lovable's built-in AI (Vercel), skip it instead of failing, and tell the visitor plainly: "Ask NaTAA is not switched on for this website yet. Please use the search and menus meanwhile."
3. **Fall back where a fallback exists.** On Lovable-hosted addresses, when your own OpenAI key is refused (for example, no credits), answer through the built-in service instead of showing an error. On your own domain there is no such fallback, by design, because that site is independent of Lovable.
4. **Owner-only status line.** In the CMS AI settings, show whether the visitor assistant is actually able to answer on this host and, if not, the one reason why (key missing, storage unreachable, out of credits, cap reached).
5. **Tests** for each case: own key works, own key refused with and without a fallback, no service on the host, monthly cap reached.

No change to the chat design, the assistant's instructions, your content, the CMS records or the database.

## What only you can do

These cannot be done from here because there is no connection to your Vercel or OpenAI accounts:

1. Add credits in your OpenAI account (Billing).
2. In Vercel → Project → Settings → Environment Variables, save `OPENAI_API_KEY` together with the CMS database and storage settings listed in the deployment guide from last time, for both the website and the CMS service.
3. Redeploy.

After you redeploy I will test the assistant on www.nataagambia.com and confirm it answers.

## Checks

- Unit tests for the five cases above, plus the existing suite.
- Ask a real question in the preview on phone and desktop sizes and confirm an answer appears.
- Ask on the live domain after your redeploy; before that, confirm the clearer message shows there.

## Technical details

- `src/routes/api/assistant.ts`: extract the provider choice into a small pure function (`own` → `gateway` → `none`) keyed on `ownProvider()`, `process.env.LOVABLE_API_KEY` and the error class; `console.error` the `GatewayError.code`/`httpStatus` or CMS error message; on own-provider failure with a gateway key present, continue to `streamResponse`; keep the 402 and monthly-cap messages.
- `cms/lib/ai.mjs` / `routes3.mjs`: add a `publicStatus` field to `settingsView()` (key present, `ai-public.json` readable, usage vs cap); a cheap provider probe only on an explicit owner click, so opening settings spends nothing.
- `deploy/VERCEL.md`: reconcile the storage variable names with what `missingSettings()` reports (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`) and state that Ask NaTAA on Vercel needs `OPENAI_API_KEY` plus storage access.
- Tests beside `src/lib/assistant.test.ts`.
