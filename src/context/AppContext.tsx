import React, { createContext, useContext, useEffect, useState } from 'react';
import type { LocalizedText } from '../data/profile';

export type Lang = 'zh' | 'en';
export type Theme = 'light' | 'dark';

interface AppContextValue {
  lang: Lang;
  toggleLang: () => void;
  t: (text: LocalizedText | string) => string;
  theme: Theme;
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('deyif-lang');
      return saved === 'en' ? 'en' : 'zh';
    } catch {
      return 'zh';
    }
  });

  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem('deyif-theme');
      if (saved === 'light' || saved === 'dark') return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('deyif-lang', lang);
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title =
      lang === 'zh'
        ? '邓羽丰 · DEYIF — AI, Systems & Interactive Creations'
        : 'Yufeng Deng · DEYIF — AI, Systems & Interactive Creations';
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem('deyif-theme', theme);
    } catch {
      // ignore storage errors
    }
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleLang = () => setLang((prev) => (prev === 'zh' ? 'en' : 'zh'));
  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const t = (text: LocalizedText | string) => {
    if (typeof text === 'string') return text;
    return lang === 'zh' ? text.zh : text.en;
  };

  return (
    <AppContext.Provider value={{ lang, toggleLang, t, theme, toggleTheme }}>
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
