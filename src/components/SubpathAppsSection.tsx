import React from 'react';
import { ArrowUpRight, Gamepad2, Globe, History, Layers } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SUBPATH_APPS } from '../data/subpathApps';
import { BentoCard } from './BentoCard';

const ACCENT_STYLES = {
  emerald:
    'border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-transparent to-teal-500/10',
  amber:
    'border-amber-500/30 bg-gradient-to-br from-amber-500/10 via-transparent to-orange-500/10',
  indigo:
    'border-indigo-500/30 bg-gradient-to-br from-indigo-500/10 via-transparent to-sky-500/10',
  rose: 'border-rose-500/30 bg-gradient-to-br from-rose-500/10 via-transparent to-pink-500/10',
};

export const SubpathAppsSection: React.FC = () => {
  const { t } = useApp();

  return (
    <section id="apps" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <div className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400">
            <Layers className="h-3.5 w-3.5" />
            <span>deyif.github.io/&lt;subpath&gt;/</span>
          </div>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            {t({ zh: '在线子路径项目', en: 'Live Subpath Applications' })}
          </h2>
        </div>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          {t({
            zh: '独立仓库构建，统一挂载于主站子路径',
            en: 'Independent repos mounted under deyif.github.io/<app>/',
          })}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {SUBPATH_APPS.map((app, index) => {
          const isFeatured = app.featured;
          return (
            <BentoCard
              key={app.id}
              delay={index * 0.05}
              className={`p-6 sm:p-7 ${isFeatured ? 'lg:col-span-7' : 'lg:col-span-5'} ${
                ACCENT_STYLES[app.accent]
              }`}
            >
              <div className="flex h-full flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300/70 bg-white/80 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-200">
                      {app.status === 'live' ? (
                        <Gamepad2 className="h-3.5 w-3.5 text-emerald-500" />
                      ) : (
                        <History className="h-3.5 w-3.5 text-amber-500" />
                      )}
                      {t(app.badge)}
                    </span>
                    <code className="rounded-lg bg-zinc-900/5 px-2 py-0.5 font-mono text-xs text-zinc-600 dark:bg-white/10 dark:text-zinc-300">
                      {app.subpath}
                    </code>
                  </div>

                  <h3 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                    {t(app.name)}
                  </h3>

                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {t(app.description)}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {app.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-zinc-200/80 bg-white/70 px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:border-zinc-700/70 dark:bg-zinc-800/70 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <a
                      href={app.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                        isFeatured
                          ? 'bg-emerald-600 text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400'
                          : 'bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300'
                      }`}
                    >
                      <Globe className="h-3.5 w-3.5" />
                      <span>
                        {app.status === 'live'
                          ? t({ zh: '在线试玩', en: 'Play now' })
                          : t({ zh: '访问历史页面', en: 'Visit Archive' })}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>

                    {app.repoUrl && (
                      <a
                        href={app.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300/80 bg-white/70 px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-200 dark:hover:border-zinc-500"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </BentoCard>
          );
        })}
      </div>
    </section>
  );
};
