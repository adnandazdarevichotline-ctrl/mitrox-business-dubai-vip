export type LangCode = "DE" | "BHS" | "TR" | "EN" | "ES" | "AR" | "PL" | "RU";

export interface LanguageOption {
  code: LangCode;
  label: string;
  nativeName: string;
  dir: "ltr" | "rtl";
}

export type ActivityId =
  | "consulting"
  | "ecommerce"
  | "tech"
  | "marketing"
  | "realestate"
  | "holding";

export type ZoneType = "freezone" | "mainland";

export interface CalculatorState {
  activity: ActivityId;
  zone: ZoneType;
  visas: number;
  express: boolean;
  bankingSupport: boolean;
}

export interface CostBreakdown {
  licenseEur: number;
  establishmentEur: number;
  visasEur: number;
  expressEur: number;
  bankingEur: number;
  totalEur: number;
  totalAed: number;
  annualRenewalEur: number;
  annualRenewalAed: number;
}

export type VehicleCategory = "all" | "suv" | "supercar" | "chauffeur";

export interface Vehicle {
  id: string;
  name: string;
  brand: string;
  category: Exclude<VehicleCategory, "all">;
  secondaryCategory?: Exclude<VehicleCategory, "all">;
  image: string;
  power: string;
  seats: string;
  dailyAed: number;
  dailyEur: number;
}

export interface BookItem {
  id: string;
  title: string;
  author: string;
  year: string;
  spineLabel: string;
  affiliateUrl: string;
  coverTone: "obsidian" | "espresso" | "charcoal" | "bronze";
  accentHex: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: number;
}

export interface GuideChapter {
  day: string;
  title: string;
  summary: string;
  checklist: string[];
}

export interface Translation {
  metaTitle: string;
  nav: {
    calculator: string;
    guide: string;
    cars: string;
    advisory: string;
    backToPortal: string;
    selectLanguage: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    metrics: Array<{ value: string; label: string; detail: string }>;
  };
  pillars: {
    kicker: string;
    title: string;
    items: Array<{ number: string; title: string; description: string; detail: string }>;
  };
  calculator: {
    kicker: string;
    title: string;
    subtitle: string;
    steps: [string, string, string];
    step1Title: string;
    step1Hint: string;
    step2Title: string;
    step2Hint: string;
    step3Title: string;
    step3Hint: string;
    next: string;
    back: string;
    activities: Record<ActivityId, { name: string; note: string }>;
    zones: {
      freezone: {
        name: string;
        tagline: string;
        points: string[];
      };
      mainland: {
        name: string;
        tagline: string;
        points: string[];
      };
    };
    visaLabel: string;
    visaZero: string;
    visaUnit: string;
    addonsTitle: string;
    expressLabel: string;
    expressDesc: string;
    bankingLabel: string;
    bankingDesc: string;
    summaryTitle: string;
    summarySubtitle: string;
    selectedActivity: string;
    selectedZone: string;
    selectedVisas: string;
    lineLicense: string;
    lineEstablishment: string;
    lineVisas: string;
    lineExpress: string;
    lineBanking: string;
    estimatedTotal: string;
    annualRenewal: string;
    disclaimer: string;
    cta: string;
  };
  guide: {
    kicker: string;
    title: string;
    guideTitle: string;
    guideSubtitle: string;
    previewCta: string;
    readFullCta: string;
    downloadCta: string;
    coverAlt: string;
    chapters: GuideChapter[];
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    submitCta: string;
    consentNote: string;
    errorName: string;
    errorContact: string;
    unlockedTitle: string;
    unlockedBody: string;
    previewNotice: string;
    previewUnlockCta: string;
    close: string;
    booksKicker: string;
    booksTitle: string;
    booksDisclosure: string;
    bookCta: string;
    bookTakeaways: Record<string, { focus: string; note: string }>;
  };
  cars: {
    kicker: string;
    title: string;
    subtitle: string;
    modelNotice: string;
    filters: Record<VehicleCategory, string>;
    fromLabel: string;
    perDay: string;
    cta: string;
    specsByVehicle: Record<string, { mode: string; note: string }>;
  };
  modals: {
    consultTitle: string;
    consultSubtitle: string;
    carTitle: string;
    carSubtitle: string;
    carModelNote: string;
    summaryHeading: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    datesLabel: string;
    datesPlaceholder: string;
    serviceLabel: string;
    services: {
      selfDrive: string;
      chauffeur: string;
      longTerm: string;
      sourcing: string;
    };
    deliveryLabel: string;
    deliveries: {
      dxb: string;
      hotel: string;
      downtown: string;
      palm: string;
    };
    notesLabel: string;
    notesPlaceholder: string;
    submitConsult: string;
    submitCar: string;
    successTitle: string;
    successBodyConsult: string;
    successBodyCar: string;
    referenceLabel: string;
    copyBrief: string;
    copied: string;
    done: string;
    errorName: string;
    errorContact: string;
  };
  assistant: {
    buttonLabel: string;
    title: string;
    subtitle: string;
    readAloudOn: string;
    readAloudOff: string;
    closeLabel: string;
    welcome: string;
    placeholder: string;
    sendLabel: string;
    micStart: string;
    micStop: string;
    recording: string;
    transcribing: string;
    thinking: string;
    playMessage: string;
    stopMessage: string;
    loadingAudio: string;
    micDenied: string;
    micUnsupported: string;
    starters: [string, string, string];
  };
  footer: {
    brand: string;
    tagline: string;
    navigation: string;
    portal: string;
    portalLink: string;
    disclaimer: string;
    copyright: string;
  };
}
