import type { LangCode, LanguageOption, Translation } from "../types";
import { TRANSLATIONS_PART_1 } from "./translationsPart1";
import { TRANSLATIONS_PART_2 } from "./translationsPart2";

export const LANGUAGES: LanguageOption[] = [
  { code: "DE", label: "DE", nativeName: "Deutsch", dir: "ltr" },
  { code: "BHS", label: "BHS", nativeName: "Bosanski / Hrvatski / Srpski", dir: "ltr" },
  { code: "TR", label: "TR", nativeName: "Türkçe", dir: "ltr" },
  { code: "EN", label: "EN", nativeName: "English", dir: "ltr" },
  { code: "ES", label: "ES", nativeName: "Español", dir: "ltr" },
  { code: "AR", label: "AR", nativeName: "العربية", dir: "rtl" },
  { code: "PL", label: "PL", nativeName: "Polski", dir: "ltr" },
  { code: "RU", label: "RU", nativeName: "Русский", dir: "ltr" },
];

export const TRANSLATIONS: Record<LangCode, Translation> = {
  ...TRANSLATIONS_PART_1,
  ...TRANSLATIONS_PART_2,
};
