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

## Using it without AI credits

Answers written by AI always cost something, whichever route is used:

| Route | Cost | Works on www.nataagambia.com |
| --- | --- | --- |
| Your own OpenAI key (current choice) | OpenAI credits, currently empty | Yes, once credits and settings are added |
| Lovable's built-in AI | Lovable workspace credits, with a monthly allowance included in every plan | No, Lovable-hosted addresses only |
| **Guide mode, no AI (proposed)** | **Free** | **Yes** |

Guide mode: Ask NaTAA searches your own records (places, experiences, things to do, news, visitor information) and replies with the matching pages, a short line from each and a link. It does not write free-form answers or hold a conversation, but it never runs out of credits and needs no key or account.

I propose building guide mode as the automatic stand-in: whenever AI is unavailable (no credits, no key, monthly cap reached), Ask NaTAA answers from your records instead of showing an error. When AI is available it behaves as now. A switch in the CMS AI settings lets you choose "Guide mode only" so no credits are ever spent.

Your CMS can also use a Google Gemini key instead of OpenAI. I have not checked Google's current free allowance, so see Google AI Studio's pricing page before relying on it.

## What I will change in the site

1. **Record the real reason.** When the assistant fails, write the cause (no key on this host, provider refused, out of credits, monthly cap reached) to the server log, never to the visitor.
2. **Stop calling a service that is not there.** On a host without Lovable's built-in AI (Vercel), skip it instead of failing, and tell the visitor plainly: "Ask NaTAA is not switched on for this website yet. Please use the search and menus meanwhile."
3. **Fall back where a fallback exists.** On Lovable-hosted addresses, when your own OpenAI key is refused (for example, no credits), answer through the built-in service instead of showing an error. On your own domain there is no such fallback, by design, because that site is independent of Lovable.
4. **Owner-only status line.** In the CMS AI settings, show whether the visitor assistant is actually able to answer on this host and, if not, the one reason why (key missing, storage unreachable, out of credits, cap reached).
5. **Guide mode** as described above: answers from your own records with links, used automatically when AI cannot answer, plus a "Guide mode only" switch in the CMS AI settings.
6. **Tests** for each case: guide mode finds the right places and never invents one, own key works, own key refused with and without a fallback, no service on the host, monthly cap reached.

No change to the chat design, the assistant's instructions, your content, the CMS records or the database.

## What only you can do

Needed only if you want AI-written answers on your own domain; guide mode works without any of it.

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
- Guide mode: a pure `guideAnswer(question)` in `src/lib/assistant-guide.ts` built on `src/lib/discovery-search.ts` and `matchesSiteQuery`, returning up to five records by permanent key with their real titles and links; the route emits it in the same event-stream frames the panel already reads, so `AssistantPanel` needs no change. `publicMode: "ai" | "guide"` is added to `published/ai-public.json`.
- Tests beside `src/lib/assistant.test.ts`.
