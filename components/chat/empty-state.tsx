const SUGGESTIONS = [
  "Bantu aku menyusun rencana belajar 30 hari",
  "Jelaskan cara kerja AI dengan bahasa sederhana",
  "Tuliskan caption Instagram untuk kedai kopi",
  "Ide resep makan malam dari tempe dan sayur",
];

export function EmptyState({ onPick }: { onPick: (text: string) => void }) {
  return (
    <div className="flex flex-1 flex-col justify-center overflow-y-auto">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-4 py-10">
        <div className="flex flex-col gap-4">
          <p className="viana-rise text-sm font-medium text-primary">
            Asisten AI kamu
          </p>
          <h1
            className="viana-rise font-display text-5xl font-semibold leading-[1.05] tracking-tight text-balance md:text-7xl"
            style={{ animationDelay: "80ms" }}
          >
            Halo, aku Viana.
            <br />
            <span className="text-muted-foreground">Mau ngobrol apa hari ini?</span>
          </h1>
        </div>

        <ul
          className="viana-rise grid gap-2 sm:grid-cols-2"
          style={{ animationDelay: "200ms" }}
          aria-label="Saran pertanyaan"
        >
          {SUGGESTIONS.map((s) => (
            <li key={s}>
              <button
                type="button"
                onClick={() => onPick(s)}
                className="h-full w-full rounded-2xl border border-border bg-card px-4 py-3 text-left text-sm leading-relaxed text-foreground transition-colors hover:border-primary hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {s}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
