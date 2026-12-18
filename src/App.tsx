import React, { useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AppProvider, useApp } from './context/AppContext';
import { getAllPosts, type BlogPost } from './lib/posts';
import { Navbar } from './components/Navbar';
import { HeroBento } from './components/HeroBento';
import { SubpathAppsSection } from './components/SubpathAppsSection';
import { ResumeSection } from './components/ResumeSection';
import { ProjectsSection } from './components/ProjectsSection';
import { HobbiesSection } from './components/HobbiesSection';
import { WritingSection } from './components/WritingSection';
import { WechatModal } from './components/WechatModal';
import { PROFILE } from './data/profile';
import { CASTLE_NIGHT_SHIFT } from './data/subpathApps';

const MainContent: React.FC = () => {
  const { t } = useApp();
  const posts = useMemo(() => getAllPosts(), []);
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [wechatOpen, setWechatOpen] = useState(false);

  // Sync blog modal with URL hash (#/post/<slug>) for zero-404 shareable links
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      const match = hash.match(/^#\/post\/(.+)$/);
      if (match) {
        const found = posts.find((p) => p.slug === match[1]) || null;
        setActivePost(found);
      } else {
        setActivePost(null);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [posts]);

  const handleSelectPost = (post: BlogPost | null) => {
    setActivePost(post);
    if (post) {
      window.history.replaceState(null, '', `#/post/${post.slug}`);
    } else if (window.location.hash.startsWith('#/post/')) {
      window.history.replaceState(null, '', '#writing');
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-zinc-50 text-zinc-900 transition-colors duration-300 dark:bg-[#09090b] dark:text-zinc-100">
      {/* Subtle Ambient Background */}
      <div className="pointer-events-none fixed inset-0 bg-grid-pattern opacity-70" />
      <div className="pointer-events-none fixed left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px] dark:bg-emerald-500/10" />

      <Navbar />

      <main className="relative z-10 mx-auto max-w-6xl space-y-14 px-4 pb-20 pt-8 sm:space-y-16">
        <HeroBento onOpenWechat={() => setWechatOpen(true)} />
        <SubpathAppsSection />
        <ResumeSection />
        <ProjectsSection />
        <HobbiesSection />
        <WritingSection
          posts={posts}
          activePost={activePost}
          onSelectPost={handleSelectPost}
        />
      </main>

      <footer className="relative z-10 border-t border-zinc-200/80 py-8 text-center text-xs text-zinc-500 dark:border-zinc-800/80 dark:text-zinc-400">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {t(PROFILE.name)} (@{PROFILE.handle}).{' '}
            {t({ zh: '基于 Vite + React + Tailwind 构建', en: 'Built with Vite, React & Tailwind' })}.
          </p>
          <p className="font-mono text-[11px]">
            deyif.github.io ·{' '}
            <a
              href={CASTLE_NIGHT_SHIFT.url}
              className="text-emerald-600 hover:underline dark:text-emerald-400"
            >
              {CASTLE_NIGHT_SHIFT.subpath}
            </a>
          </p>
        </div>
      </footer>

      <WechatModal open={wechatOpen} onClose={() => setWechatOpen(false)} />
    </div>
  );
};

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <MainContent />
      </AppProvider>
    </MotionConfig>
  );
}

export default App;
