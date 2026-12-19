import type { ReactNode } from "react";
import { VianaMark } from "./viana-mark";

export function ChatHeader({ children }: { children?: ReactNode }) {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex h-16 w-full max-w-3xl items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <VianaMark className="size-8" />
          <span className="font-display text-lg font-semibold tracking-tight">
            Viana AI
          </span>
        </div>
        {children}
      </div>
    </header>
  );
}
