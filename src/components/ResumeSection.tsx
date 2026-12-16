import React from 'react';
import { Award, Briefcase, GraduationCap, Wrench } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HONORS, SKILL_GROUPS, TIMELINE_ITEMS } from '../data/profile';
import { BentoCard } from './BentoCard';

export const ResumeSection: React.FC = () => {
  const { t } = useApp();

  return (
    <section id="resume" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400">
            EXPERIENCE &amp; BACKGROUND
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            {t({ zh: '工作履历与教育背景', en: 'Experience & Education' })}
          </h2>
        </div>
        <span className="rounded-full border border-zinc-200 bg-white/80 px-3 py-1 font-mono text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
          src/data/profile.ts
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Timeline Card */}
        <BentoCard className="p-6 sm:p-7 lg:col-span-7">
          <div className="space-y-6">
            {TIMELINE_ITEMS.map((item) => (
              <div
                key={item.id}
                className="relative border-l border-zinc-200 pl-6 dark:border-zinc-800"
              >
                <span
                  className={`absolute -left-3 top-0.5 flex h-6 w-6 items-center justify-center rounded-full border ${
                    item.type === 'work'
                      ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                      : 'border-indigo-500/40 bg-indigo-500/15 text-indigo-600 dark:text-indigo-400'
                  }`}
                >
                  {item.type === 'work' ? (
                    <Briefcase className="h-3 w-3" />
                  ) : (
                    <GraduationCap className="h-3 w-3" />
                  )}
                </span>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {item.period}
                  </span>
                  <div className="flex items-center gap-2">
                    {item.isTemplate && (
                      <span className="rounded-md bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium text-amber-600 dark:text-amber-400">
                        {t({ zh: '可编辑模板', en: 'Editable Template' })}
                      </span>
                    )}
                    <span className="text-xs text-zinc-400">{t(item.location)}</span>
                  </div>
                </div>

                <h3 className="mt-1.5 text-base font-bold text-zinc-900 dark:text-zinc-50">
                  {t(item.role)}
                </h3>
                <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                  {t(item.organization)}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {t(item.summary)}
                </p>

                <ul className="mt-2.5 space-y-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {item.highlights.map((hl, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-500" />
                      <span>{t(hl)}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </BentoCard>

        {/* Skills + Honors Column */}
        <div className="grid grid-cols-1 gap-4 lg:col-span-5">
          <BentoCard className="p-6" delay={0.05}>
            <div className="mb-4 flex items-center gap-2">
              <Wrench className="h-4 w-4 text-emerald-500" />
              <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-50">
                {t({ zh: '技术栈', en: 'Tech Stack' })}
              </h3>
            </div>
            <div className="space-y-4">
              {SKILL_GROUPS.map((group) => (
                <div key={group.id}>
                  <p className="mb-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                    {t(group.title)}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-xl border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-800/70 dark:text-zinc-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </BentoCard>

          <BentoCard className="p-6" delay={0.1}>
            <div className="mb-4 flex items-center gap-2">
              <Award className="h-4 w-4 text-amber-500" />
              <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-50">
                {t({ zh: '竞赛与荣誉', en: 'Honors & Awards' })}
              </h3>
            </div>
            <div className="space-y-3">
              {HONORS.map((honor) => (
                <div
                  key={honor.id}
                  className="rounded-2xl border border-zinc-200/70 bg-zinc-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-800/40"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-amber-600 dark:text-amber-400">
                      {honor.year}
                    </span>
                    <span className="text-[11px] text-zinc-400">{t(honor.issuer)}</span>
                  </div>
                  <p className="mt-1 text-xs font-medium leading-relaxed text-zinc-800 dark:text-zinc-200">
                    {t(honor.title)}
                  </p>
                </div>
              ))}
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
};
