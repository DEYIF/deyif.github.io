import type { LocalizedText } from './profile';

export interface SubpathApp {
  id: string;
  name: LocalizedText;
  subpath: string;
  url: string;
  repoUrl: string;
  badge: LocalizedText;
  techStack: string[];
  description: LocalizedText;
  status: 'live' | 'archive' | 'coming-soon';
  featured?: boolean;
  accent: 'emerald' | 'amber' | 'indigo' | 'rose';
}

/**
 * 挂载在 https://deyif.github.io/<subpath>/ 下的上线项目注册表
 * -------------------------------------------------------------------------
 * 后续每当有新项目部署到同账号的 GitHub Pages 子路径时，
 * 只需在此数组中添加一条配置即可自动在主站「在线子路径项目」Bento 区上线！
 */
export const SUBPATH_APPS: SubpathApp[] = [
  {
    id: 't-soldier-reborn',
    name: {
      zh: 'T-Soldier Reborn（T字军战士 · 3D 重制版）',
      en: 'T-Soldier Reborn (3D Clay Remake)',
    },
    subpath: '/T-Soldier-Reborn/',
    url: 'https://deyif.github.io/T-Soldier-Reborn/',
    repoUrl: 'https://github.com/DEYIF/T-Soldier-Reborn',
    badge: { zh: '3D 黏土箱庭 Demo · 可在线试玩', en: '3D Clay Diorama · Playable' },
    techStack: ['Three.js', 'React Three Fiber', 'Zustand', 'Web Audio', 'TypeScript'],
    description: {
      zh: '2022 年 C++/Qt 初代小游戏的 2026 年 3D 黏土微缩世界全面重制。支持平滑 360° 移动、Space 翻滚闪避、大师剑/古代兵装枪/清洁拖把三武器手感、战争迷雾与双主题关卡。',
      en: 'A 2026 3D miniature clay diorama remake of my 2022 C++/Qt game. Features 360° movement, dodge rolls, Master Sword / Blue Spear / Hero Mop combat, fog of war, and multi-theme levels.',
    },
    status: 'live',
    featured: true,
    accent: 'emerald',
  },
  {
    id: 't-soldier-2022',
    name: {
      zh: 'T-Soldier (2022 C++/Qt 初代纪念版)',
      en: 'T-Soldier (2022 C++/Qt Original)',
    },
    subpath: '/T-Soldier/',
    url: 'https://deyif.github.io/T-Soldier/',
    repoUrl: 'https://github.com/DEYIF/T-Soldier',
    badge: { zh: '2022 初代归档', en: '2022 Archive' },
    techStack: ['C++', 'Qt', '2D Tilemap'],
    description: {
      zh: '大学时期用 C++ 和 Qt 从零手搓的第一款 2D 俯视角塞尔达风冒险 Demo——打败怪物后必须用拖把扫干净才能拯救马琳公主的经典梗就诞生于此。',
      en: 'My very first game built from scratch in C++ & Qt during summer 2022—where the signature "sweep defeated monsters with a mop to rescue Princess Marine" mechanic began.',
    },
    status: 'archive',
    accent: 'amber',
  },
  /*
   * 示例：未来要挂载更多子路径项目时，按如下格式取消注释并填写即可：
   * {
   *   id: 'cyberlife',
   *   name: { zh: 'CyberLife 数字生命展示', en: 'CyberLife Showcase' },
   *   subpath: '/CyberLife/',
   *   url: 'https://deyif.github.io/CyberLife/',
   *   repoUrl: 'https://github.com/DEYIF/CyberLife',
   *   badge: { zh: '在线展示', en: 'Live Web' },
   *   techStack: ['Python', 'HTML5'],
   *   description: { zh: '...', en: '...' },
   *   status: 'live',
   *   accent: 'indigo',
   * },
   */
];
