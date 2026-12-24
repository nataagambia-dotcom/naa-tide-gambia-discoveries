import { createFileRoute } from "@tanstack/react-router";
import { assistantInput } from "@/lib/assistant";

// The owner's choice for the visitor assistant is saved by the CMS to private storage (published/ai-public.json),
// so it also works on a host without a database connection. Checked at most once a minute per server instance.
type OwnProvider = { provider: string; model: string; monthlyTokenLimit: number };
let cached: { at: number; value: OwnProvider | null } | undefined;
async function ownProvider(): Promise<OwnProvider | null> {
  if (cached && Date.now() - cached.at < 60000) return cached.value;
  let value: OwnProvider | null = null;
  try {
    const [{ getBlob, storageMode }, { keyFor }] = await Promise.all([import("../../../cms/lib/storage.mjs"), import("../../../cms/lib/ai.mjs")]);
    const config = JSON.parse((await getBlob("published/ai-public.json", storageMode(), { timeoutMs: 3000 })).toString("utf8")) as { enabled?: boolean; provider?: string; model?: string; monthlyTokenLimit?: number };
    if (config.enabled && config.provider && config.model && keyFor(config.provider)) value = { provider: config.provider, model: config.model, monthlyTokenLimit: Number(config.monthlyTokenLimit) || 0 };
  } catch {
    // Not configured or storage unreachable: fall back to the built-in AI service.
  }
  cached = { at: Date.now(), value };
  return value;
}

export const Route = createFileRoute("/api/assistant")({ staticData: { sitemap: false },
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (Number(request.headers.get("content-length") ?? 0) > 1300000) {
          return Response.json(
            { message: "This conversation is too long. Start a fresh conversation." },
            { status: 413 },
          );
        }
        const input = assistantInput.safeParse(await request.json().catch(() => null));
        if (!input.success)
          return Response.json({ message: "Please send a valid conversation." }, { status: 400 });
        try {
          const own = await ownProvider();
          if (own) {
            // Independent route: the owner's own provider key through the provider-neutral CMS layer.
            const [{ complete, publicUsage, addPublicUsage }, { assistantInstructions }] = await Promise.all([import("../../../cms/lib/ai.mjs"), import("@/lib/assistant-context.server")]);
            // The owner pays for this key: stop at the monthly cap set in the dashboard. If the count cannot be read, do not spend.
            if (own.monthlyTokenLimit <= 0 || (await publicUsage()).tokens >= own.monthlyTokenLimit)
              return Response.json({ message: "The assistant has reached its limit for this month. Please use the site search and menus meanwhile." }, { status: 503 });
            // Only the recent part of a long conversation is sent, to keep each request small.
            const history = input.data.messages.slice(-8).map((m) => ({ role: m.role, text: m.content.slice(0, 4000) }));
            const answer = await complete({ provider: own.provider, model: own.model, system: assistantInstructions(), maxTokens: 1500, history });
            await addPublicUsage(answer.usage);
            const frame = (event: unknown) => `data: ${JSON.stringify(event)}\n\n`;
            return new Response(frame({ type: "response.output_text.delta", delta: answer.text || "I could not find an answer. Please try rephrasing." }) + frame({ type: "response.completed" }), { headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-store" } });
          }
          const { streamResponse, GatewayError } = await import("@lovable.dev/ai-gateway");
          const { assistantInstructions } = await import("@/lib/assistant-context.server");
          try {
            const stream = await streamResponse(
              {
                model: "openai/gpt-6.1-sol",
                instructions: assistantInstructions(),
                input: input.data.messages,
              },
              { signal: request.signal },
            );
            const response = stream.toResponse();
            response.headers.set("Cache-Control", "no-store");
            return response;
          } catch (error) {
            if (error instanceof GatewayError) {
              const message =
                error.httpStatus === 402
                  ? "The assistant is temporarily unavailable because its AI credits need replenishing."
                  : "The assistant could not answer right now. Your message is still here; please try again later.";
              return Response.json({ message }, { status: 503 });
            }
            throw error;
          }
        } catch (error) {
          const text = error instanceof Error ? error.message : "";
          const noCredits = /\b(429|credits?|quota|billing)\b/i.test(text);
          return Response.json(
            {
              message: noCredits
                ? "The assistant is temporarily unavailable because its AI credits need replenishing."
                : "The assistant is temporarily unavailable. Please try again later.",
            },
            { status: 503 },
          );
        }
      },
    },
  },
});
