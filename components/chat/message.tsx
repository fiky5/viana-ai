import type { UIMessage } from "ai/ui";
import ReactMarkdown from "react-markdown";
import { VianaMark } from "./viana-mark";

function getText(message: UIMessage) {
  return message.parts
    .map((p) => (p.type === "text" ? p.text : ""))
    .join("");
}

export function ChatMessage({ message }: { message: UIMessage }) {
  const text = getText(message);

  if (message.role === "user") {
    return (
      <div className="viana-rise flex justify-end">
        <p className="sr-only">Kamu:</p>
        <div className="max-w-[85%] whitespace-pre-wrap rounded-3xl rounded-br-md bg-primary px-4 py-2.5 leading-relaxed text-primary-foreground">
          {text}
        </div>
      </div>
    );
  }

  return (
    <div className="viana-rise flex gap-3">
      <VianaMark className="mt-0.5 size-7" />
      <div className="min-w-0 flex-1">
        <p className="sr-only">Viana:</p>
        <div className="viana-markdown text-foreground">
          <ReactMarkdown
            components={{
              a: ({ node: _node, ...props }) => (
                <a {...props} target="_blank" rel="noopener noreferrer" />
              ),
            }}
          >
            {text}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
}

export function TypingIndicator() {
  return (
    <div className="flex items-center gap-3">
      <VianaMark className="size-7" />
      <div className="flex items-center gap-1" aria-label="Viana sedang mengetik">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-1.5 rounded-full bg-muted-foreground"
            style={{
              animation: "viana-dot 1.2s ease-in-out infinite",
              animationDelay: `${i * 0.15}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
