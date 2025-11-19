import { useLanguage } from './useLanguage';
import en from '../locales/en';
import de from '../locales/de';

const translations = {
  en,
  de,
};

// Helper function to resolve nested keys. e.g., "a.b.c"
const resolve = (path: string, obj: any): any => {
  return path.split('.').reduce((prev, curr) => {
    return prev ? prev[curr] : undefined;
  }, obj);
};

export const useTranslate = () => {
  const { language } = useLanguage();
  
  const t = (key: string): string => {
    const translation = resolve(key, translations[language]);
    // IMPORTANT: Prevent crash if key resolves to an object instead of a string
    if (typeof translation === 'string') {
      return translation;
    }
    return key;
  };

  const t_obj = <T,>(key: string): T | null => {
    const result = resolve(key, translations[language]);
    return result ? (result as T) : null;
  }

  return { t, t_obj };
};