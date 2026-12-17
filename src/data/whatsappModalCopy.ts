import type { LangCode } from "../types";

export interface WhatsappModalCopy {
  kicker: string;
  title: string;
  body: string;
  priorityNote: string;
  capabilities: [string, string, string, string];
  openAdvisorCta: string;
  callbackCta: string;
  closeLabel: string;
}

export const WHATSAPP_MODAL_COPY: Record<LangCode, WhatsappModalCopy> = {
  DE: {
    kicker: "VIP Concierge Desk · Dubai",
    title: "Herr Mitrox befindet sich im Termin",
    body: "Vielen Dank für Ihre direkte Anfrage. Herr Mitrox befindet sich derzeit in einem vertraulichen Executive-Meeting. Ihre VIP-Anfrage wird selbstverständlich priorisiert behandelt — in der Zwischenzeit steht Ihnen unser mehrsprachiger „VIP Advisor“ KI-Assistent sofort für individuelle Angebote, Yachten, Supercars oder Ihre Firmengründung in Dubai zur Verfügung.",
    priorityNote: "Priorisierte VIP-Bearbeitung · Direktleitung",
    capabilities: ["Angebote & Kosten", "Private Yachten", "Exotic Supercars", "Firmengründung & Visa"],
    openAdvisorCta: "VIP Advisor sofort öffnen",
    callbackCta: "Priorisierte Anfrage hinterlassen",
    closeLabel: "Schließen",
  },
  EN: {
    kicker: "VIP Concierge Desk · Dubai",
    title: "Mr. Mitrox Is Currently in a Meeting",
    body: "Thank you for reaching out directly. Mr. Mitrox is currently attending an executive business meeting. Please be assured that your VIP inquiry is prioritized — in the meantime, our multilingual “VIP Advisor” AI assistant is ready immediately to assist you with bespoke quotes, private yachts, exotic cars, or company setup in Dubai.",
    priorityNote: "Priority VIP Handling · Executive Desk",
    capabilities: ["Bespoke Quotes", "Private Yachts", "Exotic Cars", "Company Setup & Visa"],
    openAdvisorCta: "Open VIP Advisor Now",
    callbackCta: "Leave a Priority Inquiry",
    closeLabel: "Close",
  },
  BHS: {
    kicker: "VIP Concierge Desk · Dubai",
    title: "Gospodin Mitrox je trenutno na sastanku",
    body: "Hvala Vam na direktnom javljanju. Gospodin Mitrox se trenutno nalazi na važnom poslovnom sastanku. Vaš VIP upit ima apsolutni prioritet — u međuvremenu, naš višejezični „VIP Advisor“ AI asistent stoji Vam odmah na raspolaganju za ponude, jahte, luksuzne automobile ili osnivanje firme u Dubaiju.",
    priorityNote: "Prioritetna VIP obrada · Direktna linija",
    capabilities: ["Ponude i troškovi", "Privatne jahte", "Luksuzni automobili", "Osnivanje firme i vize"],
    openAdvisorCta: "Otvori VIP Advisor odmah",
    callbackCta: "Ostavi prioritetni upit",
    closeLabel: "Zatvori",
  },
  TR: {
    kicker: "VIP Concierge Masası · Dubai",
    title: "Sayın Mitrox Şu Anda Toplantıda",
    body: "Doğrudan iletişime geçtiğiniz için teşekkür ederiz. Sayın Mitrox şu anda üst düzey bir iş toplantısındadır. VIP talebinizin öncelikli olarak değerlendirildiğinden emin olabilirsiniz — bu süre zarfında çok dilli “VIP Advisor” yapay zeka asistanımız fiyat teklifleri, özel yatlar, lüks araçlar veya Dubai’de şirket kurulumu konusunda size hemen yardımcı olmaya hazırdır.",
    priorityNote: "Öncelikli VIP İşlem · Yönetici Hattı",
    capabilities: ["Özel Teklifler", "Özel Yatlar", "Lüks Araçlar", "Şirket Kurulumu & Vize"],
    openAdvisorCta: "VIP Advisor’ı Hemen Aç",
    callbackCta: "Öncelikli Talep Bırak",
    closeLabel: "Kapat",
  },
  ES: {
    kicker: "VIP Concierge Desk · Dubái",
    title: "El Sr. Mitrox está en una reunión ejecutiva",
    body: "Gracias por su contacto directo. El Sr. Mitrox se encuentra actualmente en una reunión de negocios ejecutiva. Su consulta VIP tiene máxima prioridad — mientras tanto, nuestro asistente de IA multilingüe “VIP Advisor” está listo de inmediato para ayudarle con cotizaciones, yates privados, autos de lujo o la creación de su empresa en Dubái.",
    priorityNote: "Atención VIP Prioritaria · Línea Ejecutiva",
    capabilities: ["Cotizaciones", "Yates Privados", "Autos de Lujo", "Creación de Empresas"],
    openAdvisorCta: "Abrir VIP Advisor ahora",
    callbackCta: "Dejar consulta prioritaria",
    closeLabel: "Cerrar",
  },
  AR: {
    kicker: "مكتب كونسيرج كبار الشخصيات · دبي",
    title: "السيد ميتروكس في اجتماع عمل تنفيذي حالياً",
    body: "شكراً لتواصلكم المباشر. يتواجد السيد ميتروكس حالياً في اجتماع عمل تنفيذي مهم. نؤكد لكم أن طلبكم يحظى بأولوية قصوى — وفي هذه الأثناء، مساعدنا الذكي متعدد اللغات «VIP Advisor» جاهز فوراً لمساعدتكم في عروض الأسعار، اليخوت الخاصة، السيارات الفاخرة، أو تأسيس الشركات في دبي.",
    priorityNote: "أولوية قصوى لطلبات كبار الشخصيات",
    capabilities: ["عروض الأسعار", "اليخوت الخاصة", "السيارات الفاخرة", "تأسيس الشركات والإقامة"],
    openAdvisorCta: "افتح VIP Advisor الآن",
    callbackCta: "اترك طلباً ذا أولوية",
    closeLabel: "إغلاق",
  },
  PL: {
    kicker: "VIP Concierge Desk · Dubaj",
    title: "Pan Mitrox jest obecnie na spotkaniu",
    body: "Dziękujemy za bezpośredni kontakt. Pan Mitrox uczestniczy obecnie w poufnym spotkaniu biznesowym. Zapewniamy, że Państwa zapytanie VIP ma najwyższy priorytet — tymczasem nasz wielojęzyczny asystent AI „VIP Advisor” jest natychmiast gotowy pomóc w zakresie wycen, prywatnych jachtów, luksusowych aut lub założenia firmy w Dubaju.",
    priorityNote: "Priorytetowa obsługa VIP · Linia wykonawcza",
    capabilities: ["Wyceny i oferty", "Prywatne jachty", "Luksusowe auta", "Założenie firmy i wizy"],
    openAdvisorCta: "Otwórz VIP Advisor teraz",
    callbackCta: "Zostaw priorytetowe zapytanie",
    closeLabel: "Zamknij",
  },
  RU: {
    kicker: "VIP Concierge Desk · Дубай",
    title: "Г-н Митрокс сейчас на деловой встрече",
    body: "Благодарим за прямое обращение. В данный момент г-н Митрокс находится на закрытой деловой встрече. Ваш VIP-запрос уже отмечен как приоритетный — а пока наш многоязычный ИИ-ассистент «VIP Advisor» готов немедленно помочь вам с расчётами, частными яхтами, суперкарами или открытием компании в Дубае.",
    priorityNote: "Приоритетная обработка VIP · Прямая линия",
    capabilities: ["Расчёты и предложения", "Частные яхты", "Люксовые авто", "Открытие компании"],
    openAdvisorCta: "Открыть VIP Advisor сейчас",
    callbackCta: "Оставить приоритетный запрос",
    closeLabel: "Закрыть",
  },
};
