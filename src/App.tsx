import { useEffect, useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { CostCalculator } from "./components/CostCalculator";
import { FourLeafEmblem } from "./components/FourLeafEmblem";
import { GuideAndBooks } from "./components/GuideAndBooks";
import { Header } from "./components/Header";
import { InquiryModal } from "./components/InquiryModal";
import type { InquiryMode } from "./components/InquiryModal";
import { LuxuryCarsShowcase } from "./components/LuxuryCarsShowcase";
import { ResilientImage } from "./components/ResilientImage";
import { VipAssistant } from "./components/VipAssistant";
import { WhatsappConciergeModal } from "./components/WhatsappConciergeModal";
import {
  ASSETS,
  WHATSAPP_DISPLAY,
  calculateDubaiCost,
} from "./data/catalog";
import { QUIET_LUXURY_COPY } from "./data/quietLuxuryCopy";
import { TRANSLATIONS } from "./data/translations";
import type { CalculatorState, LangCode, Vehicle } from "./types";

const LANG_STORAGE_KEY = "mitrox_lang_v1";
const VALID_LANGS = new Set<LangCode>(["DE", "BHS", "TR", "EN", "ES", "AR", "PL", "RU"]);

const INITIAL_CALC: CalculatorState = {
  activity: "consulting",
  zone: "freezone",
  visas: 1,
  express: false,
  bankingSupport: true,
};

export default function App() {
  const [lang, setLang] = useState<LangCode>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY) as LangCode | null;
      if (saved && VALID_LANGS.has(saved)) return saved;
    } catch {
      // Ignore storage access errors
    }
    return "DE";
  });

  const [calcState, setCalcState] = useState<CalculatorState>(INITIAL_CALC);
  const [inquiryMode, setInquiryMode] = useState<InquiryMode>(null);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [whatsappContext, setWhatsappContext] = useState<Exclude<InquiryMode, "vehicle" | null>>(
    "consultation",
  );
  const [assistantOpen, setAssistantOpen] = useState(false);

  const t = TRANSLATIONS[lang];
  const q = QUIET_LUXURY_COPY[lang];
  const isRtl = lang === "AR";
  const dir = isRtl ? "rtl" : "ltr";

  const breakdown = useMemo(() => calculateDubaiCost(calcState), [calcState]);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
    document.documentElement.lang = lang === "BHS" ? "bs" : lang.toLowerCase();
    document.title = t.metaTitle;
  }, [lang, t.metaTitle]);

  const handleInquireVehicle = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setInquiryMode("vehicle");
  };

  const handleOpenInquiry = (mode: Exclude<InquiryMode, "vehicle" | null>) => {
    setSelectedVehicle(null);
    setInquiryMode(mode);
  };

  const handleOpenWhatsapp = (
    context: Exclude<InquiryMode, "vehicle" | null> = "consultation",
  ) => {
    setWhatsappContext(context);
    setInquiryMode(null);
    setWhatsappOpen(true);
  };

  const handleLaunchAdvisorFromWhatsapp = () => {
    setWhatsappOpen(false);
    setAssistantOpen(true);
  };

  const handleRequestCallbackFromWhatsapp = () => {
    setWhatsappOpen(false);
    handleOpenInquiry(whatsappContext);
  };

  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden relative bg-[#050506] text-[#F5F2EB] min-h-screen">
      <Header lang={lang} onSelectLang={setLang} t={t} />
      <FourLeafEmblem labels={q.emblem} />

      <div dir={dir} className="w-full max-w-[100vw] overflow-x-hidden pt-14 sm:pt-16">
        <main id="top" className="w-full max-w-[100vw] overflow-x-hidden">
          {/* MAIN HERO — Full-screen "MITROX GLOBAL VIP" dark-marble showroom */}
          <section className="relative w-full min-h-[calc(100svh-56px)] sm:min-h-[calc(100svh-64px)] md:h-[calc(100svh-64px)] md:max-h-[920px] flex flex-col justify-between bg-[#050506] overflow-hidden">
            <h1 className="sr-only">MITROX Global VIP — Business Dubai</h1>

            {/* Desktop full-bleed artwork (leaves outlined 24K gold title & 3 cars completely unobstructed) */}
            <div className="hidden md:block absolute inset-0">
              <ResilientImage
                src={ASSETS.heroShowroom}
                alt={q.hero.imageAlt}
                eager
                fallbackLabel="MITROX GLOBAL VIP"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#050506]/65 to-transparent"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-[#050506] via-[#050506]/70 to-transparent"
              />
            </div>

            {/* Mobile unclipped full-width artwork stage so wordmark & all 3 cars remain fully visible */}
            <div className="md:hidden relative flex-1 flex items-center justify-center bg-[#050506] pt-6 pb-2">
              <div className="relative w-full">
                <ResilientImage
                  src={ASSETS.heroShowroom}
                  alt={q.hero.imageAlt}
                  eager
                  fallbackLabel="MITROX GLOBAL VIP"
                  className="w-full h-auto object-contain"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#050506] to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#050506] to-transparent"
                />
              </div>
            </div>

            {/* Subtle top spacer on desktop */}
            <div className="hidden md:block relative" aria-hidden="true" />

            {/* Minimal bottom architectural action band */}
            <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-8 pt-4 sm:px-6 sm:pb-10 lg:pl-24 lg:pr-8 xl:px-8">
              <div className="flex flex-col items-center gap-6">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => handleOpenInquiry("consultation")}
                    className="inline-flex h-12 max-w-full items-center justify-center gap-3 border border-[#D4AF37] bg-[#D4AF37] px-5 sm:px-7 text-xs font-semibold tracking-[0.12em] sm:tracking-[0.14em] text-[#050506] transition-colors duration-150 hover:bg-[#E6C761] hover:border-[#E6C761] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C761] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050506] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{q.hero.consultBtn}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 rtl:rotate-180" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenWhatsapp("consultation")}
                    className="inline-flex h-12 max-w-full items-center justify-center gap-2.5 border border-[#D4AF37]/85 bg-[#050506]/75 backdrop-blur-sm px-5 sm:px-7 text-xs font-semibold tracking-[0.12em] sm:tracking-[0.14em] text-[#F5F2EB] transition-colors duration-150 hover:bg-[#D4AF37] hover:text-[#050506] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C761] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050506] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{q.hero.whatsappBtn}</span>
                    <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>

                <div className="w-full border-t border-[#D4AF37]/25 pt-4 flex flex-wrap items-center justify-center sm:justify-between gap-x-6 gap-y-2 text-[11px] sm:text-xs tracking-[0.14em] text-[#B9B2A3]">
                  <span>{q.hero.pillarsLine[0]}</span>
                  <span className="hidden sm:inline text-[#D4AF37]/50" aria-hidden="true">
                    ·
                  </span>
                  <span>{q.hero.pillarsLine[1]}</span>
                  <span className="hidden sm:inline text-[#D4AF37]/50" aria-hidden="true">
                    ·
                  </span>
                  <span>{q.hero.pillarsLine[2]}</span>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 1 — Business & Visa (Executive Boardroom + 3 Pillars + Marble/DIFC) */}
          <section
            id="business-visa"
            className="w-full border-t border-[#D4AF37]/20 bg-[#050506] py-20 sm:py-24 lg:py-28"
          >
            <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:pl-24 lg:pr-8 xl:px-8 space-y-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                {/* Uploaded Executive Dark-Marble Boardroom */}
                <figure className="lg:col-span-7 min-w-0 flex flex-col border border-[#D4AF37]/35 bg-[#09090B] p-2">
                  <div className="flex-1 aspect-[3/2] lg:aspect-auto w-full overflow-hidden bg-[#050506]">
                    <ResilientImage
                      src={ASSETS.boardroom}
                      alt={q.privateOffice.boardroomAlt}
                      fallbackLabel="MITROX Private Office"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="px-3 py-3 text-xs text-[#938B7C]">
                    {q.privateOffice.boardroomCaption}
                  </figcaption>
                </figure>

                {/* Quiet-luxury 3-pillar advisory index */}
                <div className="lg:col-span-5 min-w-0 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <p className="text-xs sm:text-sm font-medium text-[#D4AF37]">
                      {t.pillars.kicker}
                    </p>
                    <h2 className="font-serif text-3xl sm:text-4xl font-medium leading-[1.14] text-[#F5F2EB] text-balance">
                      {t.pillars.title}
                    </h2>
                  </div>

                  <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                    {t.pillars.items.map((pillar) => (
                      <article key={pillar.number} className="py-4 space-y-1.5">
                        <div className="flex items-baseline gap-3">
                          <span className="font-mono text-xs text-[#D4AF37] tabular-nums">
                            {pillar.number}.
                          </span>
                          <h3 className="font-serif text-xl font-medium text-[#F5F2EB]">
                            {pillar.title}
                          </h3>
                        </div>
                        <p className="text-xs sm:text-sm leading-relaxed text-[#B9B2A3]">
                          {pillar.description}
                        </p>
                      </article>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenWhatsapp("consultation")}
                    className="inline-flex w-full min-w-0 items-center justify-between gap-3 border border-[#D4AF37]/45 px-4 py-3 text-start text-xs sm:text-sm font-medium text-[#E6C761] transition-colors duration-150 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 cursor-pointer"
                  >
                    <span className="min-w-0 break-words">
                      {q.privateOffice.whatsappCta} ·{" "}
                      <span dir="ltr" className="font-mono whitespace-nowrap">
                        {WHATSAPP_DISPLAY}
                      </span>
                    </span>
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Uploaded Dubai Marble & Golden DIFC Skyline Architectural Pair */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                <figure className="border border-[#D4AF37]/30 bg-[#09090B] p-2">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#050506]">
                    <ResilientImage
                      src={ASSETS.marbleDetail}
                      alt={q.privateOffice.marbleAlt}
                      fallbackLabel="MITROX Architecture"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="p-4 sm:p-5 space-y-1">
                    <h3 className="font-serif text-xl font-medium text-[#F5F2EB]">
                      {q.privateOffice.marbleTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#938B7C] leading-relaxed">
                      {q.privateOffice.marbleNote}
                    </p>
                  </figcaption>
                </figure>

                <figure className="border border-[#D4AF37]/30 bg-[#09090B] p-2">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#050506]">
                    <ResilientImage
                      src={ASSETS.skylineGold}
                      alt={q.privateOffice.skylineAlt}
                      fallbackLabel="DIFC & Downtown Dubai"
                      className="h-full w-full object-cover object-[center_45%]"
                    />
                  </div>
                  <figcaption className="p-4 sm:p-5 space-y-1">
                    <h3 className="font-serif text-xl font-medium text-[#F5F2EB]">
                      {q.privateOffice.skylineTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#938B7C] leading-relaxed">
                      {q.privateOffice.skylineNote}
                    </p>
                  </figcaption>
                </figure>
              </div>

              {/* Clean 4-column hairline key metrics strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-white/[0.08] divide-y lg:divide-y-0 divide-white/[0.08]">
                {t.hero.metrics.map((metric, idx) => (
                  <div
                    key={metric.label}
                    className={`min-w-0 px-3.5 py-5 sm:px-6 sm:py-6 break-words ${
                      idx % 2 === 1 ? "border-s border-white/[0.08]" : ""
                    } ${idx === 2 ? "lg:border-s lg:border-white/[0.08]" : ""}`}
                  >
                    <p className="font-mono text-xl sm:text-2xl font-medium tabular-nums text-[#E6C761]">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm font-medium text-[#F5F2EB]">
                      {metric.label}
                    </p>
                    <p className="mt-0.5 text-[11px] sm:text-xs text-[#938B7C]">{metric.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 2 — Architectural Waterfront Villas & Private Superyachts */}
          <section className="w-full border-t border-[#D4AF37]/20 bg-[#09090B] py-20 sm:py-24 lg:py-28">
            <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:pl-24 lg:pr-8 xl:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
                {/* Villas */}
                <article
                  id="villas"
                  className="group flex flex-col justify-between border border-[#D4AF37]/35 bg-[#050506] p-2 scroll-mt-20"
                >
                  <div>
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#050506]">
                      <ResilientImage
                        src={ASSETS.villa}
                        alt={q.villas.imageAlt}
                        fallbackLabel={q.villas.title}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-5 sm:p-7 space-y-3">
                      <p className="font-mono text-xs text-[#D4AF37]">{q.villas.kicker}</p>
                      <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#F5F2EB]">
                        {q.villas.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-[#B9B2A3]">
                        {q.villas.description}
                      </p>
                      <p className="pt-1 text-xs text-[#938B7C]">{q.villas.meta}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 border-t border-white/[0.08] p-4 sm:px-7 sm:py-5">
                    <button
                      type="button"
                      onClick={() => handleOpenInquiry("villa")}
                      className="inline-flex min-h-[44px] min-w-0 flex-1 items-center justify-center gap-2 border border-[#D4AF37] bg-transparent px-3 sm:px-5 py-2 text-xs font-semibold tracking-wide text-[#E6C761] text-center transition-colors duration-150 hover:bg-[#D4AF37] hover:text-[#050506] sm:whitespace-nowrap cursor-pointer"
                    >
                      <span className="min-w-0 truncate">{q.villas.cta}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 rtl:rotate-180" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenWhatsapp("villa")}
                      aria-label={`WhatsApp — ${q.villas.title}`}
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#D4AF37]/45 text-[#E6C761] transition-colors duration-150 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 cursor-pointer"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>

                {/* Yachts */}
                <article
                  id="yachts"
                  className="group flex flex-col justify-between border border-[#D4AF37]/35 bg-[#050506] p-2 scroll-mt-20"
                >
                  <div>
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#050506]">
                      <ResilientImage
                        src={ASSETS.yacht}
                        alt={q.yachts.imageAlt}
                        fallbackLabel={q.yachts.title}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-5 sm:p-7 space-y-3">
                      <p className="font-mono text-xs text-[#D4AF37]">{q.yachts.kicker}</p>
                      <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#F5F2EB]">
                        {q.yachts.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-[#B9B2A3]">
                        {q.yachts.description}
                      </p>
                      <p className="pt-1 text-xs text-[#938B7C]">{q.yachts.meta}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 border-t border-white/[0.08] p-4 sm:px-7 sm:py-5">
                    <button
                      type="button"
                      onClick={() => handleOpenInquiry("yacht")}
                      className="inline-flex min-h-[44px] min-w-0 flex-1 items-center justify-center gap-2 border border-[#D4AF37] bg-transparent px-3 sm:px-5 py-2 text-xs font-semibold tracking-wide text-[#E6C761] text-center transition-colors duration-150 hover:bg-[#D4AF37] hover:text-[#050506] sm:whitespace-nowrap cursor-pointer"
                    >
                      <span className="min-w-0 truncate">{q.yachts.cta}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 rtl:rotate-180" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenWhatsapp("yacht")}
                      aria-label={`WhatsApp — ${q.yachts.title}`}
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#D4AF37]/45 text-[#E6C761] transition-colors duration-150 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 cursor-pointer"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* SECTION 3 — Supercars & Partner Showroom (Zero-Inventory Referral Model) */}
          <LuxuryCarsShowcase lang={lang} t={t} onInquireVehicle={handleInquireVehicle} />

          {/* SECTION 4 — Interactive 3-Step Dubai Company Cost Calculator */}
          <CostCalculator
            lang={lang}
            t={t}
            state={calcState}
            breakdown={breakdown}
            onChange={setCalcState}
            onRequestConsultation={() => handleOpenInquiry("consultation")}
            onOpenWhatsapp={() => handleOpenWhatsapp("consultation")}
          />

          {/* SECTION 5 — Free VIP Dubai Setup Guide & Recommended Business Books */}
          <GuideAndBooks lang={lang} t={t} />
        </main>

        {/* Quiet Editorial Footer */}
        <footer className="w-full border-t border-[#D4AF37]/25 bg-[#040405] py-14 sm:py-16 pb-24 sm:pb-16">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:pl-24 lg:pr-8 xl:px-8 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-5 space-y-2.5">
                <p className="font-serif text-xl font-medium tracking-[0.1em] text-[#F5F2EB]">
                  {t.footer.brand}
                </p>
                <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-[#938B7C]">
                  {t.footer.tagline}
                </p>
              </div>

              <div className="md:col-span-4 space-y-3">
                <p className="text-xs font-medium text-[#D4AF37]">{t.footer.navigation}</p>
                <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs sm:text-sm text-[#B9B2A3]">
                  <li>
                    <a href="#business-visa" className="hover:text-[#F5F2EB] transition-colors">
                      {q.nav.business}
                    </a>
                  </li>
                  <li>
                    <a href="#villas" className="hover:text-[#F5F2EB] transition-colors">
                      {q.emblem.villas}
                    </a>
                  </li>
                  <li>
                    <a href="#yachts" className="hover:text-[#F5F2EB] transition-colors">
                      {q.emblem.yachts}
                    </a>
                  </li>
                  <li>
                    <a href="#cars" className="hover:text-[#F5F2EB] transition-colors">
                      {q.nav.supercars}
                    </a>
                  </li>
                  <li>
                    <a href="#calculator" className="hover:text-[#F5F2EB] transition-colors">
                      {q.nav.calculator}
                    </a>
                  </li>
                  <li>
                    <a href="#guide" className="hover:text-[#F5F2EB] transition-colors">
                      {q.nav.guide}
                    </a>
                  </li>
                </ul>
              </div>

              <div className="md:col-span-3 space-y-4">
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-[#D4AF37]">{q.footerWhatsapp}</p>
                  <button
                    type="button"
                    onClick={() => handleOpenWhatsapp("consultation")}
                    className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm text-[#F5F2EB] hover:text-[#E6C761] transition-colors cursor-pointer"
                  >
                    <span dir="ltr">{WHATSAPP_DISPLAY}</span>
                    <MessageCircle className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
                  </button>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-[#D4AF37]">{t.footer.portal}</p>
                  <a
                    href="https://mitrox-portal.vercel.app"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#E6C761] hover:text-[#F5F2EB] transition-colors"
                  >
                    <span>{t.footer.portalLink}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="border-t border-white/[0.08] pt-6 space-y-3 text-[11px] sm:text-xs leading-relaxed text-[#938B7C]">
              <p className="max-w-4xl">{t.footer.disclaimer}</p>
              <p>{t.footer.copyright}</p>
            </div>
          </div>
        </footer>

        <InquiryModal
          mode={inquiryMode}
          vehicle={selectedVehicle}
          lang={lang}
          t={t}
          calcState={calcState}
          breakdown={breakdown}
          onClose={() => setInquiryMode(null)}
          onOpenWhatsapp={() =>
            handleOpenWhatsapp(
              inquiryMode === "villa" || inquiryMode === "yacht" ? inquiryMode : "consultation",
            )
          }
        />

        <WhatsappConciergeModal
          open={whatsappOpen}
          lang={lang}
          onClose={() => setWhatsappOpen(false)}
          onOpenAdvisor={handleLaunchAdvisorFromWhatsapp}
          onRequestCallback={handleRequestCallbackFromWhatsapp}
        />
      </div>

      {/* 24/7 Polyglot VIP AI Concierge */}
      <VipAssistant
        lang={lang}
        t={t}
        calcState={calcState}
        breakdown={breakdown}
        isOpen={assistantOpen}
        onOpenChange={setAssistantOpen}
      />
    </div>
  );
}
