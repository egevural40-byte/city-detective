export type LocaleCode = 'en' | 'tr' | 'es' | 'de' | 'fr' | 'ja' | 'ko' | 'pt';

export interface LocaleMeta {
  code: LocaleCode;
  name: string;
  nativeName: string;
  flagCode: string;
}

export interface LocalizedQuestionFields {
  prompt: string;
  clue: string;
  explanation: string;
  options?: string[];
}

export const SUPPORTED_LOCALES: LocaleMeta[] = [
  { code: 'en', name: 'English', nativeName: 'English', flagCode: 'US' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', flagCode: 'TR' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flagCode: 'ES' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flagCode: 'DE' },
  { code: 'fr', name: 'French', nativeName: 'Français', flagCode: 'FR' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', flagCode: 'JP' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', flagCode: 'KR' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', flagCode: 'BR' },
];
