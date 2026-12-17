import type { LangCode } from "../types";

export interface QuietLuxuryCopy {
  nav: {
    business: string;
    calculator: string;
    residences: string;
    supercars: string;
    guide: string;
  };
  emblem: {
    ariaLabel: string;
    yachts: string;
    supercars: string;
    villas: string;
    business: string;
  };
  hero: {
    imageAlt: string;
    pillarsLine: [string, string, string];
    consultBtn: string;
    whatsappBtn: string;
    whatsappGreeting: string;
  };
  privateOffice: {
    boardroomAlt: string;
    marbleAlt: string;
    skylineAlt: string;
    boardroomCaption: string;
    marbleTitle: string;
    marbleNote: string;
    skylineTitle: string;
    skylineNote: string;
    whatsappCta: string;
  };
  villas: {
    kicker: string;
    title: string;
    description: string;
    meta: string;
    imageAlt: string;
    cta: string;
    whatsappMessage: string;
  };
  yachts: {
    kicker: string;
    title: string;
    description: string;
    meta: string;
    imageAlt: string;
    cta: string;
    whatsappMessage: string;
  };
  showroom: {
    imageAlt: string;
    caption: string;
  };
  calculatorWhatsapp: string;
  modalExtra: {
    villaTitle: string;
    villaSubtitle: string;
    villaSummaryTitle: string;
    villaSummaryMeta: string;
    villaPurposeLabel: string;
    villaPurposes: [string, string, string];
    yachtTitle: string;
    yachtSubtitle: string;
    yachtSummaryTitle: string;
    yachtSummaryMeta: string;
    yachtDurationLabel: string;
    yachtDurations: [string, string, string];
    sendWhatsapp: string;
    directWhatsappLabel: string;
    submitEstate: string;
    submitYacht: string;
    referralNote: string;
  };
  assistant: {
    subtitle: string;
    welcome: string;
    placeholder: string;
  };
  footerWhatsapp: string;
}

export const QUIET_LUXURY_COPY: Record<LangCode, QuietLuxuryCopy> = {
  DE: {
    nav: {
      business: "Business & Visa",
      residences: "Villas & Yachts",
      supercars: "Supercars",
      calculator: "Rechner",
      guide: "VIP Guide",
    },
    emblem: {
      ariaLabel: "MITROX VIP-Bereiche öffnen",
      yachts: "Yachts",
      supercars: "Supercars",
      villas: "Villas",
      business: "Business & Visa",
    },
    hero: {
      imageAlt:
        "MITROX Global VIP Showroom auf dunklem Marmor mit rotem Ferrari, schwarzem Rolls-Royce und weißem Lamborghini Urus",
      pillarsLine: ["Off-Market-Zugang", "Absolute Diskretion", "DIFC · Dubai"],
      consultBtn: "BERATUNG ANFRAGEN",
      whatsappBtn: "WHATSAPP",
      whatsappGreeting:
        "Guten Tag MITROX Business Dubai, ich interessiere mich für eine diskrete VIP-Beratung.",
    },
    privateOffice: {
      boardroomAlt: "Privater MITROX Konferenzraum aus dunklem Marmor mit Blick auf den Burj Khalifa",
      marbleAlt: "Architekturdetail aus schwarzem Marmor mit Goldadern und gebürstetem Messing",
      skylineAlt: "Gold beleuchtete Skyline von Downtown Dubai und DIFC mit Spiegelung im Wasser",
      boardroomCaption: "Private Advisory · DIFC & Downtown Dubai",
      marbleTitle: "Ruhe, Struktur & Substanz",
      marbleNote: "Ein persönlicher Ansprechpartner für Firmengründung, Residency und diskrete Mandate.",
      skylineTitle: "DIFC & Emirate",
      skylineNote: "Direkte Anbindung an geprüfte Behörden, Banken und Off-Market-Partner.",
      whatsappCta: "Direkt via WhatsApp schreiben",
    },
    villas: {
      kicker: "01 · Off-Market Immobilien",
      title: "Waterfront Villas & Residenzen",
      description:
        "Diskreter Zugang zu architektonischen Villen und Penthouses in Dubai — für private Aufenthalte, strategische Investments oder das 10-Jahres-Golden-Visa über geprüfte Partner.",
      meta: "Palm Jumeirah · Jumeirah Bay · Emirates Hills",
      imageAlt: "Schwarze Luxusvilla direkt am Wasser mit Infinity-Pool und Blick auf die Dubai Skyline",
      cta: "Villa diskret anfragen",
      whatsappMessage:
        "Guten Tag MITROX Dubai, ich interessiere mich für diskrete Off-Market Villas / Residenzen in Dubai.",
    },
    yachts: {
      kicker: "02 · Privater Yacht-Charter",
      title: "Superyachts & Dubai Harbour",
      description:
        "Maßgeschneiderte Superyacht-Charter mit erfahrener Crew für Sunset-Cruises, vertrauliche Business-Treffen oder mehrtägige Ausfahrten — vermittelt über ausgewählte Partnerflotten.",
      meta: "Dubai Harbour · Palm Marina · Crew & Catering",
      imageAlt: "Mattschwarze Superyacht mit goldener Konturbeleuchtung vor der Skyline von Dubai",
      cta: "Yacht-Charter anfragen",
      whatsappMessage:
        "Guten Tag MITROX Dubai, ich möchte einen privaten Superyacht-Charter in Dubai anfragen.",
    },
    showroom: {
      imageAlt: "MITROX Global VIP Partner-Showroom mit Ferrari, Rolls-Royce und Lamborghini Urus",
      caption: "Geprüftes Partnernetzwerk · Kein Eigenbestand · Übergabe in ganz Dubai",
    },
    calculatorWhatsapp: "Kalkulation per WhatsApp senden",
    modalExtra: {
      villaTitle: "Diskrete Villa-Anfrage",
      villaSubtitle: "Wir prüfen passende Off-Market-Residenzen über unsere geprüften Dubai-Partner.",
      villaSummaryTitle: "Off-Market Villas & Residenzen",
      villaSummaryMeta: "Palm Jumeirah · Jumeirah Bay · Emirates Hills",
      villaPurposeLabel: "Art der Anfrage",
      villaPurposes: ["Kauf / Investment (Golden Visa)", "Privater VIP-Aufenthalt", "Langzeitmiete"],
      yachtTitle: "Private Yacht-Anfrage",
      yachtSubtitle: "Wir koordinieren Live-Verfügbarkeit und Crew direkt über ausgewählte Partner.",
      yachtSummaryTitle: "Superyachts & Private Charter",
      yachtSummaryMeta: "Dubai Harbour · Palm Marina · Individuelle Crew",
      yachtDurationLabel: "Gewünschte Dauer",
      yachtDurations: ["Halbtag / Sunset (4 Std.)", "Ganztag (8 Std.)", "Mehrtägig / Event"],
      sendWhatsapp: "Direkt via WhatsApp senden",
      directWhatsappLabel: "Direktkontakt",
      submitEstate: "Diskrete Auswahl anfragen",
      submitYacht: "Verfügbarkeit anfragen",
      referralNote: "Reine Concierge-Vermittlung über geprüfte Partner — kein Eigenbestand.",
    },
    assistant: {
      subtitle: "24/7 Polyglot Concierge · Jede Sprache",
      welcome:
        "Willkommen bei MITROX Business Dubai. Schreiben oder sprechen Sie in beliebiger Sprache (Deutsch, BHS, Englisch, Arabisch, Hebräisch, Türkisch, Russisch u. v. m.) — ich helfe zu Firmengründung, Visa, Villen, Yachten und Supercars.",
      placeholder: "In beliebiger Sprache fragen...",
    },
    footerWhatsapp: "WhatsApp Direkt",
  },

  EN: {
    nav: {
      business: "Business & Visa",
      residences: "Villas & Yachts",
      supercars: "Supercars",
      calculator: "Calculator",
      guide: "VIP Guide",
    },
    emblem: {
      ariaLabel: "Open MITROX VIP services",
      yachts: "Yachts",
      supercars: "Supercars",
      villas: "Villas",
      business: "Business & Visa",
    },
    hero: {
      imageAlt:
        "MITROX Global VIP dark-marble showroom with red Ferrari, black Rolls-Royce, and white Lamborghini Urus",
      pillarsLine: ["Off-Market Access", "Absolute Discretion", "DIFC · Dubai"],
      consultBtn: "REQUEST CONSULTATION",
      whatsappBtn: "WHATSAPP",
      whatsappGreeting:
        "Hello MITROX Business Dubai, I would like to arrange a discreet VIP consultation.",
    },
    privateOffice: {
      boardroomAlt: "Private MITROX dark-marble executive boardroom overlooking the Burj Khalifa",
      marbleAlt: "Architectural detail of black gold-veined marble framed in brushed brass",
      skylineAlt: "Golden-lit Downtown Dubai and DIFC skyline reflected in calm water",
      boardroomCaption: "Private Advisory · DIFC & Downtown Dubai",
      marbleTitle: "Quiet Precision",
      marbleNote: "One dedicated point of contact for company formation, residency, and private mandates.",
      skylineTitle: "DIFC & Emirates",
      skylineNote: "Direct coordination with vetted authorities, banks, and off-market partners.",
      whatsappCta: "Message directly on WhatsApp",
    },
    villas: {
      kicker: "01 · Off-Market Real Estate",
      title: "Waterfront Villas & Residences",
      description:
        "Discreet access to architectural waterfront villas and penthouses across Dubai — for private stays, acquisitions, or 10-year Golden Visa eligibility through vetted brokerage partners.",
      meta: "Palm Jumeirah · Jumeirah Bay · Emirates Hills",
      imageAlt: "Cantilevered black-marble waterfront villa with infinity pool overlooking the Dubai skyline",
      cta: "Inquire About Villas",
      whatsappMessage:
        "Hello MITROX Dubai, I would like to inquire discreetly about off-market villas in Dubai.",
    },
    yachts: {
      kicker: "02 · Private Yacht Charter",
      title: "Superyachts & Dubai Harbour",
      description:
        "Bespoke crewed superyacht charters for sunset cruises, private executive meetings, or multi-day voyages — arranged exclusively through vetted partner fleets.",
      meta: "Dubai Harbour · Palm Marina · Crew & Catering",
      imageAlt: "Matte-black superyacht with warm golden contour lighting cruising past the Dubai skyline",
      cta: "Inquire About Yachts",
      whatsappMessage:
        "Hello MITROX Dubai, I would like to inquire about a private superyacht charter in Dubai.",
    },
    showroom: {
      imageAlt: "MITROX Global VIP partner showroom featuring Ferrari, Rolls-Royce, and Lamborghini Urus",
      caption: "Vetted Partner Network · Zero Direct Inventory · Delivery Across Dubai",
    },
    calculatorWhatsapp: "Send estimate via WhatsApp",
    modalExtra: {
      villaTitle: "Discreet Villa Inquiry",
      villaSubtitle: "We source curated off-market residences through vetted Dubai partners.",
      villaSummaryTitle: "Off-Market Villas & Residences",
      villaSummaryMeta: "Palm Jumeirah · Jumeirah Bay · Emirates Hills",
      villaPurposeLabel: "Inquiry type",
      villaPurposes: ["Acquisition / Golden Visa", "Private VIP Stay", "Long-Term Lease"],
      yachtTitle: "Private Yacht Inquiry",
      yachtSubtitle: "We verify live availability and crew directly with vetted partner fleets.",
      yachtSummaryTitle: "Superyachts & Private Charter",
      yachtSummaryMeta: "Dubai Harbour · Palm Marina · Dedicated Crew",
      yachtDurationLabel: "Preferred duration",
      yachtDurations: ["Half Day / Sunset (4h)", "Full Day (8h)", "Multi-Day / Private Event"],
      sendWhatsapp: "Send directly via WhatsApp",
      directWhatsappLabel: "Direct desk",
      submitEstate: "Request Private Selection",
      submitYacht: "Check Charter Availability",
      referralNote: "Pure concierge referral via vetted partners — zero direct inventory.",
    },
    assistant: {
      subtitle: "24/7 Polyglot Concierge · Any Language",
      welcome:
        "Welcome to MITROX Business Dubai. Write or speak in any language (English, German, BHS, Arabic, Hebrew, Turkish, Russian, and more) — I can assist with company setup, visas, villas, yachts, and supercars.",
      placeholder: "Ask in any language...",
    },
    footerWhatsapp: "Direct WhatsApp",
  },

  BHS: {
    nav: {
      business: "Biznis i Vize",
      residences: "Vile i Jahte",
      supercars: "Supercars",
      calculator: "Kalkulator",
      guide: "VIP Vodič",
    },
    emblem: {
      ariaLabel: "Otvori MITROX VIP usluge",
      yachts: "Yachts",
      supercars: "Supercars",
      villas: "Villas",
      business: "Business & Visa",
    },
    hero: {
      imageAlt: "MITROX Global VIP tamnomramorni showroom s crvenim Ferrarijem, crnim Rolls-Royceom i bijelim Urusom",
      pillarsLine: ["Off-Market Pristup", "Potpuna Diskrecija", "DIFC · Dubai"],
      consultBtn: "ZATRAŽI SAVJETOVANJE",
      whatsappBtn: "WHATSAPP",
      whatsappGreeting: "Pozdrav MITROX Business Dubai, želim zakazati diskretno VIP savjetovanje.",
    },
    privateOffice: {
      boardroomAlt: "Privatna MITROX sala za sastanke od tamnog mramora s pogledom na Burj Khalifu",
      marbleAlt: "Arhitektonski detalj crnog mramora sa zlatnim žilama i brušenim mesingom",
      skylineAlt: "Zlatno osvijetljena panorama Downtown Dubaija i DIFC-a",
      boardroomCaption: "Privatno savjetovanje · DIFC i Downtown Dubai",
      marbleTitle: "Mir, Struktura i Suština",
      marbleNote: "Jedna kontakt osoba za osnivanje firme, boravišnu vizu i privatne mandate.",
      skylineTitle: "DIFC i Emirati",
      skylineNote: "Direktna saradnja s provjerenim institucijama, bankama i off-market partnerima.",
      whatsappCta: "Pišite direktno na WhatsApp",
    },
    villas: {
      kicker: "01 · Off-Market Nekretnine",
      title: "Vile uz More i Rezidencije",
      description:
        "Diskretan pristup luksuznim vilama i penthousima u Dubaiju — za privatni boravak, kupovinu ili 10-godišnju Golden vizu putem provjerenih partnera.",
      meta: "Palm Jumeirah · Jumeirah Bay · Emirates Hills",
      imageAlt: "Crna luksuzna vila uz vodu s infinity bazenom i pogledom na Dubai",
      cta: "Upit za vilu",
      whatsappMessage: "Pozdrav MITROX Dubai, zanimaju me off-market vile i rezidencije u Dubaiju.",
    },
    yachts: {
      kicker: "02 · Privatni Najam Jahti",
      title: "Superjahte i Dubai Harbour",
      description:
        "Privatni charter superjahti s posadom za zalaske sunca, poslovne sastanke ili višednevna krstarenja — putem odabranih partnerskih flota.",
      meta: "Dubai Harbour · Palm Marina · Posada i catering",
      imageAlt: "Mat crna superjahta sa zlatnim osvjetljenjem ispred panorame Dubaija",
      cta: "Upit za jahtu",
      whatsappMessage: "Pozdrav MITROX Dubai, želim provjeriti dostupnost privatnog chartera jahte.",
    },
    showroom: {
      imageAlt: "MITROX Global VIP partnerski showroom",
      caption: "Provjerena partnerska mreža · Bez vlastite flote · Dostava širom Dubaija",
    },
    calculatorWhatsapp: "Pošalji procjenu na WhatsApp",
    modalExtra: {
      villaTitle: "Diskretan upit za vilu",
      villaSubtitle: "Provjeravamo odabrane off-market rezidencije kod naših partnera u Dubaiju.",
      villaSummaryTitle: "Off-Market Vile i Rezidencije",
      villaSummaryMeta: "Palm Jumeirah · Jumeirah Bay · Emirates Hills",
      villaPurposeLabel: "Vrsta upita",
      villaPurposes: ["Kupovina / Golden Visa", "Privatni VIP boravak", "Dugoročni najam"],
      yachtTitle: "Upit za privatnu jahtu",
      yachtSubtitle: "Provjeravamo dostupnost i posadu direktno kod provjerenih partnerskih flota.",
      yachtSummaryTitle: "Superjahte i Privatni Charter",
      yachtSummaryMeta: "Dubai Harbour · Palm Marina · Posada",
      yachtDurationLabel: "Željeno trajanje",
      yachtDurations: ["Pola dana / Sunset (4h)", "Cijeli dan (8h)", "Više dana / Događaj"],
      sendWhatsapp: "Pošalji direktno na WhatsApp",
      directWhatsappLabel: "Direktna linija",
      submitEstate: "Zatraži privatni izbor",
      submitYacht: "Provjeri dostupnost",
      referralNote: "Čisto concierge posredovanje putem partnera — bez vlastitog inventara.",
    },
    assistant: {
      subtitle: "24/7 Polyglot Concierge · Bilo koji jezik",
      welcome:
        "Dobrodošli u MITROX Business Dubai. Pišite ili govorite na bilo kojem jeziku (BHS, njemački, engleski, arapski, hebrejski, turski, ruski i dr.) — tu sam za firme, vize, vile, jahte i superaute.",
      placeholder: "Pitajte na bilo kojem jeziku...",
    },
    footerWhatsapp: "Direktni WhatsApp",
  },

  TR: {
    nav: {
      business: "İş ve Vize",
      residences: "Villa ve Yat",
      supercars: "Supercars",
      calculator: "Hesaplayıcı",
      guide: "VIP Rehber",
    },
    emblem: {
      ariaLabel: "MITROX VIP hizmetlerini aç",
      yachts: "Yachts",
      supercars: "Supercars",
      villas: "Villas",
      business: "Business & Visa",
    },
    hero: {
      imageAlt: "MITROX Global VIP koyu mermer showroom",
      pillarsLine: ["Off-Market Erişim", "Tam Gizlilik", "DIFC · Dubai"],
      consultBtn: "DANIŞMANLIK TALEP ET",
      whatsappBtn: "WHATSAPP",
      whatsappGreeting: "Merhaba MITROX Business Dubai, gizli bir VIP danışmanlık almak istiyorum.",
    },
    privateOffice: {
      boardroomAlt: "Burj Khalifa manzaralı koyu mermer özel MITROX toplantı odası",
      marbleAlt: "Fırçalanmış pirinç çerçeveli siyah altın damarlı mermer detayı",
      skylineAlt: "Altın ışıklı Downtown Dubai ve DIFC silueti",
      boardroomCaption: "Özel Danışmanlık · DIFC ve Downtown Dubai",
      marbleTitle: "Sakin Hassasiyet",
      marbleNote: "Şirket kurulumu, oturum ve özel talepler için tek yetkili muhatap.",
      skylineTitle: "DIFC ve Emirlikler",
      skylineNote: "Onaylı otoriteler, bankalar ve off-market ortaklarla doğrudan koordinasyon.",
      whatsappCta: "WhatsApp’tan doğrudan yazın",
    },
    villas: {
      kicker: "01 · Off-Market Gayrimenkul",
      title: "Sahil Villaları ve Rezidanslar",
      description:
        "Dubai genelinde seçkin mimari villalara ve penthouse’lara gizli erişim — özel konaklama, satın alma veya 10 yıllık Golden Visa yatırımları için.",
      meta: "Palm Jumeirah · Jumeirah Bay · Emirates Hills",
      imageAlt: "Dubai siluetine bakan sonsuzluk havuzlu siyah mermer lüks villa",
      cta: "Villa için sor",
      whatsappMessage: "Merhaba MITROX Dubai, Dubai’deki off-market villalar hakkında bilgi almak istiyorum.",
    },
    yachts: {
      kicker: "02 · Özel Yat Kiralama",
      title: "Süperyatlar ve Dubai Harbour",
      description:
        "Gün batımı turları, özel iş toplantıları veya çok günlük rotalar için mürettebatlı süperyat kiralama — onaylı partner filolar üzerinden.",
      meta: "Dubai Harbour · Palm Marina · Mürettebat",
      imageAlt: "Dubai silueti önünde altın aydınlatmalı mat siyah süperyat",
      cta: "Yat için sor",
      whatsappMessage: "Merhaba MITROX Dubai, özel süperyat kiralama hakkında bilgi almak istiyorum.",
    },
    showroom: {
      imageAlt: "MITROX Global VIP partner showroom",
      caption: "Onaylı Partner Ağı · Sıfır Stok · Dubai Geneli Teslimat",
    },
    calculatorWhatsapp: "Tahmini WhatsApp ile gönder",
    modalExtra: {
      villaTitle: "Gizli Villa Talebi",
      villaSubtitle: "Onaylı Dubai ortaklarımız üzerinden seçkin off-market seçenekleri sunuyoruz.",
      villaSummaryTitle: "Off-Market Villalar ve Rezidanslar",
      villaSummaryMeta: "Palm Jumeirah · Jumeirah Bay · Emirates Hills",
      villaPurposeLabel: "Talep türü",
      villaPurposes: ["Satın Alma / Golden Visa", "Özel VIP Konaklama", "Uzun Dönem Kiralama"],
      yachtTitle: "Özel Yat Talebi",
      yachtSubtitle: "Onaylı partner filolarda canlı müsaitlik ve mürettebat kontrolü yapıyoruz.",
      yachtSummaryTitle: "Süperyat ve Özel Charter",
      yachtSummaryMeta: "Dubai Harbour · Palm Marina · Özel Mürettebat",
      yachtDurationLabel: "Tercih edilen süre",
      yachtDurations: ["Yarım Gün / Gün Batımı (4s)", "Tam Gün (8s)", "Çok Günlü / Etkinlik"],
      sendWhatsapp: "Doğrudan WhatsApp ile gönder",
      directWhatsappLabel: "Doğrudan hat",
      submitEstate: "Özel Seçki Talep Et",
      submitYacht: "Müsaitlik Kontrol Et",
      referralNote: "Sadece onaylı ortaklar üzerinden concierge yönlendirme — kendi stoğumuz yoktur.",
    },
    assistant: {
      subtitle: "7/24 Çok Dilli Concierge · Her Dil",
      welcome:
        "MITROX Business Dubai’ye hoş geldiniz. Herhangi bir dilde yazın veya konuşun (Türkçe, Almanca, İngilizce, Arapça, İbranice, BHS, Rusça vb.) — şirket, vize, villa, yat ve süper otomobillerde yardımcı olurum.",
      placeholder: "Herhangi bir dilde sorun...",
    },
    footerWhatsapp: "Doğrudan WhatsApp",
  },

  ES: {
    nav: {
      business: "Empresa y Visa",
      residences: "Villas y Yates",
      supercars: "Supercars",
      calculator: "Calculadora",
      guide: "Guía VIP",
    },
    emblem: {
      ariaLabel: "Abrir servicios VIP de MITROX",
      yachts: "Yachts",
      supercars: "Supercars",
      villas: "Villas",
      business: "Business & Visa",
    },
    hero: {
      imageAlt: "Showroom de mármol oscuro MITROX Global VIP",
      pillarsLine: ["Acceso Off-Market", "Absoluta Discreción", "DIFC · Dubái"],
      consultBtn: "SOLICITAR CONSULTA",
      whatsappBtn: "WHATSAPP",
      whatsappGreeting: "Hola MITROX Business Dubai, deseo coordinar una consulta VIP discreta.",
    },
    privateOffice: {
      boardroomAlt: "Sala ejecutiva privada de mármol oscuro con vista al Burj Khalifa",
      marbleAlt: "Detalle arquitectónico de mármol negro con vetas doradas y latón cepillado",
      skylineAlt: "Horizonte dorado de Downtown Dubái y DIFC",
      boardroomCaption: "Asesoría Privada · DIFC y Downtown Dubái",
      marbleTitle: "Precisión Silenciosa",
      marbleNote: "Un único contacto para creación de empresa, residencia y mandatos privados.",
      skylineTitle: "DIFC y Emiratos",
      skylineNote: "Coordinación directa con autoridades, bancos y socios off-market verificados.",
      whatsappCta: "Escribir directo por WhatsApp",
    },
    villas: {
      kicker: "01 · Inmobiliaria Off-Market",
      title: "Villas frente al Mar y Residencias",
      description:
        "Acceso discreto a villas arquitectónicas y áticos en Dubái — para estancias privadas, adquisiciones o elegibilidad Golden Visa mediante socios verificados.",
      meta: "Palm Jumeirah · Jumeirah Bay · Emirates Hills",
      imageAlt: "Villa de lujo de mármol negro frente al agua con piscina infinita y vista a Dubái",
      cta: "Consultar villas",
      whatsappMessage: "Hola MITROX Dubai, deseo consultar discretamente sobre villas off-market en Dubái.",
    },
    yachts: {
      kicker: "02 · Chárter Privado",
      title: "Superyates y Dubai Harbour",
      description:
        "Chárter de superyates con tripulación para puestas de sol, reuniones ejecutivas o travesías privadas — coordinados con flotas asociadas verificadas.",
      meta: "Dubai Harbour · Palm Marina · Tripulación",
      imageAlt: "Superyate negro mate con iluminación dorada frente al horizonte de Dubái",
      cta: "Consultar yates",
      whatsappMessage: "Hola MITROX Dubai, deseo consultar un chárter privado de superyate en Dubái.",
    },
    showroom: {
      imageAlt: "Showroom asociado MITROX Global VIP",
      caption: "Red de Socios Verificados · Sin Inventario Propio · Entrega en Dubái",
    },
    calculatorWhatsapp: "Enviar cálculo por WhatsApp",
    modalExtra: {
      villaTitle: "Consulta Discreta de Villa",
      villaSubtitle: "Seleccionamos residencias off-market mediante nuestros socios verificados.",
      villaSummaryTitle: "Villas Off-Market y Residencias",
      villaSummaryMeta: "Palm Jumeirah · Jumeirah Bay · Emirates Hills",
      villaPurposeLabel: "Tipo de consulta",
      villaPurposes: ["Compra / Golden Visa", "Estancia VIP Privada", "Alquiler Prolongado"],
      yachtTitle: "Consulta de Yate Privado",
      yachtSubtitle: "Verificamos disponibilidad y tripulación con flotas asociadas en Dubái.",
      yachtSummaryTitle: "Superyates y Chárter Privado",
      yachtSummaryMeta: "Dubai Harbour · Palm Marina · Tripulación",
      yachtDurationLabel: "Duración deseada",
      yachtDurations: ["Medio día / Atardecer (4h)", "Día completo (8h)", "Varios días / Evento"],
      sendWhatsapp: "Enviar directo por WhatsApp",
      directWhatsappLabel: "Línea directa",
      submitEstate: "Solicitar selección privada",
      submitYacht: "Consultar disponibilidad",
      referralNote: "Pura referencia concierge vía socios verificados — sin inventario propio.",
    },
    assistant: {
      subtitle: "Concierge Políglota 24/7 · Cualquier Idioma",
      welcome:
        "Bienvenido a MITROX Business Dubai. Escribe o habla en cualquier idioma (español, alemán, inglés, árabe, hebreo, turco, ruso y más) — te ayudo con empresas, visas, villas, yates y superdeportivos.",
      placeholder: "Pregunta en cualquier idioma...",
    },
    footerWhatsapp: "WhatsApp Directo",
  },

  AR: {
    nav: {
      business: "الأعمال والإقامة",
      residences: "الفلل واليخوت",
      supercars: "السيارات",
      calculator: "الحاسبة",
      guide: "الدليل VIP",
    },
    emblem: {
      ariaLabel: "فتح خدمات MITROX VIP",
      yachts: "اليخوت",
      supercars: "السيارات",
      villas: "الفلل",
      business: "الأعمال والإقامة",
    },
    hero: {
      imageAlt: "صالة عرض MITROX Global VIP من الرخام الداكن مع فيراري ورولز رويس ولامبورغيني أوروس",
      pillarsLine: ["وصول خارج السوق", "سرية تامة", "DIFC · دبي"],
      consultBtn: "اطلب استشارة",
      whatsappBtn: "واتساب",
      whatsappGreeting: "مرحباً MITROX Business Dubai، أود ترتيب استشارة VIP خاصة.",
    },
    privateOffice: {
      boardroomAlt: "قاعة اجتماعات خاصة من الرخام الداكن مطلة على برج خليفة",
      marbleAlt: "تفصيل معماري من الرخام الأسود المعرق بالذهب والنحاس المصقول",
      skylineAlt: "أفق وسط مدينة دبي ومركز دبي المالي العالمي بإضاءة ذهبية",
      boardroomCaption: "استشارات خاصة · DIFC ووسط مدينة دبي",
      marbleTitle: "دقة هادئة",
      marbleNote: "جهة اتصال واحدة لتأسيس الشركات والإقامات والتفويضات الخاصة.",
      skylineTitle: "DIFC والإمارات",
      skylineNote: "تنسيق مباشر مع الجهات والبنوك والشركاء المعتمدين خارج السوق.",
      whatsappCta: "تواصل مباشرة عبر واتساب",
    },
    villas: {
      kicker: "01 · عقارات خارج السوق",
      title: "الفلل البحرية والمساكن الخاصة",
      description:
        "وصول سري إلى أرقى الفلل المعمارية والبنتهاوس في دبي — للإقامة الخاصة أو التملك أو التأهل للإقامة الذهبية لمدة 10 سنوات عبر شركاء معتمدين.",
      meta: "نخلة جميرا · جميرا باي · تلال الإمارات",
      imageAlt: "فيلا فاخرة من الرخام الأسود على الواجهة المائية مع مسبح لا متناهي وإطلالة على دبي",
      cta: "استفسر عن الفلل",
      whatsappMessage: "مرحباً MITROX Dubai، أود الاستفسار بسرية عن الفلل خارج السوق في دبي.",
    },
    yachts: {
      kicker: "02 · تأجير اليخوت الخاصة",
      title: "اليخوت الفاخرة ودبي هاربر",
      description:
        "رحلات يخوت فاخرة بطاقم متكامل لجولات الغروب أو الاجتماعات التنفيذية الخاصة — تُنسق حصرياً عبر أساطيل شركاء معتمدين.",
      meta: "دبي هاربر · مرسى النخلة · طاقم وضيافة",
      imageAlt: "يخت فاخر أسود مطفي بإضاءة ذهبية أمام أفق دبي",
      cta: "استفسر عن اليخوت",
      whatsappMessage: "مرحباً MITROX Dubai، أود الاستفسار عن استئجار يخت فاخر خاص في دبي.",
    },
    showroom: {
      imageAlt: "صالة عرض شركاء MITROX Global VIP",
      caption: "شبكة شركاء معتمدة · دون مخزون مباشر · توصيل في جميع أنحاء دبي",
    },
    calculatorWhatsapp: "إرسال التقدير عبر واتساب",
    modalExtra: {
      villaTitle: "استفسار سري عن فيلا",
      villaSubtitle: "نبحث لك عن مساكن مختارة خارج السوق عبر شركائنا المعتمدين في دبي.",
      villaSummaryTitle: "فلل ومساكن خارج السوق",
      villaSummaryMeta: "نخلة جميرا · جميرا باي · تلال الإمارات",
      villaPurposeLabel: "نوع الطلب",
      villaPurposes: ["تملك / إقامة ذهبية", "إقامة VIP خاصة", "إيجار طويل الأمد"],
      yachtTitle: "استفسار عن يخت خاص",
      yachtSubtitle: "نتحقق من التوفر والطاقم مباشرة لدى شركاء الأساطيل في دبي.",
      yachtSummaryTitle: "اليخوت الفاخرة والتأجير الخاص",
      yachtSummaryMeta: "دبي هاربر · مرسى النخلة · طاقم خاص",
      yachtDurationLabel: "المدة المطلوبة",
      yachtDurations: ["نصف يوم / غروب (4 ساعات)", "يوم كامل (8 ساعات)", "عدة أيام / مناسبة"],
      sendWhatsapp: "إرسال مباشرة عبر واتساب",
      directWhatsappLabel: "خط مباشر",
      submitEstate: "اطلب مختارات خاصة",
      submitYacht: "تحقق من التوفر",
      referralNote: "إحالة كونسيرج عبر شركاء معتمدين — دون مخزون مباشر.",
    },
    assistant: {
      subtitle: "كونسيرج متعدد اللغات 24/7 · أي لغة",
      welcome:
        "أهلاً بك في MITROX Business Dubai. اكتب أو تحدث بأي لغة (العربية، الألمانية، الإنجليزية، العبرية، البوسنية، التركية، الروسية وغيرها) — أساعدك في الشركات والإقامات والفلل واليخوت والسيارات.",
      placeholder: "اسأل بأي لغة...",
    },
    footerWhatsapp: "واتساب مباشر",
  },

  PL: {
    nav: {
      business: "Biznes i Wizy",
      residences: "Wille i Jachty",
      supercars: "Supercars",
      calculator: "Kalkulator",
      guide: "Przewodnik VIP",
    },
    emblem: {
      ariaLabel: "Otwórz usługi MITROX VIP",
      yachts: "Yachts",
      supercars: "Supercars",
      villas: "Villas",
      business: "Business & Visa",
    },
    hero: {
      imageAlt: "Showroom MITROX Global VIP z ciemnego marmuru",
      pillarsLine: ["Dostęp Off-Market", "Pełna Dyskrecja", "DIFC · Dubaj"],
      consultBtn: "ZAMÓW KONSULTACJĘ",
      whatsappBtn: "WHATSAPP",
      whatsappGreeting: "Dzień dobry MITROX Business Dubai, chciałbym umówić dyskretną konsultację VIP.",
    },
    privateOffice: {
      boardroomAlt: "Prywatna sala konferencyjna z ciemnego marmuru z widokiem na Burj Khalifa",
      marbleAlt: "Architektoniczny detal czarnego marmuru ze złotym żyłkowaniem",
      skylineAlt: "Złota panorama Downtown Dubaj i DIFC",
      boardroomCaption: "Prywatne Doradztwo · DIFC i Downtown Dubaj",
      marbleTitle: "Cicha Precyzja",
      marbleNote: "Jeden opiekun do rejestracji firmy, rezydencji i prywatnych mandatów.",
      skylineTitle: "DIFC i Emiraty",
      skylineNote: "Bezpośrednia koordynacja z urzędami, bankami i partnerami off-market.",
      whatsappCta: "Napisz bezpośrednio na WhatsApp",
    },
    villas: {
      kicker: "01 · Nieruchomości Off-Market",
      title: "Wille nad Wodą i Rezydencje",
      description:
        "Dyskretny dostęp do willi i penthouse’ów w Dubaju — na prywatny pobyt, zakup lub inwestycję pod 10-letnią Golden Visa przez sprawdzonych partnerów.",
      meta: "Palm Jumeirah · Jumeirah Bay · Emirates Hills",
      imageAlt: "Czarna willa nad wodą z basenem infinity i widokiem na panoramę Dubaju",
      cta: "Zapytaj o willę",
      whatsappMessage: "Dzień dobry MITROX Dubai, interesują mnie wille off-market w Dubaju.",
    },
    yachts: {
      kicker: "02 · Prywatny Czarter Jachtów",
      title: "Superjachty i Dubai Harbour",
      description:
        "Czarter superjachtów z załogą na rejsy o zachodzie słońca, spotkania biznesowe i prywatne wyprawy — poprzez wyselekcjonowane floty partnerskie.",
      meta: "Dubai Harbour · Palm Marina · Załoga",
      imageAlt: "Matowoczarny superjacht ze złotym podświetleniem na tle Dubaju",
      cta: "Zapytaj o jacht",
      whatsappMessage: "Dzień dobry MITROX Dubai, chcę zapytać o prywatny czarter jachtu w Dubaju.",
    },
    showroom: {
      imageAlt: "Partnerski showroom MITROX Global VIP",
      caption: "Zweryfikowana sieć partnerów · Brak własnej floty · Dostawa w Dubaju",
    },
    calculatorWhatsapp: "Wyślij wycenę przez WhatsApp",
    modalExtra: {
      villaTitle: "Dyskretne zapytanie o willę",
      villaSubtitle: "Dobieramy rezydencje off-market poprzez naszych zweryfikowanych partnerów.",
      villaSummaryTitle: "Wille Off-Market i Rezydencje",
      villaSummaryMeta: "Palm Jumeirah · Jumeirah Bay · Emirates Hills",
      villaPurposeLabel: "Rodzaj zapytania",
      villaPurposes: ["Zakup / Golden Visa", "Prywatny pobyt VIP", "Najem długoterminowy"],
      yachtTitle: "Zapytanie o prywatny jacht",
      yachtSubtitle: "Weryfikujemy dostępność i załogę bezpośrednio u flot partnerskich.",
      yachtSummaryTitle: "Superjachty i Prywatny Czarter",
      yachtSummaryMeta: "Dubai Harbour · Palm Marina · Załoga",
      yachtDurationLabel: "Preferowany czas",
      yachtDurations: ["Pół dnia / Zachód (4h)", "Cały dzień (8h)", "Kilka dni / Wydarzenie"],
      sendWhatsapp: "Wyślij bezpośrednio na WhatsApp",
      directWhatsappLabel: "Linia bezpośrednia",
      submitEstate: "Poproś o prywatną selekcję",
      submitYacht: "Sprawdź dostępność",
      referralNote: "Czyste pośrednictwo concierge — brak własnego inwentarza.",
    },
    assistant: {
      subtitle: "Concierge Poliglota 24/7 · Dowolny Język",
      welcome:
        "Witamy w MITROX Business Dubai. Pisz lub mów w dowolnym języku (polski, niemiecki, angielski, arabski, hebrajski, turecki, rosyjski itd.) — pomogę w sprawach firm, wiz, willi, jachtów i superaut.",
      placeholder: "Zapytaj w dowolnym języku...",
    },
    footerWhatsapp: "Bezpośredni WhatsApp",
  },

  RU: {
    nav: {
      business: "Бизнес и Визы",
      residences: "Виллы и Яхты",
      supercars: "Суперкары",
      calculator: "Калькулятор",
      guide: "VIP Гайд",
    },
    emblem: {
      ariaLabel: "Открыть VIP-направления MITROX",
      yachts: "Yachts",
      supercars: "Supercars",
      villas: "Villas",
      business: "Business & Visa",
    },
    hero: {
      imageAlt: "Шоурум MITROX Global VIP из тёмного мрамора",
      pillarsLine: ["Доступ Off-Market", "Полная Дискретность", "DIFC · Дубай"],
      consultBtn: "ЗАПРОСИТЬ КОНСУЛЬТАЦИЮ",
      whatsappBtn: "WHATSAPP",
      whatsappGreeting: "Здравствуйте MITROX Business Dubai, хотел бы обсудить приватную VIP-консультацию.",
    },
    privateOffice: {
      boardroomAlt: "Приватная переговорная из тёмного мрамора с видом на Бурдж-Халифа",
      marbleAlt: "Архитектурная деталь из чёрного мрамора с золотыми прожилками и латуни",
      skylineAlt: "Золотая панорама Downtown Dubai и DIFC",
      boardroomCaption: "Частный офис · DIFC и Downtown Dubai",
      marbleTitle: "Тихая Точность",
      marbleNote: "Единый контакт для регистрации бизнеса, резидентства и частных поручений.",
      skylineTitle: "DIFC и Эмираты",
      skylineNote: "Прямая координация с проверенными органами, банками и off-market партнёрами.",
      whatsappCta: "Написать напрямую в WhatsApp",
    },
    villas: {
      kicker: "01 · Недвижимость Off-Market",
      title: "Виллы у Воды и Резиденции",
      description:
        "Закрытый доступ к архитектурным виллам и пентхаусам в Дубае — для приватного проживания, покупки или оформления 10-летней Golden Visa через проверенных партнёров.",
      meta: "Palm Jumeirah · Jumeirah Bay · Emirates Hills",
      imageAlt: "Чёрная роскошная вилла у воды с инфинити-бассейном и видом на Дубай",
      cta: "Запросить виллу",
      whatsappMessage: "Здравствуйте MITROX Dubai, интересуют закрытые виллы off-market в Дубае.",
    },
    yachts: {
      kicker: "02 · Частный Чартер Яхт",
      title: "Суперъяхты и Dubai Harbour",
      description:
        "Аренда суперъяхт с экипажем для прогулок на закате, закрытых деловых встреч и многодневных маршрутов — через отобранные партнёрские флоты.",
      meta: "Dubai Harbour · Palm Marina · Экипаж",
      imageAlt: "Матово-чёрная суперъяхта с золотой подсветкой на фоне панорамы Дубая",
      cta: "Запросить яхту",
      whatsappMessage: "Здравствуйте MITROX Dubai, хочу запросить частный чартер суперъяхты в Дубае.",
    },
    showroom: {
      imageAlt: "Партнёрский шоурум MITROX Global VIP",
      caption: "Проверенная партнёрская сеть · Без собственного парка · Подача по Дубаю",
    },
    calculatorWhatsapp: "Отправить расчёт в WhatsApp",
    modalExtra: {
      villaTitle: "Конфиденциальный запрос виллы",
      villaSubtitle: "Подбираем резиденции off-market через проверенных партнёров в Дубае.",
      villaSummaryTitle: "Виллы Off-Market и Резиденции",
      villaSummaryMeta: "Palm Jumeirah · Jumeirah Bay · Emirates Hills",
      villaPurposeLabel: "Формат запроса",
      villaPurposes: ["Покупка / Golden Visa", "Частное VIP-проживание", "Долгосрочная аренда"],
      yachtTitle: "Запрос частной яхты",
      yachtSubtitle: "Проверяем наличие и экипаж напрямую у партнёрских флотов.",
      yachtSummaryTitle: "Суперъяхты и Частный Чартер",
      yachtSummaryMeta: "Dubai Harbour · Palm Marina · Экипаж",
      yachtDurationLabel: "Желаемая длительность",
      yachtDurations: ["Полдня / Закат (4 ч)", "Полный день (8 ч)", "Несколько дней / Событие"],
      sendWhatsapp: "Отправить в WhatsApp",
      directWhatsappLabel: "Прямая линия",
      submitEstate: "Запросить подборку",
      submitYacht: "Проверить наличие",
      referralNote: "Чистый консьерж-реферал через проверенных партнёров — без собственного парка.",
    },
    assistant: {
      subtitle: "Полиглот-консьерж 24/7 · Любой язык",
      welcome:
        "Добро пожаловать в MITROX Business Dubai. Пишите или говорите на любом языке (русский, немецкий, английский, арабский, иврит, турецкий, BHS и др.) — помогу с бизнесом, визами, виллами, яхтами и суперкарами.",
      placeholder: "Спросите на любом языке...",
    },
    footerWhatsapp: "Прямой WhatsApp",
  },
};
