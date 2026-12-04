import { useEffect, useRef, useState } from "react";
import type { ChatStatus, UIMessage } from "ai";
import { Plus, X, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputSubmit,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { readAssistantStream } from "@/lib/assistant-stream";

const welcome: UIMessage = {
  id: "welcome",
  role: "assistant",
  parts: [
    {
      type: "text",
      text: "**Nataa! Welcome to The Gambia.**\n\nWhere would you like your journey to begin?",
    },
  ],
};

export default function AssistantPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<UIMessage[]>([welcome]);
  const [text, setText] = useState("");
  const [status, setStatus] = useState<ChatStatus>("ready");
  const [error, setError] = useState("");
  const input = useRef<HTMLTextAreaElement>(null);
  const controller = useRef<AbortController | null>(null);
  const busy = status === "submitted" || status === "streaming";
  useEffect(() => {
    if (open && !busy) input.current?.focus();
  }, [open, busy]);
  useEffect(() => () => controller.current?.abort(), []);

  const send = async (content: string) => {
    if (!content.trim() || controller.current) return;
    const request = new AbortController();
    controller.current = request;
    const user: UIMessage = {
      id: crypto.randomUUID(),
      role: "user",
      parts: [{ type: "text", text: content.trim() }],
    };
    const history = [...messages, user];
    const assistantId = crypto.randomUUID();
    setMessages(history);
    setText("");
    setError("");
    setStatus("submitted");
    input.current?.focus();
    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: request.signal,
        body: JSON.stringify({
          messages: history
            .filter((m) => m.id !== "welcome")
            .map((m) => ({
              role: m.role,
              content: m.parts
                .filter((p) => p.type === "text")
                .map((p) => p.text)
                .join("\n"),
            }))
            .filter((m) => m.content),
        }),
      });
      let answer = "";
      await readAssistantStream(response, (event) => {
        if (request.signal.aborted) return;
        if (event.type === "delta") {
          answer += event.text;
          const message: UIMessage = {
            id: assistantId,
            role: "assistant",
            parts: [{ type: "text", text: answer }],
          };
          setStatus("streaming");
          setMessages([...history, message]);
        }
      });
      if (!request.signal.aborted) setStatus("ready");
    } catch (failure) {
      if (!request.signal.aborted) {
        setError(
          failure instanceof Error
            ? failure.message
            : "The assistant could not answer. Please try again later.",
        );
        setText(content);
        setStatus("error");
      }
    } finally {
      if (controller.current === request) controller.current = null;
      input.current?.focus();
    }
  };
  const stop = () => {
    controller.current?.abort();
    setStatus("ready");
  };
  const fresh = () => {
    if (busy) return;
    setMessages([welcome]);
    setError("");
    setText("");
    setStatus("ready");
    input.current?.focus();
  };

  return (
    <section
      className="nataa-assistant-panel"
      hidden={!open}
      aria-label="NaTAA Virtual Assistant"
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
      }}
    >
      <header className="nataa-assistant-head">
        <img src="/favicon.png" alt="NaTAA" width={40} height={40} />
        <div>
          <h2>NaTAA Virtual Assistant</h2>
          <p>Come. Experience. Belong.</p>
        </div>
        <Button
          variant="ghost"
          size="icon-sm"
          title="New conversation"
          aria-label="New conversation"
          disabled={busy}
          onClick={fresh}
        >
          <Plus />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          title="Minimise assistant"
          aria-label="Minimise assistant"
          onClick={onClose}
        >
          <X />
        </Button>
      </header>
      <Conversation className="min-h-0">
        <ConversationContent className="gap-5">
          {messages.map((message) => (
            <Message key={message.id} from={message.role}>
              <MessageContent
                className={message.role === "user" ? "assistant-user-message" : "assistant-answer"}
              >
                {message.parts.map((part, index) =>
                  part.type === "text" ? (
                    <MessageResponse key={index}>{part.text}</MessageResponse>
                  ) : null,
                )}
              </MessageContent>
            </Message>
          ))}
          {messages.length === 1 && (
            <div className="assistant-suggestions">
              {[
                "What can I explore in Bakau?",
                "Help me plan a day in The Gambia",
                "Tell me about Gambian food",
              ].map((question) => (
                <Button
                  key={question}
                  variant="outline"
                  onClick={() => void send(question)}
                  disabled={busy}
                >
                  <Compass aria-hidden />
                  {question}
                </Button>
              ))}
            </div>
          )}
          {status === "submitted" && (
            <div role="status">
              <Shimmer>NaTAA is thinking…</Shimmer>
            </div>
          )}
          {error && (
            <p role="alert" className="assistant-error">
              {error}
            </p>
          )}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>
      <div className="nataa-assistant-compose">
        <PromptInput onSubmit={(message) => send(message.text)}>
          <PromptInputTextarea
            ref={input}
            value={text}
            onChange={(event) => setText(event.target.value)}
            maxLength={12000}
            placeholder="Ask NaTAA about The Gambia…"
            aria-label="Your message to NaTAA"
          />
          <PromptInputFooter className="justify-between">
            <span className="assistant-session-note">This chat isn’t saved</span>
            <PromptInputSubmit status={status} onStop={stop} disabled={!busy && !text.trim()} />
          </PromptInputFooter>
        </PromptInput>
      </div>
    </section>
  );
}
