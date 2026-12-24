import uiData from '../data/locales/ui.json';
import { LocaleCode, SUPPORTED_LOCALES, LocalizedQuestionFields } from '../types/i18n';

export function detectBrowserLocale(): LocaleCode {
  const lang = navigator.language.slice(0, 2) as LocaleCode;
  return SUPPORTED_LOCALES.some(l => l.code === lang) ? lang : 'en';
}

export function t(locale: LocaleCode, key: string, params?: Record<string, string | number>): string {
  const data = uiData as Record<string, Record<string, string>>;
  const translation = data[locale]?.[key] || data['en']?.[key] || key;

  if (!params) return translation;

  return Object.entries(params).reduce((acc, [k, v]) => acc.replace(`{${k}}`, String(v)), translation);
}

export async function loadLocalizedQuestions(locale: LocaleCode): Promise<Record<string, LocalizedQuestionFields>> {
  if (locale === 'en') return {}; // English is base, handled differently in engine

  const modules = import.meta.glob('../data/locales/questions_*.json');
  const globKey = `../data/locales/questions_${locale}.json`;

  if (!(globKey in modules)) {
    return {};
  }

  try {
    const mod = await (modules[globKey] as any)();
    return mod.default || {};
  } catch (e) {
    console.warn(`Failed to load locale pack for ${locale}:`, e);
    return {};
  }
}
