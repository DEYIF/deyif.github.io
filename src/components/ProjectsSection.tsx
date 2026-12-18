import React, { useState } from 'react';
import { ArrowUpRight, FolderGit2, Globe, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory } from '../data/projects';
import { BentoCard } from './BentoCard';

export const ProjectsSection: React.FC = () => {
  const { t } = useApp();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  const filtered =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400">
            OPEN SOURCE &amp; BUILDS
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            {t({ zh: '精选个人项目', en: 'Selected Projects' })}
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-2xl border border-zinc-200/80 bg-white/80 p-1 dark:border-zinc-800 dark:bg-zinc-900/70">
          {PROJECT_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {t(cat.label)}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, idx) => (
          <BentoCard key={project.id} delay={Math.min(idx * 0.04, 0.2)} className="p-5">
            <div className="flex h-full flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    <FolderGit2 className="h-3.5 w-3.5 text-emerald-500" />
                    <span className="font-mono">{project.year}</span>
                  </div>
                  {project.highlight && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                      <Sparkles className="h-2.5 w-2.5" />
                      Featured
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                  {t(project.title)}
                </h3>

                <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-[13px]">
                  {t(project.summary)}
                </p>
              </div>

              <div className="space-y-3 pt-1">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 border-t border-zinc-200/70 pt-3 text-xs font-medium dark:border-zinc-800/70">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-zinc-700 transition-colors hover:text-emerald-600 dark:text-zinc-300 dark:hover:text-emerald-400"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-emerald-600 transition-colors hover:opacity-80 dark:text-emerald-400"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      <span>{t({ zh: '在线体验', en: 'Live' })}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </BentoCard>
        ))}
      </div>
    </section>
  );
};
