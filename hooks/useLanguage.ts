import { useCallback, useEffect, useState } from 'react';
import type { Language, LocalizedText } from '../types/portfolio';

const STORAGE_KEY = 'phil-language';

function readInitialLanguage(): Language {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'vi';
  } catch {
    return 'vi';
  }
}

export function useLanguage() {
  const [language, setLanguage] = useState<Language>(readInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => {
      const next: Language = prev === 'vi' ? 'en' : 'vi';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage restrictions.
      }
      return next;
    });
  }, []);

  const t = useCallback(
    ([en, vi]: LocalizedText): string => (language === 'vi' ? vi : en),
    [language],
  );

  return { language, toggleLanguage, t };
}

