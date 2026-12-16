import React from 'react';
import { Globe, Moon, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PROFILE } from '../data/profile';

const NAV_ITEMS = [
  { id: 'about', label: { zh: '关于', en: 'About' } },
  { id: 'apps', label: { zh: '在线应用', en: 'Live Apps' } },
  { id: 'resume', label: { zh: '履历', en: 'Resume' } },
  { id: 'projects', label: { zh: '项目', en: 'Projects' } },
  { id: 'hobbies', label: { zh: '爱好', en: 'Hobbies' } },
  { id: 'writing', label: { zh: '随笔', en: 'Writing' } },
];

export const Navbar: React.FC = () => {
  const { lang, toggleLang, theme, toggleTheme, t } = useApp();

  return (
    <header className="sticky top-4 z-40 mx-auto max-w-6xl px-4">
      <nav className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200/80 bg-white/80 px-3.5 py-2.5 shadow-sm backdrop-blur-xl dark:border-zinc-800/80 dark:bg-zinc-900/80">
        <a
          href="#about"
          className="flex items-center gap-2.5 rounded-xl px-2 py-1 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800/70"
        >
          <img
            src={PROFILE.avatar}
            alt={t(PROFILE.name)}
            className="h-7 w-7 rounded-full object-cover ring-1 ring-zinc-300 dark:ring-zinc-700"
          />
          <span className="font-mono text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            DEYIF
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-xl px-3 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/80 dark:hover:text-zinc-100"
            >
              {t(item.label)}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle language"
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200/80 bg-zinc-50 px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition-all hover:border-emerald-500/50 hover:text-emerald-600 dark:border-zinc-700/80 dark:bg-zinc-800/70 dark:text-zinc-300 dark:hover:text-emerald-400"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{lang === 'zh' ? 'EN' : '中文'}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-50 text-zinc-700 transition-all hover:border-emerald-500/50 hover:text-emerald-600 dark:border-zinc-700/80 dark:bg-zinc-800/70 dark:text-zinc-300 dark:hover:text-emerald-400"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </nav>
    </header>
  );
};
