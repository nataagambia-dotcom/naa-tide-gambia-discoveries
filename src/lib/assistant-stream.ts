import type { AssistantEvent } from "./assistant";

export async function readAssistantStream(
  response: Response,
  onEvent: (event: AssistantEvent) => void,
) {
  if (!response.ok) {
    const body: unknown = await response.json().catch(() => null);
    const message =
      body && typeof body === "object" && "message" in body && typeof body.message === "string"
        ? body.message
        : "The assistant is unavailable right now. Please try again later.";
    throw new Error(message);
  }
  const reader = response.body?.getReader();
  if (!reader) throw new Error("The assistant did not return a response.");
  const decoder = new TextDecoder();
  let buffer = "";
  let completed = false;
  const processFrame = (frame: string) => {
    const data = frame
      .split("\n")
      .filter((line) => line.startsWith("data:"))
      .map((line) => line.slice(5).trim())
      .join("\n");
    if (!data || data === "[DONE]") return;
    const event: unknown = JSON.parse(data);
    if (!event || typeof event !== "object" || !("type" in event)) return;
    if (
      (event.type === "response.output_text.delta" || event.type === "response.refusal.delta") &&
      "delta" in event &&
      typeof event.delta === "string"
    ) {
      onEvent({ type: "delta", text: event.delta });
    } else if (event.type === "response.completed") {
      completed = true;
      onEvent({ type: "done" });
    } else if (
      ["error", "gateway.error", "response.failed", "response.incomplete"].includes(
        String(event.type),
      )
    ) {
      throw new Error(
        "The reply could not finish. Any partial answer remains here; please try again later.",
      );
    }
  };
  try {
    while (true) {
      const { value, done } = await reader.read();
      buffer += decoder.decode(value, { stream: !done }).replace(/\r\n/g, "\n");
      const frames = buffer.split("\n\n");
      buffer = frames.pop() ?? "";
      for (const frame of frames) processFrame(frame);
      if (done) break;
    }
    if (buffer.trim()) processFrame(buffer);
    if (!completed)
      throw new Error("The reply ended before it was complete. Please try again later.");
  } finally {
    reader.releaseLock();
  }
}
