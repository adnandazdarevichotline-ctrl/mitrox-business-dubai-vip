import type {
  ActivityId,
  BookItem,
  CalculatorState,
  CostBreakdown,
  LangCode,
  Translation,
  Vehicle,
} from "../types";

export const EUR_TO_AED = 4.0;
export const WHATSAPP_DISPLAY = "+49 172 9111281";
export const WHATSAPP_E164 = "491729111281";

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_E164}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const ASSETS = {
  // Official MITROX Global VIP • Dubai crown shield crest
  crest: "/assets/aistudio/download_bbd93d3d.jpg",
  // User-uploaded MITROX Global VIP quiet-luxury photography
  heroShowroom: "/assets/aistudio/MB_7d962143.jpg",
  showroomClean: "/assets/aistudio/MB2_f535c502.jpg",
  skylineGold: "/assets/aistudio/MB6_650d95d0.png",
  boardroom: "/assets/aistudio/MB4_44419c80.png",
  marbleDetail: "/assets/aistudio/MB3_6ed258b3.png",
  villa: "/assets/aistudio/MB7_c955fe88.png",
  yacht: "/assets/aistudio/MB_yacht_536b9cb3.png",
  // Existing bespoke editorial assets
  vipGuide: "/src/assets/images/vip_dubai_guide_1797499429787.jpg",
  urus: "/src/assets/images/car_lamborghini_urus_1797499429440.jpg",
  g63: "/src/assets/images/car_mercedes_g63_1797499431295.jpg",
  cullinan: "/src/assets/images/car_rolls_royce_1797499431772.jpg",
  ferrari: "/src/assets/images/car_ferrari_296_1797499430295.jpg",
} as const;

export const ACTIVITY_ORDER: ActivityId[] = [
  "consulting",
  "ecommerce",
  "tech",
  "marketing",
  "realestate",
  "holding",
];

const ACTIVITY_SURCHARGE_EUR: Record<ActivityId, number> = {
  consulting: 0,
  ecommerce: 350,
  tech: 250,
  marketing: 150,
  realestate: 1100,
  holding: 900,
};

export function calculateDubaiCost(state: CalculatorState): CostBreakdown {
  const baseLicense = state.zone === "freezone" ? 3150 : 4950;
  const activityAdj = ACTIVITY_SURCHARGE_EUR[state.activity];
  const licenseEur = baseLicense + activityAdj;

  // Establishment card & flexi-desk / initial registration allocation
  const establishmentEur =
    state.zone === "freezone"
      ? state.visas > 0
        ? 550
        : 300
      : state.visas > 0
        ? 950
        : 700;

  // Per-visa fee (entry permit, status change, medical test, Emirates ID)
  const perVisaEur = state.zone === "freezone" ? 1650 : 1850;
  const visasEur = state.visas * perVisaEur;

  const expressEur = state.express ? 690 : 0;
  const bankingEur = state.bankingSupport ? 850 : 0;

  const totalEur = licenseEur + establishmentEur + visasEur + expressEur + bankingEur;
  const totalAed = Math.round(totalEur * EUR_TO_AED);

  // Indicative annual trade license renewal (excludes 2-year visa renewal)
  const annualRenewalEur =
    state.zone === "freezone"
      ? 2950 + Math.round(activityAdj * 0.65)
      : 4400 + Math.round(activityAdj * 0.7);
  const annualRenewalAed = Math.round(annualRenewalEur * EUR_TO_AED);

  return {
    licenseEur,
    establishmentEur,
    visasEur,
    expressEur,
    bankingEur,
    totalEur,
    totalAed,
    annualRenewalEur,
    annualRenewalAed,
  };
}

const LOCALE_BY_LANG: Record<LangCode, string> = {
  DE: "de-DE",
  BHS: "hr-HR",
  TR: "tr-TR",
  EN: "en-US",
  ES: "es-ES",
  AR: "en-US",
  PL: "pl-PL",
  RU: "ru-RU",
};

export function formatMoney(amount: number, currency: "EUR" | "AED", lang: LangCode): string {
  const formatted = new Intl.NumberFormat(LOCALE_BY_LANG[lang], {
    maximumFractionDigits: 0,
  }).format(amount);
  return currency === "EUR" ? `€${formatted}` : `AED ${formatted}`;
}

export const VEHICLES: Vehicle[] = [
  {
    id: "urus",
    name: "Lamborghini Urus Performante",
    brand: "Lamborghini",
    category: "suv",
    secondaryCategory: "supercar",
    image: ASSETS.urus,
    power: "666 HP · V8",
    seats: "5",
    dailyAed: 3800,
    dailyEur: 950,
  },
  {
    id: "g63",
    name: "Mercedes-AMG G63",
    brand: "Mercedes-AMG",
    category: "suv",
    image: ASSETS.g63,
    power: "585 HP · V8",
    seats: "5",
    dailyAed: 2200,
    dailyEur: 550,
  },
  {
    id: "cullinan",
    name: "Rolls-Royce Cullinan",
    brand: "Rolls-Royce",
    category: "chauffeur",
    secondaryCategory: "suv",
    image: ASSETS.cullinan,
    power: "571 HP · V12",
    seats: "5",
    dailyAed: 5200,
    dailyEur: 1300,
  },
  {
    id: "ferrari",
    name: "Ferrari 296 GTB",
    brand: "Ferrari",
    category: "supercar",
    image: ASSETS.ferrari,
    power: "830 HP · V6 Hybrid",
    seats: "2",
    dailyAed: 4400,
    dailyEur: 1100,
  },
];

export const BOOKS: BookItem[] = [
  {
    id: "sovereign",
    title: "The Sovereign Individual",
    author: "J. D. Davidson & W. Rees-Mogg",
    year: "1997 / Rev.",
    spineLabel: "I",
    affiliateUrl: "https://www.amazon.com/s?k=The+Sovereign+Individual&tag=mitroxdubai-21",
    coverTone: "obsidian",
    accentHex: "#D4AF37",
  },
  {
    id: "psychology",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    year: "2020",
    spineLabel: "II",
    affiliateUrl: "https://www.amazon.com/s?k=The+Psychology+of+Money+Morgan+Housel&tag=mitroxdubai-21",
    coverTone: "charcoal",
    accentHex: "#C9B079",
  },
  {
    id: "zero-to-one",
    title: "Zero to One",
    author: "Peter Thiel",
    year: "2014",
    spineLabel: "III",
    affiliateUrl: "https://www.amazon.com/s?k=Zero+to+One+Peter+Thiel&tag=mitroxdubai-21",
    coverTone: "espresso",
    accentHex: "#D6A856",
  },
  {
    id: "naval",
    title: "The Almanack of Naval Ravikant",
    author: "Eric Jorgenson",
    year: "2020",
    spineLabel: "IV",
    affiliateUrl: "https://www.amazon.com/s?k=The+Almanack+of+Naval+Ravikant&tag=mitroxdubai-21",
    coverTone: "bronze",
    accentHex: "#E0C47A",
  },
];

export function isValidEmailOrPhone(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (emailRegex.test(trimmed)) return true;
  const digits = trimmed.replace(/[\s().-]/g, "");
  return /^\+?\d{7,16}$/.test(digits);
}

export function generateReferenceId(prefix: "MTX" | "VIP"): string {
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}-${rand}`;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function downloadGuideDocument(t: Translation, lang: LangCode, recipientName: string): void {
  const dir = lang === "AR" ? "rtl" : "ltr";
  const chaptersHtml = t.guide.chapters
    .map(
      (ch) => `
      <section class="chapter">
        <div class="day">${escapeHtml(ch.day)}</div>
        <h2>${escapeHtml(ch.title)}</h2>
        <p>${escapeHtml(ch.summary)}</p>
        <ul>
          ${ch.checklist.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      </section>`,
    )
    .join("");

  const html = `<!doctype html>
<html lang="${lang.toLowerCase()}" dir="${dir}">
<head>
<meta charset="utf-8" />
<title>MITROX Business Dubai — ${escapeHtml(t.guide.guideTitle)}</title>
<style>
  body { font-family: Georgia, serif; background: #0B0B0D; color: #F4F0E6; max-width: 760px; margin: 0 auto; padding: 48px 32px; line-height: 1.65; }
  .brand { color: #D4AF37; font-size: 13px; letter-spacing: 0.2em; border-bottom: 1px solid rgba(212,175,55,0.35); padding-bottom: 16px; margin-bottom: 32px; }
  h1 { font-size: 32px; font-weight: 600; line-height: 1.25; margin: 0 0 16px; color: #F8F5EE; }
  .subtitle { font-family: sans-serif; color: #C2B9A7; font-size: 15px; margin-bottom: 24px; }
  .prepared { font-family: sans-serif; font-size: 13px; color: #D4AF37; margin-bottom: 36px; }
  .chapter { border-top: 1px solid rgba(212,175,55,0.22); padding: 24px 0; }
  .day { font-family: monospace; color: #D4AF37; font-size: 12px; margin-bottom: 6px; }
  h2 { font-size: 22px; margin: 0 0 10px; color: #F5F2EB; }
  p, li { font-family: sans-serif; color: #D7D0C2; font-size: 14px; }
  ul { padding-inline-start: 20px; }
  li { margin-bottom: 6px; }
  footer { border-top: 1px solid rgba(212,175,55,0.22); margin-top: 36px; padding-top: 20px; font-family: sans-serif; font-size: 12px; color: #9A9180; }
  @media print { body { background: #fff; color: #111; } h1, h2, p, li { color: #111; } .brand, .day, .prepared { color: #8A6B16; } }
</style>
</head>
<body>
  <div class="brand">MITROX BUSINESS DUBAI — EXECUTIVE DOSSIER</div>
  <h1>${escapeHtml(t.guide.guideTitle)}</h1>
  <p class="subtitle">${escapeHtml(t.guide.guideSubtitle)}</p>
  ${recipientName ? `<p class="prepared">${escapeHtml(recipientName)}</p>` : ""}
  ${chaptersHtml}
  <footer>
    <p>${escapeHtml(t.footer.disclaimer)}</p>
    <p>MITROX Business Dubai · https://mitrox-portal.vercel.app</p>
  </footer>
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `MITROX-Dubai-VIP-Guide-${lang}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
