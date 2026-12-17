import { useCallback, useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  AlertCircle,
  ArrowUp,
  Loader2,
  MessageSquare,
  Mic,
  Square,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { formatMoney } from "../data/catalog";
import { QUIET_LUXURY_COPY } from "../data/quietLuxuryCopy";
import type { CalculatorState, ChatMessage, CostBreakdown, LangCode, Translation } from "../types";

const RTL_SCRIPT_REGEX = /[\u0590-\u05FF\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/;

function isRtlMessage(text: string): boolean {
  return RTL_SCRIPT_REGEX.test(text);
}

interface VipAssistantProps {
  lang: LangCode;
  t: Translation;
  calcState: CalculatorState;
  breakdown: CostBreakdown;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

function renderFormattedText(text: string): ReactNode {
  const lines = text.split("\n");
  return lines.map((line, lineIdx) => {
    const trimmed = line.trim();
    if (!trimmed) return <div key={lineIdx} className="h-2" />;
    const isBullet = /^[-*•]\s+/.test(trimmed);
    const content = isBullet ? trimmed.replace(/^[-*•]\s+/, "") : line;
    const parts = content.split(/(\*\*[^*]+\*\*)/g).map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
        return (
          <strong key={i} className="font-semibold text-[#F5F2EB]">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
    if (isBullet) {
      return (
        <div key={lineIdx} className="flex gap-2 ps-1">
          <span className="text-[#D4AF37]" aria-hidden="true">
            —
          </span>
          <span className="min-w-0 flex-1">{parts}</span>
        </div>
      );
    }
    return <p key={lineIdx}>{parts}</p>;
  });
}

function pickRecorderMimeType(): string {
  if (typeof MediaRecorder === "undefined") return "";
  const candidates = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"];
  for (const mime of candidates) {
    if (MediaRecorder.isTypeSupported(mime)) return mime;
  }
  return "";
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const idx = result.indexOf(",");
      resolve(idx >= 0 ? result.slice(idx + 1) : result);
    };
    reader.onerror = () => reject(new Error("Failed to read audio recording."));
    reader.readAsDataURL(blob);
  });
}

export function VipAssistant({
  lang,
  t,
  calcState,
  breakdown,
  isOpen,
  onOpenChange,
}: VipAssistantProps) {
  const a = t.assistant;
  const qa = QUIET_LUXURY_COPY[lang].assistant;
  const [internalOpen, setInternalOpen] = useState(false);
  const open = isOpen ?? internalOpen;
  const setOpen = onOpenChange ?? setInternalOpen;
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [sessionId, setSessionId] = useState<string>("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  // Read-aloud toggle & active playback state
  const [autoReadAloud, setAutoReadAloud] = useState(false);
  const [audioMsgId, setAudioMsgId] = useState<string | null>(null);
  const [audioLoadingId, setAudioLoadingId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Voice recording state
  const [recording, setRecording] = useState(false);
  const [transcribing, setTranscribing] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);

  const listRef = useRef<HTMLDivElement>(null);

  const stopAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
      audioRef.current = null;
    }
    setAudioMsgId(null);
    setAudioLoadingId(null);
  }, []);

  const stopRecordingTracks = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setRecording(false);
    setRecordSeconds(0);
  }, []);

  useEffect(() => {
    return () => {
      stopAudio();
      stopRecordingTracks();
    };
  }, [stopAudio, stopRecordingTracks]);

  useEffect(() => {
    if (!open) {
      stopAudio();
    }
  }, [open, stopAudio]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, sending, open]);

  const speakMessage = useCallback(
    async (msgId: string, text: string) => {
      if (audioMsgId === msgId || audioLoadingId === msgId) {
        stopAudio();
        return;
      }
      stopAudio();
      setAudioLoadingId(msgId);
      setError("");

      try {
        const res = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text }),
        });
        const data = (await res.json()) as {
          audioBase64?: string;
          mimeType?: string;
          error?: string;
        };
        if (!res.ok || !data.audioBase64) {
          throw new Error(data.error || "Unable to generate speech.");
        }

        const audio = new Audio(
          `data:${data.mimeType || "audio/wav"};base64,${data.audioBase64}`,
        );
        audioRef.current = audio;
        audio.onended = () => {
          setAudioMsgId(null);
          audioRef.current = null;
        };
        audio.onerror = () => {
          setAudioMsgId(null);
          audioRef.current = null;
        };
        setAudioLoadingId(null);
        setAudioMsgId(msgId);
        await audio.play();
      } catch (err) {
        stopAudio();
        setError(err instanceof Error ? err.message : "Audio playback failed.");
      }
    },
    [audioLoadingId, audioMsgId, stopAudio],
  );

  const sendMessage = useCallback(
    async (rawText: string) => {
      const text = rawText.trim();
      if (!text || sending) return;

      setError("");
      setInput("");
      const userMsg: ChatMessage = {
        id: `u-${Date.now()}`,
        role: "user",
        text,
        timestamp: Date.now(),
      };
      const priorMessages = [...messages];
      setMessages((prev) => [...prev, userMsg]);
      setSending(true);

      const calculatorSummary = `${t.calculator.activities[calcState.activity].name}, ${
        t.calculator.zones[calcState.zone].name
      }, ${calcState.visas} visas, express=${calcState.express}, banking=${
        calcState.bankingSupport
      }, estimate ${formatMoney(breakdown.totalEur, "EUR", lang)} / ${formatMoney(
        breakdown.totalAed,
        "AED",
        lang,
      )}`;

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: text,
            lang,
            sessionId: sessionId || undefined,
            calculatorSummary,
            fallbackHistory: priorMessages.slice(-6).map((m) => ({
              role: m.role,
              text: m.text,
            })),
          }),
        });
        const data = (await res.json()) as {
          reply?: string;
          sessionId?: string;
          error?: string;
        };
        if (!res.ok || !data.reply) {
          throw new Error(data.error || "Unable to reach the advisor.");
        }

        if (data.sessionId) setSessionId(data.sessionId);

        const assistantMsg: ChatMessage = {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: data.reply,
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, assistantMsg]);

        if (autoReadAloud) {
          void speakMessage(assistantMsg.id, assistantMsg.text);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Advisor request failed.");
      } finally {
        setSending(false);
      }
    },
    [
      autoReadAloud,
      breakdown.totalAed,
      breakdown.totalEur,
      calcState.activity,
      calcState.bankingSupport,
      calcState.express,
      calcState.visas,
      calcState.zone,
      lang,
      messages,
      sending,
      sessionId,
      speakMessage,
      t.calculator.activities,
      t.calculator.zones,
    ],
  );

  const handleToggleMic = async () => {
    setError("");
    if (recording && recorderRef.current) {
      recorderRef.current.stop();
      return;
    }
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === "undefined"
    ) {
      setError(a.micUnsupported);
      return;
    }

    try {
      stopAudio();
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const mimeType = pickRecorderMimeType();
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);
      recorderRef.current = recorder;
      chunksRef.current = [];

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        const finalMime = recorder.mimeType || mimeType || "audio/webm";
        const blob = new Blob(chunksRef.current, { type: finalMime });
        chunksRef.current = [];
        stopRecordingTracks();

        if (blob.size < 400) return;

        setTranscribing(true);
        try {
          const audioBase64 = await blobToBase64(blob);
          const res = await fetch("/api/transcribe", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ audioBase64, mimeType: finalMime, lang }),
          });
          const data = (await res.json()) as { text?: string; error?: string };
          if (!res.ok) {
            throw new Error(data.error || "Transcription failed.");
          }
          const transcript = data.text?.trim();
          if (transcript) {
            setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
          }
        } catch (err) {
          setError(err instanceof Error ? err.message : "Voice transcription failed.");
        } finally {
          setTranscribing(false);
        }
      };

      recorder.start();
      setRecording(true);
      setRecordSeconds(0);
      timerRef.current = window.setInterval(() => {
        setRecordSeconds((s) => {
          if (s >= 59 && recorderRef.current?.state === "recording") {
            recorderRef.current.stop();
          }
          return s + 1;
        });
      }, 1000);
    } catch {
      stopRecordingTracks();
      setError(a.micDenied);
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const dir = lang === "AR" ? "rtl" : "ltr";

  return (
    <>
      {/* Compact floating launcher (aligned on same bottom-4 row as mobile 4-leaf emblem) */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={a.buttonLabel}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex h-12 max-w-[calc(100vw-88px)] items-center gap-2 border border-[#D4AF37] bg-[#050506]/92 px-3.5 sm:px-4 text-xs font-semibold tracking-[0.08em] sm:tracking-[0.1em] text-[#E6C761] backdrop-blur-md shadow-xl transition-colors duration-150 hover:bg-[#D4AF37] hover:text-[#050506] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C761] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050506] whitespace-nowrap cursor-pointer"
        >
          <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate">{a.buttonLabel}</span>
        </button>
      )}

      {/* Docked VIP Advisor Drawer */}
      {open && (
        <section
          dir={dir}
          role="dialog"
          aria-label={a.title}
          className="fixed bottom-3 right-3 left-3 sm:left-auto sm:bottom-6 sm:right-6 z-50 flex h-[min(78dvh,600px)] sm:w-[400px] max-w-[calc(100vw-24px)] flex-col overflow-hidden border border-[#D4AF37]/45 bg-[#050506] shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-[#09090B] px-4 py-3.5">
            <div className="min-w-0">
              <h2 className="font-serif text-lg sm:text-xl font-semibold leading-tight text-[#F5F2EB] truncate">
                {a.title}
              </h2>
              <p className="text-[11px] text-[#D4AF37]/85 truncate">{qa.subtitle}</p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  const next = !autoReadAloud;
                  setAutoReadAloud(next);
                  if (!next) stopAudio();
                }}
                aria-pressed={autoReadAloud}
                aria-label={autoReadAloud ? a.readAloudOn : a.readAloudOff}
                title={autoReadAloud ? a.readAloudOn : a.readAloudOff}
                className={`inline-flex h-9 items-center justify-center border px-2.5 text-xs font-medium transition-colors cursor-pointer ${
                  autoReadAloud
                    ? "border-[#D4AF37] bg-[#D4AF37]/15 text-[#E6C761]"
                    : "border-white/[0.12] text-[#B9B2A3] hover:border-[#D4AF37]/50 hover:text-[#F5F2EB]"
                }`}
              >
                {autoReadAloud ? (
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={a.closeLabel}
                className="inline-flex h-9 w-9 items-center justify-center border border-white/[0.12] text-[#B9B2A3] transition-colors hover:border-[#D4AF37]/50 hover:text-[#F5F2EB] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={listRef}
            className="luxury-scroll flex-1 overflow-y-auto px-4 py-4 space-y-3.5 text-sm"
          >
            {/* Welcome message */}
            <div className="border border-white/[0.08] bg-[#0B0A0D] p-3.5 text-[13px] sm:text-sm leading-relaxed text-[#E5DFD2]">
              <p>{qa.welcome}</p>
            </div>

            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {a.starters.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="border border-[#D4AF37]/35 bg-[#09090B] px-3 py-2 text-xs text-[#E6C761] text-start transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {messages.map((msg) => {
              const isUser = msg.role === "user";
              const isPlaying = audioMsgId === msg.id;
              const isLoading = audioLoadingId === msg.id;
              const msgRtl = isRtlMessage(msg.text);
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                >
                  <div
                    dir={msgRtl ? "rtl" : "ltr"}
                    className={`max-w-[88%] px-3.5 py-2.5 text-[13px] sm:text-sm leading-relaxed break-words space-y-1 ${
                      msgRtl ? "text-right" : "text-left"
                    } ${
                      isUser
                        ? "border border-[#D4AF37] bg-[#D4AF37] text-[#050506] font-medium"
                        : "border border-white/[0.09] bg-[#0B0A0D] text-[#E5DFD2]"
                    }`}
                  >
                    {isUser ? <p>{msg.text}</p> : renderFormattedText(msg.text)}
                  </div>

                  {!isUser && (
                    <button
                      type="button"
                      onClick={() => void speakMessage(msg.id, msg.text)}
                      className="mt-1 inline-flex items-center gap-1.5 px-1 py-0.5 text-[11px] text-[#938B7C] transition-colors hover:text-[#E6C761] cursor-pointer"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
                          <span>{a.loadingAudio}</span>
                        </>
                      ) : isPlaying ? (
                        <>
                          <Square className="h-3 w-3 fill-current" aria-hidden="true" />
                          <span>{a.stopMessage}</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-3 w-3" aria-hidden="true" />
                          <span>{a.playMessage}</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              );
            })}

            {sending && (
              <div className="inline-flex items-center gap-2 border border-white/[0.08] bg-[#0B0A0D] px-3.5 py-2.5 text-xs text-[#B9B2A3]">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#D4AF37]" aria-hidden="true" />
                <span>{a.thinking}</span>
              </div>
            )}
          </div>

          {/* Inline recording / transcribing / error feedback */}
          {(recording || transcribing || error) && (
            <div className="border-t border-white/[0.06] bg-[#09090B] px-4 py-2 text-xs">
              {recording && (
                <p className="flex items-center justify-between text-[#E6C761]">
                  <span>{a.recording}</span>
                  <span className="font-mono tabular-nums">
                    0:{String(recordSeconds).padStart(2, "0")}
                  </span>
                </p>
              )}
              {transcribing && !recording && (
                <p className="flex items-center gap-2 text-[#B9B2A3]">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#D4AF37]" aria-hidden="true" />
                  <span>{a.transcribing}</span>
                </p>
              )}
              {error && !recording && !transcribing && (
                <p role="alert" className="flex items-start gap-2 text-[#F2B8B5]">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 break-words">{error}</span>
                </p>
              )}
            </div>
          )}

          {/* Input composer */}
          <form
            onSubmit={handleFormSubmit}
            className="flex items-center gap-2 border-t border-white/[0.08] bg-[#09090B] p-3"
          >
            <button
              type="button"
              onClick={() => void handleToggleMic()}
              disabled={transcribing || sending}
              aria-label={recording ? a.micStop : a.micStart}
              aria-pressed={recording}
              className={`inline-flex h-10 w-10 shrink-0 items-center justify-center border transition-colors cursor-pointer disabled:opacity-40 ${
                recording
                  ? "border-[#D4AF37] bg-[#D4AF37] text-[#050506]"
                  : "border-white/[0.14] bg-[#050506] text-[#B9B2A3] hover:border-[#D4AF37] hover:text-[#E6C761]"
              }`}
            >
              {recording ? (
                <Square className="h-4 w-4 fill-current" aria-hidden="true" />
              ) : (
                <Mic className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <input
              type="text"
              dir="auto"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={qa.placeholder}
              disabled={sending}
              className="h-10 min-w-0 flex-1 border border-white/[0.14] bg-[#050506] px-3 text-sm text-[#F5F2EB] placeholder:text-[#736C60] focus:border-[#D4AF37] focus:outline-none disabled:opacity-60"
            />

            <button
              type="submit"
              disabled={!input.trim() || sending || transcribing}
              aria-label={a.sendLabel}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#D4AF37] bg-[#D4AF37] text-[#050506] transition-colors hover:bg-[#E6C761] disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
