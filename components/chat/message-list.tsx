"use client";

import type { UIMessage } from "ai/ui";
import { useEffect, useRef, type ReactNode } from "react";
import { ChatMessage, TypingIndicator } from "./message";

type Props = {
  messages: UIMessage[];
  status: "submitted" | "streaming" | "ready" | "error";
  children?: ReactNode;
};

export function MessageList({ messages, status, children }: Props) {
  const endRef = useRef<HTMLDivElement>(null);
  const last = messages[messages.length - 1];

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, status]);

  const waitingForReply = status === "submitted" && last?.role === "user";

  return (
    <div className="flex-1 overflow-y-auto">
      <div
        className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8"
        role="log"
        aria-live="polite"
        aria-label="Percakapan dengan Viana"
      >
        {messages.map((m) => (
          <ChatMessage key={m.id} message={m} />
        ))}
        {waitingForReply && <TypingIndicator />}
        {children}
        <div ref={endRef} />
      </div>
    </div>
  );
}
