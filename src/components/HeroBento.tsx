import React from 'react';
import {
  ArrowUpRight,
  Compass,
  Github,
  Mail,
  MapPin,
  QrCode,
  Sparkles,
  Tv,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PROFILE } from '../data/profile';
import { CASTLE_NIGHT_SHIFT } from '../data/subpathApps';
import { BentoCard } from './BentoCard';

interface HeroBentoProps {
  onOpenWechat: () => void;
}

export const HeroBento: React.FC<HeroBentoProps> = ({ onOpenWechat }) => {
  const { t } = useApp();

  return (
    <section id="about" className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Main Profile Card */}
      <BentoCard className="p-6 sm:p-8 lg:col-span-8">
        <div className="flex flex-col justify-between gap-6 h-full">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="relative shrink-0">
              <img
                src={PROFILE.avatar}
                alt={t(PROFILE.name)}
                className="h-20 w-20 rounded-2xl object-cover ring-2 ring-emerald-500/30 sm:h-24 sm:w-24"
              />
              <span
                title="Online"
                className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-white dark:bg-zinc-900"
              >
                <span className="h-3 w-3 rounded-full bg-emerald-500 ring-2 ring-emerald-500/30" />
              </span>
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{t(PROFILE.status)}</span>
              </div>
              <div className="flex flex-wrap items-baseline gap-2.5">
                <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
                  {t(PROFILE.name)}
                </h1>
                <span className="font-mono text-sm text-zinc-500 dark:text-zinc-400">
                  @{PROFILE.handle}
                </span>
              </div>
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
                {t(PROFILE.roleHeadline)}
              </p>
            </div>
          </div>

          <p className="text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300">
            {t(PROFILE.bio)}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200/70 pt-4 dark:border-zinc-800/80">
            <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-emerald-500" />
                {t(PROFILE.location)}
              </span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                <Mail className="h-3.5 w-3.5 text-emerald-500" />
                {PROFILE.email}
              </a>
            </div>

            <a
              href={CASTLE_NIGHT_SHIFT.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-emerald-600 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-emerald-400"
            >
              <Compass className="h-3.5 w-3.5" />
              <span>{t({ zh: '试玩《魔王城夜班》', en: 'Play Castle Night Shift' })}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </BentoCard>

      {/* Right Column: Social Links + Quick Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
        <BentoCard className="p-5" delay={0.05}>
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            {t({ zh: '传送门 · Links', en: 'Connect & Portals' })}
          </h2>
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-2xl border border-zinc-200/80 bg-zinc-50/80 p-3 text-xs font-medium text-zinc-800 transition-all hover:-translate-y-0.5 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-800/50 dark:text-zinc-200 dark:hover:border-zinc-600"
            >
              <span className="inline-flex items-center gap-2">
                <Github className="h-4 w-4" />
                GitHub
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
            </a>

            <a
              href={PROFILE.links.bilibili}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-2xl border border-zinc-200/80 bg-zinc-50/80 p-3 text-xs font-medium text-zinc-800 transition-all hover:-translate-y-0.5 hover:border-sky-400/70 dark:border-zinc-800 dark:bg-zinc-800/50 dark:text-zinc-200 dark:hover:border-sky-500/50"
            >
              <span className="inline-flex items-center gap-2">
                <Tv className="h-4 w-4 text-sky-500" />
                Bilibili
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
            </a>

            <button
              type="button"
              onClick={onOpenWechat}
              className="flex items-center justify-between rounded-2xl border border-zinc-200/80 bg-zinc-50/80 p-3 text-xs font-medium text-zinc-800 transition-all hover:-translate-y-0.5 hover:border-emerald-500/60 dark:border-zinc-800 dark:bg-zinc-800/50 dark:text-zinc-200 dark:hover:border-emerald-500/50"
            >
              <span className="inline-flex items-center gap-2">
                <QrCode className="h-4 w-4 text-emerald-500" />
                {t({ zh: '微信', en: 'WeChat' })}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
            </button>

            <a
              href={PROFILE.links.team}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-2xl border border-zinc-200/80 bg-zinc-50/80 p-3 text-xs font-medium text-zinc-800 transition-all hover:-translate-y-0.5 hover:border-amber-400/70 dark:border-zinc-800 dark:bg-zinc-800/50 dark:text-zinc-200 dark:hover:border-amber-500/50"
            >
              <span className="inline-flex items-center gap-2 truncate">
                <Users className="h-4 w-4 shrink-0 text-amber-500" />
                <span className="truncate">{t(PROFILE.links.teamName)}</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-50" />
            </a>
          </div>
        </BentoCard>

        <BentoCard className="p-5" delay={0.1}>
          <div className="grid grid-cols-3 gap-3 text-center">
            {PROFILE.quickStats.map((stat, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-center rounded-2xl bg-zinc-100/70 px-2 py-3 dark:bg-zinc-800/50"
              >
                <span className="font-mono text-sm font-bold text-zinc-900 dark:text-zinc-50 sm:text-base">
                  {stat.value}
                </span>
                <span className="mt-1 text-[11px] leading-tight text-zinc-500 dark:text-zinc-400">
                  {t(stat.label)}
                </span>
              </div>
            ))}
          </div>
        </BentoCard>
      </div>
    </section>
  );
};
