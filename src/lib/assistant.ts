import { z } from "zod";

// Session-only input: callers cannot supply system instructions or stored IDs.
export const assistantInput = z
  .object({
    messages: z
      .array(
        z
          .object({
            role: z.enum(["user", "assistant"]),
            content: z.string().min(1).max(12000),
          })
          .strict(),
      )
      .min(1)
      .max(100),
  })
  .strict();

export type AssistantEvent =
  { type: "delta"; text: string } | { type: "done" } | { type: "error"; message: string };
