import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  validateUIMessages,
  type UIMessage,
} from "ai";

export const maxDuration = 30;

const MODEL = "anthropic/claude-sonnet-5.5";
const MAX_MESSAGES = 60;
const MAX_TOTAL_CHARS = 40_000;

const INSTRUCTIONS = `Kamu adalah Viana, asisten AI yang ramah, hangat, dan cerdas.
- Jawab dalam bahasa yang dipakai pengguna (default: Bahasa Indonesia yang santai namun sopan).
- Berikan jawaban yang jelas, ringkas, dan akurat. Gunakan Markdown (daftar, judul kecil, blok kode) bila membantu.
- Jika tidak yakin, katakan terus terang daripada mengarang jawaban.
- Jangan pernah mengaku sebagai manusia.`;

function badRequest(message: string) {
  return Response.json({ error: message }, { status: 400 });
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return badRequest("Body permintaan tidak valid.");
  }

  const rawMessages = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
    return badRequest("Pesan tidak ditemukan.");
  }
  if (rawMessages.length > MAX_MESSAGES) {
    return badRequest("Percakapan terlalu panjang. Mulai obrolan baru.");
  }

  let messages: UIMessage[];
  try {
    messages = await validateUIMessages({ messages: rawMessages });
  } catch {
    return badRequest("Format pesan tidak valid.");
  }

  if (messages.some((m) => m.role !== "user" && m.role !== "assistant")) {
    return badRequest("Peran pesan tidak diizinkan.");
  }

  const totalChars = messages.reduce(
    (sum, m) =>
      sum +
      m.parts.reduce(
        (s, p) => s + (p.type === "text" ? p.text.length : 0),
        0,
      ),
    0,
  );
  if (totalChars > MAX_TOTAL_CHARS) {
    return badRequest("Pesan terlalu panjang.");
  }

  const result = streamText({
    model: MODEL,
    instructions: INSTRUCTIONS,
    messages: await convertToModelMessages(messages),
    onError: ({ error }) => {
      console.error("Viana chat error:", error);
    },
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}
