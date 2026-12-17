import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { AlertCircle, Check, CheckCircle2, Copy, MessageCircle, X } from "lucide-react";
import {
  WHATSAPP_DISPLAY,
  formatMoney,
  generateReferenceId,
  isValidEmailOrPhone,
} from "../data/catalog";
import { QUIET_LUXURY_COPY } from "../data/quietLuxuryCopy";
import type { CalculatorState, CostBreakdown, LangCode, Translation, Vehicle } from "../types";

export type InquiryMode = "consultation" | "vehicle" | "villa" | "yacht" | null;

interface InquiryModalProps {
  mode: InquiryMode;
  vehicle: Vehicle | null;
  lang: LangCode;
  t: Translation;
  calcState: CalculatorState;
  breakdown: CostBreakdown;
  onClose: () => void;
  onOpenWhatsapp: () => void;
}

const INQUIRY_STORAGE_KEY = "mitrox_inquiries_v1";

export function InquiryModal({
  mode,
  vehicle,
  lang,
  t,
  calcState,
  breakdown,
  onClose,
  onOpenWhatsapp,
}: InquiryModalProps) {
  const m = t.modals;
  const c = t.calculator;
  const q = QUIET_LUXURY_COPY[lang].modalExtra;

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [dates, setDates] = useState("");
  const [service, setService] = useState<"selfDrive" | "chauffeur" | "longTerm" | "sourcing">(
    "selfDrive",
  );
  const [delivery, setDelivery] = useState<"dxb" | "hotel" | "downtown" | "palm">("dxb");
  const [villaPurposeIdx, setVillaPurposeIdx] = useState<0 | 1 | 2>(0);
  const [yachtDurationIdx, setYachtDurationIdx] = useState<0 | 1 | 2>(0);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [referenceId, setReferenceId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!mode) return;
    setError("");
    setReferenceId(null);
    setCopied(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [mode, vehicle?.id, onClose]);

  if (!mode) return null;

  const isVehicle = mode === "vehicle" && vehicle !== null;
  const isVilla = mode === "villa";
  const isYacht = mode === "yacht";
  const isConciergePartner = isVehicle || isVilla || isYacht;

  const modalTitle = isVehicle
    ? m.carTitle
    : isVilla
      ? q.villaTitle
      : isYacht
        ? q.yachtTitle
        : m.consultTitle;

  const modalSubtitle = isVehicle
    ? m.carSubtitle
    : isVilla
      ? q.villaSubtitle
      : isYacht
        ? q.yachtSubtitle
        : m.consultSubtitle;

  const submitLabel = isVehicle
    ? m.submitCar
    : isVilla
      ? q.submitEstate
      : isYacht
        ? q.submitYacht
        : m.submitConsult;

  const buildBriefText = (ref: string) => {
    const lines = [
      `MITROX Business Dubai — ${ref}`,
      `Name: ${name.trim()}`,
      `Contact: ${contact.trim()}`,
    ];
    if (isVehicle && vehicle) {
      lines.push(
        `Vehicle: ${vehicle.name}`,
        `Service: ${m.services[service]}`,
        `Delivery: ${m.deliveries[delivery]}`,
        `Dates: ${dates.trim() || "Flexible"}`,
      );
    } else if (isVilla) {
      lines.push(
        `Service: ${q.villaSummaryTitle}`,
        `Type: ${q.villaPurposes[villaPurposeIdx]}`,
        `Timeline: ${dates.trim() || "Flexible"}`,
      );
    } else if (isYacht) {
      lines.push(
        `Service: ${q.yachtSummaryTitle}`,
        `Duration: ${q.yachtDurations[yachtDurationIdx]}`,
        `Dates: ${dates.trim() || "Flexible"}`,
      );
    } else {
      lines.push(
        `Activity: ${c.activities[calcState.activity].name}`,
        `Zone: ${c.zones[calcState.zone].name}`,
        `Visas: ${calcState.visas}`,
        `Estimate: ${formatMoney(breakdown.totalEur, "EUR", lang)} / ${formatMoney(
          breakdown.totalAed,
          "AED",
          lang,
        )}`,
      );
      if (calcState.express) lines.push(`Add-on: ${c.expressLabel}`);
      if (calcState.bankingSupport) lines.push(`Add-on: ${c.bankingLabel}`);
    }
    if (notes.trim()) lines.push(`Notes: ${notes.trim()}`);
    return lines.join("\n");
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (name.trim().length < 2) {
      setError(m.errorName);
      return;
    }
    if (!isValidEmailOrPhone(contact)) {
      setError(m.errorContact);
      return;
    }
    setError("");
    const ref = generateReferenceId(isConciergePartner ? "VIP" : "MTX");
    try {
      const existing = JSON.parse(localStorage.getItem(INQUIRY_STORAGE_KEY) || "[]") as unknown[];
      existing.unshift({
        ref,
        type: mode,
        summary: buildBriefText(ref),
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem(INQUIRY_STORAGE_KEY, JSON.stringify(existing.slice(0, 20)));
    } catch {
      // Ignore storage errors
    }
    setReferenceId(ref);
  };

  const handleCopy = async () => {
    if (!referenceId) return;
    try {
      await navigator.clipboard.writeText(buildBriefText(referenceId));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted iframes
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="luxury-scroll max-h-[90vh] w-full max-w-lg overflow-y-auto overflow-x-hidden border border-[#D4AF37]/40 bg-[#09090B] shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-5 py-4 sm:px-6 sm:py-5">
          <div className="space-y-1 min-w-0">
            <h3
              id="inquiry-modal-title"
              className="font-serif text-2xl font-semibold text-[#F5F2EB]"
            >
              {modalTitle}
            </h3>
            <p className="text-xs sm:text-sm text-[#B9B2A3]">{modalSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.guide.close}
            className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/[0.14] text-[#B9B2A3] hover:border-[#D4AF37] hover:text-[#F5F2EB] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          {referenceId ? (
            <div className="space-y-5 py-2">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-6 w-6 text-[#D4AF37] shrink-0"
                  aria-hidden="true"
                />
                <div className="space-y-1.5">
                  <h4 className="font-serif text-2xl font-semibold text-[#F5F2EB]">
                    {m.successTitle}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#C8C1B3]">
                    {isConciergePartner ? m.successBodyCar : m.successBodyConsult}
                  </p>
                </div>
              </div>

              <div className="border border-[#D4AF37]/30 bg-[#050506] p-4 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#938B7C]">{m.referenceLabel}</span>
                  <span className="font-mono font-semibold text-[#E6C761]">{referenceId}</span>
                </div>
                <pre className="whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-[#D8D1C4] pt-2 border-t border-white/[0.08]">
                  {buildBriefText(referenceId)}
                </pre>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={onOpenWhatsapp}
                  className="flex h-11 w-full items-center justify-center gap-2 border border-[#D4AF37] bg-[#D4AF37] px-4 text-xs sm:text-sm font-semibold tracking-wide text-[#050506] transition-colors hover:bg-[#E6C761] cursor-pointer"
                >
                  <span>{q.sendWhatsapp}</span>
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 border border-[#D4AF37]/45 px-4 text-sm font-medium text-[#E6C761] hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        {m.copied}
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        {m.copyBrief}
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex h-11 flex-1 items-center justify-center border border-white/[0.14] px-4 text-sm font-medium text-[#E5DFD2] hover:border-[#D4AF37]/50 cursor-pointer"
                  >
                    {m.done}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Context summary */}
              <div className="border border-[#D4AF37]/30 bg-[#050506] p-4 space-y-1 text-xs sm:text-sm">
                <p className="text-[11px] font-medium text-[#D4AF37]">{m.summaryHeading}</p>
                {isVehicle && vehicle ? (
                  <>
                    <p className="font-serif text-lg font-semibold text-[#F5F2EB]">{vehicle.name}</p>
                    <p className="font-mono text-xs text-[#C8C1B3] tabular-nums">
                      {t.cars.fromLabel} {formatMoney(vehicle.dailyAed, "AED", lang)} ·{" "}
                      {formatMoney(vehicle.dailyEur, "EUR", lang)} / {t.cars.perDay}
                    </p>
                  </>
                ) : isVilla ? (
                  <>
                    <p className="font-serif text-lg font-semibold text-[#F5F2EB]">
                      {q.villaSummaryTitle}
                    </p>
                    <p className="text-xs text-[#C8C1B3]">{q.villaSummaryMeta}</p>
                  </>
                ) : isYacht ? (
                  <>
                    <p className="font-serif text-lg font-semibold text-[#F5F2EB]">
                      {q.yachtSummaryTitle}
                    </p>
                    <p className="text-xs text-[#C8C1B3]">{q.yachtSummaryMeta}</p>
                  </>
                ) : (
                  <>
                    <p className="text-[#F5F2EB] font-medium">
                      {c.activities[calcState.activity].name} · {c.zones[calcState.zone].name} ·{" "}
                      {calcState.visas} {c.visaUnit}
                    </p>
                    <p className="font-mono text-xs text-[#E6C761] tabular-nums">
                      {formatMoney(breakdown.totalEur, "EUR", lang)} ·{" "}
                      {formatMoney(breakdown.totalAed, "AED", lang)}
                    </p>
                  </>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1.5">
                  <label htmlFor="inq-name" className="block text-xs font-medium text-[#B9B2A3]">
                    {m.nameLabel}
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder={m.namePlaceholder}
                    className="h-11 w-full border border-white/[0.14] bg-[#050506] px-3.5 text-sm text-[#F5F2EB] placeholder:text-[#736C60] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="inq-contact" className="block text-xs font-medium text-[#B9B2A3]">
                    {m.contactLabel}
                  </label>
                  <input
                    id="inq-contact"
                    type="text"
                    value={contact}
                    onChange={(e) => {
                      setContact(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder={m.contactPlaceholder}
                    className="h-11 w-full border border-white/[0.14] bg-[#050506] px-3.5 text-sm text-[#F5F2EB] placeholder:text-[#736C60] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
              </div>

              {isConciergePartner && (
                <div className="space-y-1.5">
                  <label htmlFor="inq-dates" className="block text-xs font-medium text-[#B9B2A3]">
                    {m.datesLabel}
                  </label>
                  <input
                    id="inq-dates"
                    type="text"
                    value={dates}
                    onChange={(e) => setDates(e.target.value)}
                    placeholder={m.datesPlaceholder}
                    className="h-11 w-full border border-white/[0.14] bg-[#050506] px-3.5 text-sm text-[#F5F2EB] placeholder:text-[#736C60] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
              )}

              {isVilla && (
                <div className="space-y-1.5">
                  <label htmlFor="inq-villa-purpose" className="block text-xs font-medium text-[#B9B2A3]">
                    {q.villaPurposeLabel}
                  </label>
                  <select
                    id="inq-villa-purpose"
                    value={villaPurposeIdx}
                    onChange={(e) => setVillaPurposeIdx(Number(e.target.value) as 0 | 1 | 2)}
                    className="h-11 w-full border border-white/[0.14] bg-[#050506] px-3 text-sm text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
                  >
                    {q.villaPurposes.map((label, idx) => (
                      <option key={label} value={idx}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {isYacht && (
                <div className="space-y-1.5">
                  <label htmlFor="inq-yacht-dur" className="block text-xs font-medium text-[#B9B2A3]">
                    {q.yachtDurationLabel}
                  </label>
                  <select
                    id="inq-yacht-dur"
                    value={yachtDurationIdx}
                    onChange={(e) => setYachtDurationIdx(Number(e.target.value) as 0 | 1 | 2)}
                    className="h-11 w-full border border-white/[0.14] bg-[#050506] px-3 text-sm text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
                  >
                    {q.yachtDurations.map((label, idx) => (
                      <option key={label} value={idx}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {isVehicle && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="inq-service"
                      className="block text-xs font-medium text-[#B9B2A3]"
                    >
                      {m.serviceLabel}
                    </label>
                    <select
                      id="inq-service"
                      value={service}
                      onChange={(e) =>
                        setService(
                          e.target.value as "selfDrive" | "chauffeur" | "longTerm" | "sourcing",
                        )
                      }
                      className="h-11 w-full border border-white/[0.14] bg-[#050506] px-3 text-sm text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
                    >
                      <option value="selfDrive">{m.services.selfDrive}</option>
                      <option value="chauffeur">{m.services.chauffeur}</option>
                      <option value="longTerm">{m.services.longTerm}</option>
                      <option value="sourcing">{m.services.sourcing}</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="inq-delivery"
                      className="block text-xs font-medium text-[#B9B2A3]"
                    >
                      {m.deliveryLabel}
                    </label>
                    <select
                      id="inq-delivery"
                      value={delivery}
                      onChange={(e) =>
                        setDelivery(e.target.value as "dxb" | "hotel" | "downtown" | "palm")
                      }
                      className="h-11 w-full border border-white/[0.14] bg-[#050506] px-3 text-sm text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
                    >
                      <option value="dxb">{m.deliveries.dxb}</option>
                      <option value="hotel">{m.deliveries.hotel}</option>
                      <option value="downtown">{m.deliveries.downtown}</option>
                      <option value="palm">{m.deliveries.palm}</option>
                    </select>
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label htmlFor="inq-notes" className="block text-xs font-medium text-[#B9B2A3]">
                  {m.notesLabel}
                </label>
                <textarea
                  id="inq-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={m.notesPlaceholder}
                  className="w-full border border-white/[0.14] bg-[#050506] px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#736C60] focus:border-[#D4AF37] focus:outline-none resize-none"
                />
              </div>

              {error && (
                <p role="alert" className="flex items-center gap-2 text-xs text-[#F2B8B5]">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </p>
              )}

              <button
                type="submit"
                className="flex h-12 w-full items-center justify-center border border-[#D4AF37] bg-[#D4AF37] px-5 text-xs sm:text-sm font-semibold tracking-wide text-[#050506] transition-colors duration-150 hover:bg-[#E6C761] cursor-pointer"
              >
                {submitLabel}
              </button>

              <p className="text-[11px] leading-relaxed text-[#938B7C] text-center">
                {isConciergePartner ? q.referralNote : `${q.directWhatsappLabel}: `}{" "}
                <button
                  type="button"
                  onClick={onOpenWhatsapp}
                  className="font-mono text-[#D4AF37] hover:underline cursor-pointer"
                >
                  WhatsApp <span dir="ltr">{WHATSAPP_DISPLAY}</span>
                </button>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
