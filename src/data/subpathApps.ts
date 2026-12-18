import type { LocalizedText } from './profile';

export interface SubpathApp {
  id: string;
  name: LocalizedText;
  subpath: string;
  url: string;
  repoUrl?: string;
  badge: LocalizedText;
  techStack: string[];
  description: LocalizedText;
  status: 'live' | 'archive' | 'coming-soon';
  featured?: boolean;
  accent: 'emerald' | 'amber' | 'indigo' | 'rose';
}

export const CASTLE_NIGHT_SHIFT: SubpathApp = {
  id: 'castle-night-shift',
  name: { zh: '魔王城夜班', en: 'Castle Night Shift' },
  subpath: '/castle-night-shift/',
  url: 'https://deyif.github.io/castle-night-shift/',
  badge: { zh: '动作解谜 · 桌面键鼠', en: 'Action puzzle · Keyboard & mouse' },
  techStack: ['Three.js', 'React Three Fiber', 'Web Audio', 'TypeScript'],
  description: {
    zh: '勇者刚走，工友的名字就开始从花名册上消失。扮演夜班清洁工桶仔，带着拖把探索九个相连的区域，给机关铺水通电，在天亮前把工友们带回来。',
    en: 'The hero has gone home, and names are vanishing from the staff roster. Take the night shift as the castle janitor. Explore nine connected districts, lay trails of water to power machinery, and bring your coworkers home before dawn.',
  },
  status: 'live',
  featured: true,
  accent: 'emerald',
};

export const T_SOLDIER: SubpathApp = {
  id: 't-soldier-2022',
  name: { zh: 'T-Soldier', en: 'T-Soldier' },
  subpath: '/T-Soldier/',
  url: 'https://deyif.github.io/T-Soldier/',
  repoUrl: 'https://github.com/DEYIF/T-Soldier',
  badge: { zh: '2022 · 2D 地牢冒险', en: '2022 · 2D dungeon adventure' },
  techStack: ['C++', 'Qt', '2D Tilemap'],
  description: {
    zh: '2022 年夏天用 C++ 和 Qt 做的俯视角地牢冒险。打败怪物后，还得把战场打扫干净才能救出马琳公主。',
    en: 'A top-down dungeon adventure I built in C++ and Qt in the summer of 2022. Defeat the monsters and clean up the battlefield to rescue Princess Marine.',
  },
  status: 'archive',
  accent: 'amber',
};

/**
 * 挂载在 https://deyif.github.io/<subpath>/ 下的上线项目注册表
 * -------------------------------------------------------------------------
 * 后续每当有新项目部署到同账号的 GitHub Pages 子路径时，
 * 只需在此数组中添加一条配置即可自动在主站「在线子路径项目」Bento 区上线！
 */
export const SUBPATH_APPS: SubpathApp[] = [
  CASTLE_NIGHT_SHIFT,
  T_SOLDIER,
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
