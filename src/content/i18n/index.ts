import type { Locale, Messages } from '@/lib/i18n-types';
import { enMessages } from './en';
import { idMessages } from './id';

const DICTIONARIES: Record<Locale, Messages> = {
  en: enMessages,
  id: idMessages,
};

export function getDictionary(locale: Locale): Messages {
  return DICTIONARIES[locale] ?? enMessages;
}
