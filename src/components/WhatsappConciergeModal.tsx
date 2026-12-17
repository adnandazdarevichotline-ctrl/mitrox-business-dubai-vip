import { useEffect } from "react";
import { ArrowRight, Clock, MessageSquare, X } from "lucide-react";
import { ASSETS, WHATSAPP_DISPLAY } from "../data/catalog";
import { WHATSAPP_MODAL_COPY } from "../data/whatsappModalCopy";
import type { LangCode } from "../types";

interface WhatsappConciergeModalProps {
  open: boolean;
  lang: LangCode;
  onClose: () => void;
  onOpenAdvisor: () => void;
  onRequestCallback: () => void;
}

export function WhatsappConciergeModal({
  open,
  lang,
  onClose,
  onOpenAdvisor,
  onRequestCallback,
}: WhatsappConciergeModalProps) {
  const copy = WHATSAPP_MODAL_COPY[lang];
  const isRtl = lang === "AR";

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-vip-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-4 backdrop-blur-sm overflow-x-hidden"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="luxury-scroll relative max-h-[92dvh] w-full max-w-md overflow-y-auto overflow-x-hidden border border-[#D4AF37]/45 bg-[#070709] shadow-2xl">
        {/* Subtle top emerald-gold hairline accent */}
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
        />

        <button
          type="button"
          onClick={onClose}
          aria-label={copy.closeLabel}
          className="absolute top-3.5 end-3.5 z-10 flex h-9 w-9 items-center justify-center border border-white/[0.14] bg-[#050506]/80 text-[#B9B2A3] transition-colors duration-150 hover:border-[#D4AF37] hover:text-[#F5F2EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C761] cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="px-5 pb-6 pt-7 sm:px-8 sm:pb-8 sm:pt-8 text-center space-y-5">
          {/* Subtle MITROX emerald & gold crown shield crest */}
          <div className="mx-auto flex h-16 w-16 sm:h-[72px] sm:w-[72px] items-center justify-center overflow-hidden border border-[#D4AF37]/60 bg-[#050506] shadow-[0_0_24px_rgba(212,175,55,0.12)]">
            <img
              src={ASSETS.crest}
              alt="MITROX Global VIP Dubai"
              className="h-full w-full object-cover object-[50%_40%] scale-[1.24]"
            />
          </div>

          <div className="space-y-2.5">
            <p className="text-[11px] font-medium tracking-[0.16em] text-[#D4AF37]">
              {copy.kicker}
            </p>
            <h3
              id="whatsapp-vip-modal-title"
              className="font-serif text-2xl sm:text-[28px] font-medium leading-[1.18] text-[#F5F2EB] text-balance"
            >
              {copy.title}
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-[#C8C1B3] pt-1">
              {copy.body}
            </p>
          </div>

          {/* Priority status hairline note */}
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border border-[#D4AF37]/25 bg-[#0C0B0E] px-3.5 py-2.5 text-[11px] sm:text-xs text-[#E6C761]">
            <Clock className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
            <span>{copy.priorityNote}</span>
            <span className="text-[#D4AF37]/45" aria-hidden="true">
              ·
            </span>
            <span dir="ltr" className="font-mono text-[#F5F2EB]">
              {WHATSAPP_DISPLAY}
            </span>
          </div>

          {/* Clean 2x2 capability grid */}
          <div className="grid grid-cols-2 border border-white/[0.08] bg-[#050506] text-[11px] sm:text-xs text-[#B9B2A3]">
            {copy.capabilities.map((item, idx) => (
              <div
                key={item}
                className={`px-3 py-2.5 min-w-0 break-words ${
                  idx % 2 === 1 ? "border-s border-white/[0.08]" : ""
                } ${idx >= 2 ? "border-t border-white/[0.08]" : ""}`}
              >
                {item}
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={onOpenAdvisor}
              className="flex h-12 w-full items-center justify-center gap-2.5 border border-[#D4AF37] bg-[#D4AF37] px-5 text-xs sm:text-sm font-semibold tracking-[0.06em] text-[#050506] transition-colors duration-150 hover:bg-[#E6C761] hover:border-[#E6C761] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C761] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070709] cursor-pointer"
            >
              <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="min-w-0 truncate">{copy.openAdvisorCta}</span>
              <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onRequestCallback}
              className="flex h-11 w-full items-center justify-center border border-[#D4AF37]/40 bg-transparent px-4 text-xs font-medium tracking-wide text-[#E6C761] transition-colors duration-150 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 cursor-pointer"
            >
              <span className="min-w-0 truncate">{copy.callbackCta}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
