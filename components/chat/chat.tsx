"use client";

import { useChat } from "@ai-sdk/react";
import { RotateCcw, SquarePen } from "lucide-react";
import { ChatHeader } from "./chat-header";
import { Composer } from "./composer";
import { EmptyState } from "./empty-state";
import { MessageList } from "./message-list";

export function Chat() {
  const { messages, sendMessage, status, stop, error, regenerate, setMessages } =
    useChat();

  const isBusy = status === "submitted" || status === "streaming";
  const send = (text: string) => sendMessage({ text });

  return (
    <div className="flex h-dvh flex-col">
      <ChatHeader>
        {messages.length > 0 && (
          <button
            type="button"
            onClick={() => {
              stop();
              setMessages([]);
            }}
            className="flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <SquarePen className="size-4" aria-hidden="true" />
            Obrolan baru
          </button>
        )}
      </ChatHeader>

      <main className="flex min-h-0 flex-1 flex-col">
        {messages.length === 0 ? (
          <EmptyState onPick={send} />
        ) : (
          <MessageList messages={messages} status={status}>
            {error && (
              <div
                role="alert"
                className="flex flex-col items-start gap-3 rounded-2xl border border-border bg-card p-4 text-sm"
              >
                <p className="text-foreground">
                  Maaf, Viana sedang mengalami kendala. Silakan coba lagi.
                </p>
                <button
                  type="button"
                  onClick={() => regenerate()}
                  className="flex items-center gap-2 rounded-full bg-primary px-3 py-1.5 font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                  Coba lagi
                </button>
              </div>
            )}
          </MessageList>
        )}
      </main>

      <Composer onSend={send} onStop={stop} isBusy={isBusy} />
    </div>
  );
}
