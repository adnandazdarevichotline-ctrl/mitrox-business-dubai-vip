import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { ASSETS } from "../data/catalog";
import { QUIET_LUXURY_COPY } from "../data/quietLuxuryCopy";
import { LANGUAGES } from "../data/translations";
import type { LangCode, Translation } from "../types";

interface HeaderProps {
  lang: LangCode;
  onSelectLang: (lang: LangCode) => void;
  t: Translation;
}

export function Header({ lang, onSelectLang, t }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const qNav = QUIET_LUXURY_COPY[lang].nav;

  useEffect(() => {
    if (!menuOpen) return;
    function handleOutside(event: MouseEvent | TouchEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen]);

  return (
    <header
      dir="ltr"
      className="fixed top-0 left-0 right-0 z-40 h-14 sm:h-16 w-full max-w-[100vw] bg-[#050506]/88 backdrop-blur-md border-b border-[#D4AF37]/25"
    >
      <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between gap-2 sm:gap-6 px-3 sm:px-6 lg:px-8 min-w-0">
        {/* Zone 1: Top-left compact golden back-to-portal button + subtle desktop VIP crest */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href="https://mitrox-portal.vercel.app"
            className="inline-flex h-9 sm:h-10 items-center justify-center border border-[#D4AF37] bg-[#D4AF37] px-2.5 sm:px-4 text-[11px] sm:text-xs font-semibold tracking-[0.08em] sm:tracking-[0.1em] text-[#050506] transition-colors duration-150 hover:bg-[#E6C761] hover:border-[#E6C761] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C761] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050506] whitespace-nowrap shrink-0"
          >
            {t.nav.backToPortal}
          </a>

          <a
            href="#top"
            aria-label="MITROX Global VIP Dubai"
            className="hidden lg:inline-flex h-10 w-10 items-center justify-center overflow-hidden border border-[#D4AF37]/50 bg-[#050506] shrink-0 transition-colors duration-150 hover:border-[#E6C761] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C761] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050506]"
          >
            <img
              src={ASSETS.crest}
              alt=""
              className="h-full w-full object-cover object-[50%_40%] scale-[1.28]"
            />
          </a>
        </div>

        {/* Zone 2: Mobile centered VIP crest + wordmark / Desktop 5 concise single-line links */}
        <a
          href="#top"
          className="lg:hidden flex items-center justify-center gap-1.5 sm:gap-2 min-w-0 shrink"
        >
          <span className="inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center overflow-hidden border border-[#D4AF37]/55 bg-[#050506] shrink-0">
            <img
              src={ASSETS.crest}
              alt=""
              className="h-full w-full object-cover object-[50%_40%] scale-[1.28]"
            />
          </span>
          <span className="font-serif text-[13px] sm:text-lg font-semibold tracking-[0.1em] sm:tracking-[0.18em] text-[#F5F2EB] whitespace-nowrap truncate">
            MITROX DUBAI
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-5 xl:gap-8 text-[13px] font-medium tracking-wide text-[#B9B2A3] min-w-0"
        >
          <a
            href="#business-visa"
            className="py-1 transition-colors duration-150 hover:text-[#E6C761] whitespace-nowrap shrink-0"
          >
            {qNav.business}
          </a>
          <a
            href="#villas"
            className="py-1 transition-colors duration-150 hover:text-[#E6C761] whitespace-nowrap shrink-0"
          >
            {qNav.residences}
          </a>
          <a
            href="#cars"
            className="py-1 transition-colors duration-150 hover:text-[#E6C761] whitespace-nowrap shrink-0"
          >
            {qNav.supercars}
          </a>
          <a
            href="#calculator"
            className="py-1 transition-colors duration-150 hover:text-[#E6C761] whitespace-nowrap shrink-0"
          >
            {qNav.calculator}
          </a>
          <a
            href="#guide"
            className="py-1 transition-colors duration-150 hover:text-[#E6C761] whitespace-nowrap shrink-0"
          >
            {qNav.guide}
          </a>
        </nav>

        {/* Zone 3: Top-right compact golden language dropdown button */}
        <div ref={dropdownRef} className="relative shrink-0">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-haspopup="listbox"
            aria-expanded={menuOpen}
            aria-label={t.nav.selectLanguage}
            className="inline-flex h-9 sm:h-10 min-w-[60px] sm:min-w-[68px] items-center justify-center border border-[#D4AF37] bg-[#D4AF37] px-2.5 sm:px-4 text-[11px] sm:text-xs font-semibold tracking-[0.08em] sm:tracking-[0.1em] text-[#050506] transition-colors duration-150 hover:bg-[#E6C761] hover:border-[#E6C761] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C761] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050506] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {lang} ▾
          </button>

          {menuOpen && (
            <div
              role="listbox"
              aria-label={t.nav.selectLanguage}
              className="absolute right-0 mt-2 w-64 max-w-[calc(100vw-24px)] border border-[#D4AF37]/40 bg-[#09090B] py-1 shadow-2xl"
            >
              {LANGUAGES.map((option) => {
                const active = option.code === lang;
                return (
                  <button
                    key={option.code}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => {
                      onSelectLang(option.code);
                      setMenuOpen(false);
                    }}
                    className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm transition-colors duration-150 cursor-pointer ${
                      active
                        ? "bg-[#D4AF37]/15 text-[#E6C761]"
                        : "text-[#E5DFD2] hover:bg-white/[0.04] hover:text-[#F5F2EB]"
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="font-mono text-xs font-medium text-[#D4AF37] w-8 shrink-0">
                        {option.code}
                      </span>
                      <span className="truncate">{option.nativeName}</span>
                    </span>
                    {active && <Check className="h-4 w-4 text-[#D4AF37] shrink-0" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
