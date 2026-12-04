import { createFileRoute } from "@tanstack/react-router";
import { assistantInput } from "@/lib/assistant";

export const Route = createFileRoute("/api/assistant")({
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
        } catch {
          return Response.json(
            { message: "The assistant is temporarily unavailable. Please try again later." },
            { status: 503 },
          );
        }
      },
    },
  },
});
