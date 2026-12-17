import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, MessageCircle } from "lucide-react";
import { ACTIVITY_ORDER, formatMoney } from "../data/catalog";
import { QUIET_LUXURY_COPY } from "../data/quietLuxuryCopy";
import type { CalculatorState, CostBreakdown, LangCode, Translation } from "../types";

interface CostCalculatorProps {
  lang: LangCode;
  t: Translation;
  state: CalculatorState;
  breakdown: CostBreakdown;
  onChange: (next: CalculatorState) => void;
  onRequestConsultation: () => void;
  onOpenWhatsapp: () => void;
}

const VISA_QUICK_OPTIONS = [0, 1, 2, 3, 4, 5, 6];

export function CostCalculator({
  lang,
  t,
  state,
  breakdown,
  onChange,
  onRequestConsultation,
  onOpenWhatsapp,
}: CostCalculatorProps) {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const c = t.calculator;
  const whatsappLabel = QUIET_LUXURY_COPY[lang].calculatorWhatsapp;

  const update = (patch: Partial<CalculatorState>) => {
    onChange({ ...state, ...patch });
  };

  return (
    <section
      id="calculator"
      className="w-full border-t border-[#D4AF37]/20 bg-[#09090B] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:pl-24 lg:pr-8 xl:px-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs sm:text-sm font-medium text-[#D4AF37]">{c.kicker}</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.15] text-[#F5F2EB] text-balance">
            {c.title}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#B9B2A3]">{c.subtitle}</p>
        </div>

        <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: 3-step interactive selector */}
          <div className="lg:col-span-7 min-w-0 border border-[#D4AF37]/25 bg-[#050506] p-5 sm:p-8">
            {/* Step tabs */}
            <div
              role="tablist"
              aria-label="Calculator steps"
              className="grid grid-cols-3 gap-1.5 sm:gap-2 rounded-sm bg-[#0A090C] p-1 border border-white/[0.06]"
            >
              {c.steps.map((label, index) => {
                const active = step === index;
                const completed = index < step;
                return (
                  <button
                    key={label}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setStep(index as 0 | 1 | 2)}
                    className={`min-h-[42px] min-w-0 rounded-sm px-2 sm:px-3 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer truncate ${
                      active
                        ? "bg-[#D4AF37] text-[#08080A] font-semibold"
                        : completed
                          ? "text-[#E6C761] hover:bg-white/[0.04]"
                          : "text-[#B9B2A3] hover:text-[#F5F2EB] hover:bg-white/[0.03]"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Step 1: Business Activity */}
            {step === 0 && (
              <div className="mt-7 space-y-5">
                <div className="space-y-1">
                  <h3 className="font-serif text-2xl font-semibold text-[#F5F2EB]">{c.step1Title}</h3>
                  <p className="text-sm text-[#938B7C]">{c.step1Hint}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ACTIVITY_ORDER.map((id) => {
                    const item = c.activities[id];
                    const selected = state.activity === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => update({ activity: id })}
                        aria-pressed={selected}
                        className={`flex flex-col items-start justify-between gap-2 rounded-sm border p-4 text-start transition-colors duration-150 cursor-pointer min-h-[88px] ${
                          selected
                            ? "border-[#D4AF37] bg-[#D4AF37]/10"
                            : "border-white/[0.08] bg-[#0D0C0F] hover:border-[#D4AF37]/40"
                        }`}
                      >
                        <div className="flex w-full items-start justify-between gap-2">
                          <span className="text-sm sm:text-[15px] font-semibold text-[#F5F2EB]">
                            {item.name}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border ${
                              selected
                                ? "border-[#D4AF37] bg-[#D4AF37] text-[#08080A]"
                                : "border-white/20"
                            }`}
                          >
                            {selected && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                          </span>
                        </div>
                        <span className="text-xs leading-relaxed text-[#938B7C]">{item.note}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 2: Zone Type */}
            {step === 1 && (
              <div className="mt-7 space-y-5">
                <div className="space-y-1">
                  <h3 className="font-serif text-2xl font-semibold text-[#F5F2EB]">{c.step2Title}</h3>
                  <p className="text-sm text-[#938B7C]">{c.step2Hint}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(["freezone", "mainland"] as const).map((zoneKey) => {
                    const zone = c.zones[zoneKey];
                    const selected = state.zone === zoneKey;
                    return (
                      <button
                        key={zoneKey}
                        type="button"
                        onClick={() => update({ zone: zoneKey })}
                        aria-pressed={selected}
                        className={`flex flex-col items-start gap-4 rounded-sm border p-5 text-start transition-colors duration-150 cursor-pointer ${
                          selected
                            ? "border-[#D4AF37] bg-[#D4AF37]/10"
                            : "border-white/[0.08] bg-[#0D0C0F] hover:border-[#D4AF37]/40"
                        }`}
                      >
                        <div className="flex w-full items-start justify-between gap-3">
                          <div className="space-y-1">
                            <div className="font-serif text-xl font-semibold text-[#F5F2EB]">
                              {zone.name}
                            </div>
                            <p className="text-xs leading-relaxed text-[#D4AF37]">{zone.tagline}</p>
                          </div>
                          <span
                            aria-hidden="true"
                            className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border ${
                              selected
                                ? "border-[#D4AF37] bg-[#D4AF37] text-[#08080A]"
                                : "border-white/20"
                            }`}
                          >
                            {selected && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                          </span>
                        </div>

                        <ul className="w-full space-y-2.5 border-t border-white/[0.07] pt-3.5 text-xs sm:text-[13px] text-[#C8C1B3]">
                          {zone.points.map((point) => (
                            <li key={point} className="leading-snug">
                              — {point}
                            </li>
                          ))}
                        </ul>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 3: Number of Visas & Add-ons */}
            {step === 2 && (
              <div className="mt-7 space-y-7">
                <div className="space-y-1">
                  <h3 className="font-serif text-2xl font-semibold text-[#F5F2EB]">{c.step3Title}</h3>
                  <p className="text-sm text-[#938B7C]">{c.step3Hint}</p>
                </div>

                <div className="space-y-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 sm:gap-4">
                    <label htmlFor="visa-range" className="text-sm font-medium text-[#B9B2A3]">
                      {c.visaLabel}
                    </label>
                    <span className="font-mono text-2xl sm:text-3xl font-medium tabular-nums text-[#E6C761]">
                      {state.visas === 0 ? "0" : state.visas}
                      <span className="ms-2 font-sans text-xs font-normal text-[#938B7C]">
                        {state.visas === 0 ? c.visaZero : c.visaUnit}
                      </span>
                    </span>
                  </div>

                  <input
                    id="visa-range"
                    type="range"
                    min={0}
                    max={10}
                    step={1}
                    value={state.visas}
                    onChange={(e) => update({ visas: Number(e.target.value) })}
                    className="gold-slider"
                  />

                  <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
                    {VISA_QUICK_OPTIONS.map((count) => {
                      const active = count === 6 ? state.visas >= 6 : state.visas === count;
                      return (
                        <button
                          key={count}
                          type="button"
                          onClick={() => update({ visas: count })}
                          aria-pressed={active}
                          className={`h-10 rounded-sm border font-mono text-xs sm:text-sm tabular-nums transition-colors duration-150 cursor-pointer ${
                            active
                              ? "border-[#D4AF37] bg-[#D4AF37] text-[#08080A] font-semibold"
                              : "border-white/[0.08] bg-[#0D0C0F] text-[#B9B2A3] hover:border-[#D4AF37]/40 hover:text-[#F5F2EB]"
                          }`}
                        >
                          {count === 6 ? "6+" : count}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-3 border-t border-white/[0.08] pt-6">
                  <p className="text-xs font-medium text-[#D4AF37]">{c.addonsTitle}</p>

                  <label className="flex items-start justify-between gap-4 rounded-sm border border-white/[0.08] bg-[#0D0C0F] p-4 cursor-pointer hover:border-[#D4AF37]/40 transition-colors">
                    <span className="flex items-start gap-3 min-w-0">
                      <input
                        type="checkbox"
                        checked={state.express}
                        onChange={(e) => update({ express: e.target.checked })}
                        className="mt-1 h-4 w-4 accent-[#D4AF37] cursor-pointer"
                      />
                      <span className="space-y-0.5">
                        <span className="block text-sm font-medium text-[#F5F2EB]">
                          {c.expressLabel}
                        </span>
                        <span className="block text-xs text-[#938B7C]">{c.expressDesc}</span>
                      </span>
                    </span>
                    <span className="font-mono text-xs sm:text-sm tabular-nums text-[#E6C761] whitespace-nowrap shrink-0">
                      +{formatMoney(690, "EUR", lang)}
                    </span>
                  </label>

                  <label className="flex items-start justify-between gap-4 rounded-sm border border-white/[0.08] bg-[#0D0C0F] p-4 cursor-pointer hover:border-[#D4AF37]/40 transition-colors">
                    <span className="flex items-start gap-3 min-w-0">
                      <input
                        type="checkbox"
                        checked={state.bankingSupport}
                        onChange={(e) => update({ bankingSupport: e.target.checked })}
                        className="mt-1 h-4 w-4 accent-[#D4AF37] cursor-pointer"
                      />
                      <span className="space-y-0.5">
                        <span className="block text-sm font-medium text-[#F5F2EB]">
                          {c.bankingLabel}
                        </span>
                        <span className="block text-xs text-[#938B7C]">{c.bankingDesc}</span>
                      </span>
                    </span>
                    <span className="font-mono text-xs sm:text-sm tabular-nums text-[#E6C761] whitespace-nowrap shrink-0">
                      +{formatMoney(850, "EUR", lang)}
                    </span>
                  </label>
                </div>
              </div>
            )}

            {/* Step footer controls */}
            <div className="mt-8 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
              <button
                type="button"
                disabled={step === 0}
                onClick={() => setStep((prev) => Math.max(0, prev - 1) as 0 | 1 | 2)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-white/[0.12] px-4 sm:px-5 text-sm font-medium text-[#E5DFD2] transition-colors duration-150 hover:border-[#D4AF37]/50 hover:text-[#F5F2EB] disabled:opacity-35 disabled:pointer-events-none whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                {c.back}
              </button>

              {step < 2 ? (
                <button
                  type="button"
                  onClick={() => setStep((prev) => Math.min(2, prev + 1) as 0 | 1 | 2)}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-[#D4AF37] bg-[#D4AF37]/15 px-5 sm:px-6 text-sm font-semibold text-[#E6C761] transition-colors duration-150 hover:bg-[#D4AF37] hover:text-[#08080A] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {c.next}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </button>
              ) : (
                <span className="font-mono text-xs text-[#938B7C] tabular-nums">3 / 3</span>
              )}
            </div>
          </div>

          {/* Right: Live Estimated Investment Summary */}
          <aside className="lg:col-span-5 min-w-0 border border-[#D4AF37]/40 bg-[#050506] p-5 sm:p-8 space-y-6">
            <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#F5F2EB]">
                  {c.summaryTitle}
                </h3>
                <p className="text-xs text-[#938B7C] mt-0.5">{c.summarySubtitle}</p>
              </div>
              <span className="font-mono text-xs text-[#D4AF37] whitespace-nowrap shrink-0">
                EUR / AED
              </span>
            </div>

            {/* Selected configuration summary */}
            <dl className="grid grid-cols-1 gap-2.5 text-sm border-b border-white/[0.08] pb-5">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#938B7C] shrink-0">{c.selectedActivity}</dt>
                <dd className="font-medium text-[#F5F2EB] text-end min-w-0 truncate">
                  {c.activities[state.activity].name}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#938B7C] shrink-0">{c.selectedZone}</dt>
                <dd className="font-medium text-[#F5F2EB] text-end">
                  {c.zones[state.zone].name}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#938B7C] shrink-0">{c.selectedVisas}</dt>
                <dd className="font-mono font-medium tabular-nums text-[#F5F2EB]">
                  {state.visas}
                </dd>
              </div>
            </dl>

            {/* Itemized lines */}
            <dl className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#B9B2A3]">{c.lineLicense}</dt>
                <dd className="font-mono tabular-nums text-[#F5F2EB] whitespace-nowrap">
                  {formatMoney(breakdown.licenseEur, "EUR", lang)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#B9B2A3]">{c.lineEstablishment}</dt>
                <dd className="font-mono tabular-nums text-[#F5F2EB] whitespace-nowrap">
                  {formatMoney(breakdown.establishmentEur, "EUR", lang)}
                </dd>
              </div>
              {breakdown.visasEur > 0 && (
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#B9B2A3]">
                    {c.lineVisas} ({state.visas})
                  </dt>
                  <dd className="font-mono tabular-nums text-[#F5F2EB] whitespace-nowrap">
                    {formatMoney(breakdown.visasEur, "EUR", lang)}
                  </dd>
                </div>
              )}
              {breakdown.expressEur > 0 && (
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#B9B2A3]">{c.lineExpress}</dt>
                  <dd className="font-mono tabular-nums text-[#F5F2EB] whitespace-nowrap">
                    {formatMoney(breakdown.expressEur, "EUR", lang)}
                  </dd>
                </div>
              )}
              {breakdown.bankingEur > 0 && (
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#B9B2A3]">{c.lineBanking}</dt>
                  <dd className="font-mono tabular-nums text-[#F5F2EB] whitespace-nowrap">
                    {formatMoney(breakdown.bankingEur, "EUR", lang)}
                  </dd>
                </div>
              )}
            </dl>

            {/* Total block */}
            <div className="border-t border-[#D4AF37]/30 pt-5 space-y-2">
              <p className="text-xs font-medium text-[#D4AF37]">{c.estimatedTotal}</p>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <span className="font-mono text-3xl sm:text-4xl font-medium tracking-tight tabular-nums text-[#F5F2EB]">
                  {formatMoney(breakdown.totalEur, "EUR", lang)}
                </span>
                <span className="font-mono text-lg sm:text-xl tabular-nums text-[#E6C761]">
                  {formatMoney(breakdown.totalAed, "AED", lang)}
                </span>
              </div>
              <p className="text-xs text-[#938B7C] pt-1 font-mono tabular-nums">
                {c.annualRenewal}: {formatMoney(breakdown.annualRenewalEur, "EUR", lang)} ·{" "}
                {formatMoney(breakdown.annualRenewalAed, "AED", lang)}
              </p>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={onRequestConsultation}
                className="flex h-12 w-full items-center justify-center border border-[#D4AF37] bg-[#D4AF37] px-6 text-xs sm:text-sm font-semibold tracking-wide text-[#050506] transition-colors duration-150 hover:bg-[#E6C761] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C761] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050506] cursor-pointer"
              >
                {c.cta}
              </button>

              <button
                type="button"
                onClick={onOpenWhatsapp}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#D4AF37]/45 bg-transparent px-4 py-2 text-xs font-medium tracking-wide text-[#E6C761] text-center transition-colors duration-150 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 cursor-pointer"
              >
                <span className="min-w-0 break-words">{whatsappLabel}</span>
                <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </button>
            </div>

            <p className="text-[11px] sm:text-xs leading-relaxed text-[#938B7C]">{c.disclaimer}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
