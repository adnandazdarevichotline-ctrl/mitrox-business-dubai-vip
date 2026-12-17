import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Download,
  Lock,
  X,
} from "lucide-react";
import { ASSETS, BOOKS, downloadGuideDocument, isValidEmailOrPhone } from "../data/catalog";
import type { BookItem, LangCode, Translation } from "../types";
import { ResilientImage } from "./ResilientImage";

interface GuideAndBooksProps {
  lang: LangCode;
  t: Translation;
}

interface StoredLead {
  name: string;
  contact: string;
  unlockedAt: string;
}

const STORAGE_KEY = "mitrox_guide_lead_v1";

const COVER_STYLES: Record<BookItem["coverTone"], string> = {
  obsidian: "from-[#17161B] via-[#0E0D11] to-[#08080A]",
  charcoal: "from-[#1E1E22] via-[#131317] to-[#0B0B0D]",
  espresso: "from-[#211A14] via-[#14100C] to-[#0A0908]",
  bronze: "from-[#231E15] via-[#15120D] to-[#0B0A08]",
};

export function GuideAndBooks({ lang, t }: GuideAndBooksProps) {
  const g = t.guide;
  const [lead, setLead] = useState<StoredLead | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as StoredLead) : null;
    } catch {
      return null;
    }
  });

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [error, setError] = useState("");
  const [readerOpen, setReaderOpen] = useState(false);
  const [readerMode, setReaderMode] = useState<"preview" | "full">("preview");
  const formInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!readerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setReaderOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [readerOpen]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanContact = contact.trim();

    if (cleanName.length < 2) {
      setError(g.errorName);
      return;
    }
    if (!isValidEmailOrPhone(cleanContact)) {
      setError(g.errorContact);
      return;
    }

    setError("");
    const record: StoredLead = {
      name: cleanName,
      contact: cleanContact,
      unlockedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota errors
    }
    setLead(record);
    setReaderMode("full");
    setReaderOpen(true);
  };

  const openPreview = () => {
    setReaderMode(lead ? "full" : "preview");
    setReaderOpen(true);
  };

  const handleDownload = () => {
    downloadGuideDocument(t, lang, lead?.name ?? "");
  };

  return (
    <section
      id="guide"
      className="w-full border-t border-[#D4AF37]/20 bg-[#050506] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:pl-24 lg:pr-8 xl:px-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs sm:text-sm font-medium text-[#D4AF37]">{g.kicker}</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.15] text-[#F5F2EB] text-balance">
            {g.title}
          </h2>
        </div>

        {/* Featured Guide Split */}
        <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: Bespoke luxury book visual */}
          <div className="lg:col-span-5 min-w-0 flex flex-col gap-4">
            <div className="relative flex-1 overflow-hidden border border-[#D4AF37]/35 bg-[#050506] p-2 aspect-[3/4] lg:aspect-auto lg:min-h-[520px]">
              <div className="relative h-full w-full overflow-hidden">
                <ResilientImage
                  src={ASSETS.vipGuide}
                  alt={g.coverAlt}
                  fallbackLabel="MITROX 5-Day Dubai Guide"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050506]/95 via-[#050506]/55 to-transparent p-6 sm:p-8">
                  <p className="font-mono text-xs text-[#D4AF37]">MITROX · 2026</p>
                  <p className="mt-1 font-serif text-xl sm:text-2xl font-medium leading-snug text-[#F5F2EB]">
                    {g.guideTitle}
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={openPreview}
              className="inline-flex h-11 w-full items-center justify-center gap-2 border border-[#D4AF37]/50 bg-[#050506] px-5 text-xs sm:text-sm font-medium tracking-wide text-[#E6C761] transition-colors duration-150 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 cursor-pointer"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              {lead ? g.readFullCta : g.previewCta}
            </button>
          </div>

          {/* Right: Overview + Instant Lead Capture Form */}
          <div className="lg:col-span-7 min-w-0 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold leading-snug text-[#F5F2EB] text-balance">
                  {g.guideTitle}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#B9B2A3]">
                  {g.guideSubtitle}
                </p>
              </div>

              <ol className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {g.chapters.map((chapter) => (
                  <li
                    key={chapter.day}
                    className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5 py-3.5"
                  >
                    <span className="font-mono text-xs font-medium text-[#D4AF37] w-20 shrink-0 tabular-nums">
                      {chapter.day}
                    </span>
                    <span className="text-sm sm:text-[15px] font-medium text-[#ECE7DC]">
                      {chapter.title}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Lead capture card */}
            <div className="border border-[#D4AF37]/35 bg-[#050506] p-5 sm:p-7">
              {lead ? (
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 text-[#D4AF37] shrink-0"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <h4 className="font-serif text-2xl font-semibold text-[#F5F2EB]">
                        {g.unlockedTitle}
                      </h4>
                      <p className="text-sm text-[#B9B2A3]">{g.unlockedBody}</p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setReaderMode("full");
                        setReaderOpen(true);
                      }}
                      className="inline-flex min-h-[44px] flex-1 max-w-full items-center justify-center gap-2 rounded-sm bg-[#D4AF37] px-4 py-2 text-sm font-semibold text-[#08080A] text-center transition-colors hover:bg-[#E6C761] cursor-pointer sm:whitespace-nowrap"
                    >
                      <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {g.readFullCta}
                    </button>
                    <button
                      type="button"
                      onClick={handleDownload}
                      className="inline-flex min-h-[44px] flex-1 max-w-full items-center justify-center gap-2 rounded-sm border border-[#D4AF37]/45 px-4 py-2 text-sm font-medium text-[#E6C761] text-center transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 cursor-pointer sm:whitespace-nowrap"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      {g.downloadCta}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <h4 className="font-serif text-2xl font-semibold text-[#F5F2EB]">
                    {g.formTitle}
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1.5">
                      <label htmlFor="guide-name" className="block text-xs font-medium text-[#B9B2A3]">
                        {g.nameLabel}
                      </label>
                      <input
                        ref={formInputRef}
                        id="guide-name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (error) setError("");
                        }}
                        placeholder={g.namePlaceholder}
                        className="h-11 w-full rounded-sm border border-white/[0.12] bg-[#0A090C] px-3.5 text-sm text-[#F5F2EB] placeholder:text-[#736C60] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="guide-contact"
                        className="block text-xs font-medium text-[#B9B2A3]"
                      >
                        {g.contactLabel}
                      </label>
                      <input
                        id="guide-contact"
                        type="text"
                        autoComplete="email"
                        value={contact}
                        onChange={(e) => {
                          setContact(e.target.value);
                          if (error) setError("");
                        }}
                        placeholder={g.contactPlaceholder}
                        className="h-11 w-full rounded-sm border border-white/[0.12] bg-[#0A090C] px-3.5 text-sm text-[#F5F2EB] placeholder:text-[#736C60] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="flex items-center gap-2 text-xs text-[#F2B8B5]"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{error}</span>
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] max-w-full items-center justify-center gap-2 rounded-sm bg-[#D4AF37] px-5 py-2 text-sm font-semibold text-[#08080A] text-center transition-colors duration-150 hover:bg-[#E6C761] cursor-pointer sm:whitespace-nowrap"
                    >
                      <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {g.submitCta}
                    </button>
                    <p className="text-[11px] sm:text-xs text-[#938B7C] leading-snug">
                      {g.consentNote}
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Curated Recommended Business & Wealth Books */}
        <div className="mt-20 border-t border-white/[0.08] pt-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-medium text-[#D4AF37]">{g.booksKicker}</p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5F2EB]">
                {g.booksTitle}
              </h3>
            </div>
            <p className="text-xs text-[#938B7C] max-w-md">{g.booksDisclosure}</p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BOOKS.map((book) => {
              const takeaway = g.bookTakeaways[book.id];
              return (
                <article
                  key={book.id}
                  className="group flex flex-col justify-between rounded-sm border border-white/[0.08] bg-[#121115] p-4 transition-colors duration-150 hover:border-[#D4AF37]/40"
                >
                  <div>
                    {/* Tailored typographic hardcover book jacket */}
                    <div
                      className={`relative flex aspect-[3/4] flex-col justify-between rounded-[2px] bg-gradient-to-br ${COVER_STYLES[book.coverTone]} border border-[#D4AF37]/25 p-5 shadow-inner`}
                    >
                      <div className="pointer-events-none absolute inset-2.5 border border-[#D4AF37]/18" />
                      <div className="relative flex items-center justify-between text-[11px] font-mono text-[#D4AF37]/85">
                        <span>{book.spineLabel}</span>
                        <span>{book.year}</span>
                      </div>
                      <div className="relative space-y-2.5 py-2">
                        <div className="h-px w-8 bg-[#D4AF37]/65" />
                        <h4 className="font-serif text-xl sm:text-[22px] font-semibold leading-tight text-[#F5F2EB]">
                          {book.title}
                        </h4>
                        <p className="text-xs text-[#B9B2A3]">{book.author}</p>
                      </div>
                      <div className="relative text-[11px] text-[#938B7C] truncate">
                        {takeaway?.focus}
                      </div>
                    </div>

                    <p className="mt-4 text-xs sm:text-[13px] leading-relaxed text-[#B9B2A3]">
                      {takeaway?.note}
                    </p>
                  </div>

                  <a
                    href={book.affiliateUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="mt-5 inline-flex h-10 w-full items-center justify-between rounded-sm border border-white/[0.1] px-3.5 text-xs sm:text-sm font-medium text-[#E6C761] transition-colors duration-150 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10"
                  >
                    <span>{g.bookCta}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Guide Preview / Full Reader Modal */}
      {readerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setReaderOpen(false);
          }}
        >
          <div className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-x-hidden rounded-sm border border-[#D4AF37]/35 bg-[#0F0E12] shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-5 py-4 sm:px-7 sm:py-5">
              <div className="space-y-1 min-w-0">
                <p className="font-mono text-xs text-[#D4AF37]">MITROX · 2026</p>
                <h3
                  id="guide-modal-title"
                  className="font-serif text-xl sm:text-2xl font-semibold leading-snug text-[#F5F2EB]"
                >
                  {g.guideTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setReaderOpen(false)}
                aria-label={g.close}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-white/[0.1] text-[#B9B2A3] hover:border-[#D4AF37]/50 hover:text-[#F5F2EB] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="luxury-scroll flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6 space-y-6">
              {g.chapters.map((chapter, index) => {
                const locked = readerMode === "preview" && index >= 2;
                return (
                  <div
                    key={chapter.day}
                    className={`border-b border-white/[0.08] pb-5 last:border-b-0 ${
                      locked ? "opacity-55" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[#D4AF37]">{chapter.day}</span>
                      {locked && <Lock className="h-3.5 w-3.5 text-[#938B7C]" aria-hidden="true" />}
                    </div>
                    <h4 className="mt-1 font-serif text-xl font-semibold text-[#F5F2EB]">
                      {chapter.title}
                    </h4>
                    {!locked && (
                      <>
                        <p className="mt-2 text-sm leading-relaxed text-[#C8C1B3]">
                          {chapter.summary}
                        </p>
                        <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-[#B9B2A3]">
                          {chapter.checklist.map((item) => (
                            <li key={item}>— {item}</li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                );
              })}

              {readerMode === "preview" && (
                <div className="rounded-sm border border-[#D4AF37]/30 bg-[#151318] p-4 sm:p-5 space-y-3">
                  <p className="text-sm text-[#E5DFD2]">{g.previewNotice}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setReaderOpen(false);
                      setTimeout(() => {
                        formInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
                        formInputRef.current?.focus();
                      }, 120);
                    }}
                    className="inline-flex h-10 items-center justify-center rounded-sm bg-[#D4AF37] px-5 text-sm font-semibold text-[#08080A] hover:bg-[#E6C761] cursor-pointer"
                  >
                    {g.previewUnlockCta}
                  </button>
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-white/[0.08] px-5 py-4 sm:px-7">
              {readerMode === "full" && (
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-sm bg-[#D4AF37] px-5 text-sm font-semibold text-[#08080A] hover:bg-[#E6C761] cursor-pointer"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {g.downloadCta}
                </button>
              )}
              <button
                type="button"
                onClick={() => setReaderOpen(false)}
                className="inline-flex h-10 items-center justify-center rounded-sm border border-white/[0.12] px-4 text-sm font-medium text-[#E5DFD2] hover:border-[#D4AF37]/50 cursor-pointer"
              >
                {g.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
