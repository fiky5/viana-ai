export function VianaMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full bg-primary font-display font-bold text-primary-foreground ${className ?? ""}`}
    >
      <span className="text-[0.6em] leading-none">V</span>
      <span className="absolute right-0 top-0 size-[28%] rounded-full border-2 border-background bg-accent" />
    </span>
  );
}
