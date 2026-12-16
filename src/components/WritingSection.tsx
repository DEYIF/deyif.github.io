import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookOpen, Calendar, Clock, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { BlogPost } from '../lib/posts';
import { BentoCard } from './BentoCard';

interface WritingSectionProps {
  posts: BlogPost[];
  activePost: BlogPost | null;
  onSelectPost: (post: BlogPost | null) => void;
}

export const WritingSection: React.FC<WritingSectionProps> = ({
  posts,
  activePost,
  onSelectPost,
}) => {
  const { lang, t } = useApp();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activePost) onSelectPost(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePost, onSelectPost]);

  return (
    <section id="writing" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400">
            NOTES &amp; ANNUAL REVIEWS
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            {t({ zh: '随笔与年度总结', en: 'Writing & Annual Reviews' })}
          </h2>
        </div>
        <span className="rounded-full border border-zinc-200 bg-white/80 px-3 py-1 font-mono text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
          src/content/posts/*.md
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {posts.map((post, idx) => (
          <BentoCard
            key={post.slug}
            delay={idx * 0.05}
            onClick={() => onSelectPost(post)}
            className="cursor-pointer p-6 transition-transform hover:-translate-y-0.5"
          >
            <div className="flex h-full flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    <Calendar className="h-3.5 w-3.5 text-emerald-500" />
                    {post.date}
                  </span>
                  <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                    {post.category}
                  </span>
                </div>

                <h3 className="text-lg font-bold tracking-tight text-zinc-900 group-hover:text-emerald-600 dark:text-zinc-50 dark:group-hover:text-emerald-400">
                  {lang === 'zh' ? post.title : post.titleEn}
                </h3>

                <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-[13px]">
                  {lang === 'zh' ? post.summary : post.summaryEn}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-zinc-200/70 pt-3 text-xs dark:border-zinc-800/70">
                <div className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readingMinutes} min
                  </span>
                  <div className="hidden flex-wrap gap-1 sm:flex">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] dark:bg-zinc-800"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{t({ zh: '阅读全文', en: 'Read' })}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </BentoCard>
        ))}
      </div>

      {/* Markdown Reader Modal */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onSelectPost(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/70 p-4 backdrop-blur-sm"
          >
            <motion.article
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[86vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-900 sm:p-10"
            >
              <button
                type="button"
                onClick={() => onSelectPost(null)}
                aria-label="Close reader"
                className="sticky top-0 float-right inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white/90 text-zinc-600 backdrop-blur transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800/90 dark:text-zinc-300 dark:hover:bg-zinc-700"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-6 space-y-2 border-b border-zinc-200 pb-5 dark:border-zinc-800">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  <span>{activePost.date}</span>
                  <span>·</span>
                  <span>{activePost.category}</span>
                  <span>·</span>
                  <span>{activePost.readingMinutes} min read</span>
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-3xl">
                  {lang === 'zh' ? activePost.title : activePost.titleEn}
                </h2>
              </div>

              <div
                className="prose-bento"
                dangerouslySetInnerHTML={{ __html: activePost.contentHtml }}
              />
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
