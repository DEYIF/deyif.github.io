import React from 'react';
import { ArrowUpRight, Camera, Gamepad2, Music, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HOBBIES, type HobbyItem } from '../data/hobbies';
import { BentoCard } from './BentoCard';

const ICON_MAP: Record<HobbyItem['icon'], React.ReactNode> = {
  gamepad: <Gamepad2 className="h-5 w-5 text-emerald-500" />,
  music: <Music className="h-5 w-5 text-indigo-500" />,
  camera: <Camera className="h-5 w-5 text-amber-500" />,
  sparkles: <Sparkles className="h-5 w-5 text-rose-500" />,
};

export const HobbiesSection: React.FC = () => {
  const { t } = useApp();

  return (
    <section id="hobbies" className="space-y-4">
      <div>
        <span className="font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400">
          LIFE BEYOND CODE
        </span>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          {t({ zh: '业余爱好与灵感切片', en: 'Hobbies & Creative Interests' })}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {HOBBIES.map((hobby, idx) => (
          <BentoCard key={hobby.id} delay={idx * 0.05} className="p-6">
            <div className="flex h-full flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-zinc-200/80 bg-zinc-50 dark:border-zinc-700/80 dark:bg-zinc-800/70">
                    {ICON_MAP[hobby.icon]}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-50">
                      {t(hobby.title)}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {t(hobby.subtitle)}
                    </p>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-[13px]">
                  {t(hobby.description)}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {hobby.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {hobby.link && (
                  <a
                    href={hobby.link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 transition-colors hover:opacity-80 dark:text-emerald-400"
                  >
                    <span>{t(hobby.link.label)}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </BentoCard>
        ))}
      </div>
    </section>
  );
};
