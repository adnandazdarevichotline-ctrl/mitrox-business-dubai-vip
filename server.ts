import "dotenv/config";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import type { Request, Response } from "express";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DIST_DIR = path.resolve(__dirname, "dist");
const HAS_DIST = fs.existsSync(path.join(DIST_DIR, "index.html"));
const RUNNING_UNDER_TSX =
  process.execArgv.some((arg) => arg.includes("tsx")) ||
  Boolean(process.env.TSX_TSCONFIG_PATH);
const USE_VITE_DEV =
  process.env.NODE_ENV === "development" ||
  (process.env.NODE_ENV !== "production" && (RUNNING_UNDER_TSX || !HAS_DIST));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    timeout: 25000,
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Dedicated v1beta client for Gemini transcription and TTS models
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    timeout: 25000,
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const LANGUAGE_NAMES: Record<string, string> = {
  DE: "German (Deutsch)",
  BHS: "Bosnian/Croatian/Serbian (BHS)",
  TR: "Turkish (Türkçe)",
  EN: "English",
  ES: "Spanish (Español)",
  AR: "Arabic (العربية)",
  PL: "Polish (Polski)",
  RU: "Russian (Русский)",
};

const ALLOWED_AUDIO_MIMES = new Set([
  "audio/webm",
  "audio/mp4",
  "audio/ogg",
  "audio/wav",
  "audio/mpeg",
  "audio/mp3",
  "audio/aac",
  "audio/flac",
  "audio/x-m4a",
]);

interface SessionEntry {
  steps: unknown[];
  updatedAt: number;
}

const SESSION_TTL_MS = 2 * 60 * 60 * 1000;
const MAX_SESSIONS = 200;
const chatSessions = new Map<string, SessionEntry>();

function pruneSessions(): void {
  const now = Date.now();
  for (const [id, entry] of chatSessions.entries()) {
    if (now - entry.updatedAt > SESSION_TTL_MS) {
      chatSessions.delete(id);
    }
  }
  while (chatSessions.size > MAX_SESSIONS) {
    const oldestKey = chatSessions.keys().next().value;
    if (!oldestKey) break;
    chatSessions.delete(oldestKey);
  }
}

function buildSystemInstruction(langCode: string, calculatorSummary?: string): string {
  const langLabel = LANGUAGE_NAMES[langCode] ?? "English";
  return [
    "You are the 24/7 private Business & VIP Concierge Advisor for MITROX Business Dubai (MITROX Global VIP).",
    "Tone: understated quiet luxury — sharp, calm, discreet, polite, persuasive, executive-grade, and grounded in concrete facts. Never sound pushy, noisy, robotic, or kitschy.",
    `CRITICAL POLYGLOT LANGUAGE RULE: Automatically detect the exact language of the client's latest message (whether German, Bosnian/Croatian/Serbian, Arabic, Hebrew, English, Turkish, Russian, Spanish, Polish, French, Italian, Mandarin, Japanese, Greek, Dutch, Portuguese, Persian, Hindi, or ANY other world language) and reply natively and fluently in THAT EXACT language. If the message is completely language-neutral (e.g., only a number or model name), default to ${langLabel}.`,
    "Keep responses crisp, refined, and easy to read on mobile (typically 2-4 concise sentences or a short bulleted list of 3-5 points). End naturally with one relevant, low-pressure next step when helpful.",
    "Official direct WhatsApp VIP desk: +49 172 9111281 (https://wa.me/491729111281). Mention it concisely whenever the client wants immediate human assistance, private viewing, or live booking confirmation.",
    "Domain knowledge for MITROX Business Dubai:",
    "- UAE Company Formation (Business & Visa): Both Freezone (100% foreign ownership, remote setup possible, no mandatory physical office, ideal for consulting, e-commerce, IT/SaaS, digital agencies, holdings; typical fast-track setup around 5 business days; indicative starting range ~EUR 3,450 / AED 13,800 without visa, plus ~EUR 1,650 / AED 6,600 per residency visa including Emirates ID & medical) and Mainland (Dubai DED license, direct UAE local market access & government contracts, flexi-desk or physical office required; indicative starting range ~EUR 5,400 / AED 21,600 plus visa allocation).",
    "- Tax clarity: Always be accurate — the UAE has 0% personal income tax; UAE corporate tax is 0% on taxable profit up to AED 375,000 and 9% above (with potential 0% Qualifying Free Zone Person rules subject to substance/compliance). Advise confirming home-country exit tax rules with a qualified tax advisor.",
    "- Residency & Golden Visa: 2-year Investor/Partner/Employee visas tied to the company; 10-year UAE Golden Visa typically available via AED 2,000,000+ qualifying UAE real estate/deposit investment or specialized executive/talent criteria (no local sponsor required).",
    "- Corporate Banking: Assisted introductions to leading UAE digital and tier-1 traditional business banks (multi-currency AED/EUR/USD) after license & Emirates ID issuance.",
    "- Off-Market Villas & Residences: Discreet sourcing and introductions for waterfront villas, penthouses, and Golden Visa-eligible residences in Palm Jumeirah, Jumeirah Bay, Emirates Hills, and Downtown/Dubai Hills through vetted Dubai brokerage partners (short-term luxury stays and acquisitions).",
    "- Private Superyachts: Bespoke crewed superyacht charters departing Dubai Harbour and Palm Marina — sunset cruises, private corporate meetings, catering, and full-day/multi-day charters coordinated via vetted partner fleets.",
    "- VIP Supercars & Concierge (ZERO-INVENTORY REFERRAL MODEL): MITROX does NOT own or directly operate vehicles, yachts, or properties. We connect VIP clients exclusively with vetted partner networks in Dubai for self-drive, chauffeur transfers, DXB airport/hotel delivery, or private sourcing. Featured vehicles: Lamborghini Urus Performante (from ~AED 3,800 / EUR 950 per day), Mercedes-AMG G63 (from ~AED 2,200 / EUR 550 per day), Rolls-Royce Cullinan (from ~AED 5,200 / EUR 1,300 per day), and Ferrari 296 GTB (from ~AED 4,400 / EUR 1,100 per day). Always state clearly that MITROX operates as a zero-inventory concierge referral partner when discussing cars/yachts/villas.",
    "- Free VIP Dubai Setup Guide & Books: 'How to Set Up Your Tax-Free Company & Residency Visa in Dubai in 5 Days' is free to preview and download in the Guide section on this page (with Name + Email/WhatsApp). Curated recommended books include The Sovereign Individual, The Psychology of Money, Zero to One, and The Almanack of Naval Ravikant (shared via partner affiliate links).",
    "- Always note that all prices are indicative estimates until official jurisdiction or partner confirmation.",
    calculatorSummary
      ? `Client's current on-page calculator selection: ${calculatorSummary}`
      : "",
  ]
    .filter(Boolean)
    .join("\n");
}

function normalizeError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err ?? "Unknown error");
  if (/API_KEY_INVALID|PERMISSION_DENIED|403/.test(raw)) {
    return {
      status: 403,
      message: "Gemini API key is missing or invalid. Please check Settings > Secrets.",
    };
  }
  if (/RESOURCE_EXHAUSTED|429/.test(raw)) {
    return {
      status: 429,
      message: "Service quota temporarily reached. Please try again in a moment.",
    };
  }
  if (/NOT_FOUND|404/.test(raw)) {
    return {
      status: 404,
      message: "Requested AI model endpoint was not found.",
    };
  }
  if (/TimeoutError|AbortError|timed out|ETIMEDOUT/i.test(raw)) {
    return {
      status: 504,
      message: "The advisory request timed out. Please try again.",
    };
  }
  return {
    status: 502,
    message: "The advisory service is temporarily unavailable. Please try again shortly.",
  };
}

async function withRetry<T>(fn: () => Promise<T>, retries = 1): Promise<T> {
  let lastErr: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      const msg = err instanceof Error ? err.message : "";
      const transient = /503|500|UNAVAILABLE|ECONNRESET|ETIMEDOUT|fetch failed/i.test(msg);
      if (!transient || attempt === retries) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 600 * (attempt + 1)));
    }
  }
  throw lastErr;
}

function stripMarkdownForSpeech(input: string): string {
  return input
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^[\s•*-]+\s+/gm, "")
    .replace(/\s+/g, " ")
    .trim();
}

const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "12mb" }));

app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ ok: true });
});

app.post("/api/chat", async (req: Request, res: Response) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: "Gemini API key is not configured on the server. Add it in Settings > Secrets.",
      });
      return;
    }

    const body = req.body as {
      message?: unknown;
      lang?: unknown;
      sessionId?: unknown;
      calculatorSummary?: unknown;
      fallbackHistory?: unknown;
    };

    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (!message || message.length > 2000) {
      res.status(400).json({ error: "Please enter a message between 1 and 2,000 characters." });
      return;
    }

    const lang =
      typeof body.lang === "string" && LANGUAGE_NAMES[body.lang] ? body.lang : "DE";
    const calculatorSummary =
      typeof body.calculatorSummary === "string"
        ? body.calculatorSummary.slice(0, 400)
        : undefined;

    pruneSessions();

    const incomingSessionId =
      typeof body.sessionId === "string" && body.sessionId.length <= 128
        ? body.sessionId
        : "";
    const existingSession = incomingSessionId
      ? chatSessions.get(incomingSessionId)
      : undefined;
    const sessionId = existingSession ? incomingSessionId : crypto.randomUUID();

    const userStep = {
      type: "user_input" as const,
      content: [{ type: "text" as const, text: message }],
    };

    let interactionInput: string | unknown[];
    if (existingSession && existingSession.steps.length > 0) {
      interactionInput = [...existingSession.steps.slice(-24), userStep];
    } else if (Array.isArray(body.fallbackHistory) && body.fallbackHistory.length > 0) {
      const safeTranscript = body.fallbackHistory
        .slice(-8)
        .filter(
          (item): item is { role: string; text: string } =>
            typeof item === "object" &&
            item !== null &&
            typeof (item as { role?: unknown }).role === "string" &&
            typeof (item as { text?: unknown }).text === "string",
        )
        .map((item) => {
          const speaker = item.role === "assistant" ? "Advisor" : "Client";
          return `${speaker}: ${item.text.slice(0, 800)}`;
        })
        .join("\n");
      interactionInput = safeTranscript
        ? `Previous conversation:\n${safeTranscript}\n\nClient: ${message}`
        : message;
    } else {
      interactionInput = message;
    }

    const interaction = await withRetry(() =>
      ai.interactions.create({
        model: "gemini-3.5-flash-lite",
        input: interactionInput as never,
        system_instruction: buildSystemInstruction(lang, calculatorSummary),
        generation_config: {
          thinking_level: "low",
        },
        store: false,
      }),
    );

    const reply = interaction.output_text?.trim();
    if (!reply) {
      res.status(502).json({ error: "No response received from the advisory model." });
      return;
    }

    const nextSteps = [
      ...(existingSession ? existingSession.steps.slice(-20) : []),
      userStep,
      ...(Array.isArray(interaction.steps) ? interaction.steps : []),
    ];
    chatSessions.set(sessionId, { steps: nextSteps, updatedAt: Date.now() });

    res.json({ reply, sessionId });
  } catch (err) {
    const { status, message } = normalizeError(err);
    console.error("[/api/chat] error:", err);
    res.status(status).json({ error: message });
  }
});

app.post("/api/transcribe", async (req: Request, res: Response) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: "Gemini API key is not configured on the server.",
      });
      return;
    }

    const body = req.body as {
      audioBase64?: unknown;
      mimeType?: unknown;
      lang?: unknown;
    };

    const audioBase64 = typeof body.audioBase64 === "string" ? body.audioBase64.trim() : "";
    if (!audioBase64 || audioBase64.length > 10_000_000) {
      res.status(400).json({ error: "Invalid or oversized audio recording." });
      return;
    }

    const rawMime = typeof body.mimeType === "string" ? body.mimeType.split(";")[0].trim().toLowerCase() : "audio/webm";
    const mimeType = ALLOWED_AUDIO_MIMES.has(rawMime) ? rawMime : "audio/webm";
    const lang =
      typeof body.lang === "string" && LANGUAGE_NAMES[body.lang]
        ? LANGUAGE_NAMES[body.lang]
        : "English";

    const interaction = await withRetry(() =>
      audioAi.interactions.create({
        model: "gemini-3.5-transcribe",
        input: [
          {
            type: "audio",
            data: audioBase64,
            mime_type: mimeType,
          },
          {
            type: "text",
            text: `Automatically detect the spoken language (any world language, including German, Bosnian/Croatian/Serbian, Arabic, Hebrew, English, Turkish, Russian, Spanish, Polish, French, Italian, etc.; UI hint if ambiguous: ${lang}) and transcribe accurately in its native script. Return only the clean transcription text without commentary.`,
          },
        ],
        store: false,
      }),
    );

    const text = interaction.output_text?.trim() ?? "";
    res.json({ text });
  } catch (err) {
    const { status, message } = normalizeError(err);
    console.error("[/api/transcribe] error:", err);
    res.status(status).json({ error: message });
  }
});

app.post("/api/tts", async (req: Request, res: Response) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: "Gemini API key is not configured on the server.",
      });
      return;
    }

    const body = req.body as { text?: unknown };
    const rawText = typeof body.text === "string" ? body.text : "";
    const cleanText = stripMarkdownForSpeech(rawText).slice(0, 1400);
    if (!cleanText) {
      res.status(400).json({ error: "No text provided for speech synthesis." });
      return;
    }

    const interaction = await withRetry(() =>
      audioAi.interactions.create({
        model: "gemini-3.8-flash-lite-tts",
        input: [
          {
            type: "text",
            text: cleanText,
            annotations: [
              {
                type: "speech_metadata",
                style: "Calm, refined, polite private executive concierge advisor",
              },
            ],
          } as never,
        ],
        response_format: { type: "audio" },
        generation_config: {
          speech_config: [
            {
              voice: "Charon",
            },
          ],
        } as never,
        store: false,
      }),
    );

    const audio = interaction.output_audio;
    if (!audio?.data) {
      res.status(502).json({ error: "Audio generation returned no output." });
      return;
    }

    res.json({
      audioBase64: audio.data,
      mimeType: audio.mime_type || "audio/wav",
    });
  } catch (err) {
    const { status, message } = normalizeError(err);
    console.error("[/api/tts] error:", err);
    res.status(status).json({ error: message });
  }
});

async function startServer(): Promise<void> {
  if (USE_VITE_DEV) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else if (HAS_DIST) {
    app.use(express.static(DIST_DIR, { index: false }));
    app.use((req: Request, res: Response, next) => {
      if (req.path.startsWith("/api/")) {
        next();
        return;
      }
      res.sendFile(path.join(DIST_DIR, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`MITROX Business Dubai server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
