import type { LocalizedText } from './profile';

export interface HobbyItem {
  id: string;
  icon: 'gamepad' | 'music' | 'camera' | 'sparkles';
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  highlights: string[];
  accentColor: string;
  link?: { label: LocalizedText; url: string };
}

/**
 * 业余爱好 Bento 模块（可直接编辑 src/data/hobbies.ts 补充歌单、Steam 游戏截图或摄影作品）
 */
export const HOBBIES: HobbyItem[] = [
  {
    id: 'gaming',
    icon: 'gamepad',
    title: { zh: '电子游戏与独立开发', en: 'Gaming & Indie Dev' },
    subtitle: { zh: '塞尔达 · 箱庭冒险 · 动作手感控', en: 'Zelda · Diorama Worlds · Game Feel' },
    description: {
      zh: '热爱任天堂式箱庭探索、独立动作游戏与机制脑洞。从 Steam 重度玩家到自己动手把 2022 年的 Qt 小游戏翻新成 3D 黏土世界，享受「好玩」被亲手做出来的瞬间。',
      en: 'Big fan of tactile action-adventures and miniature diorama worlds. Playing games naturally led me to build them—from Qt 2D demos to Three.js clay worlds.',
    },
    highlights: ['Zelda: Link’s Awakening', 'Tunic', 'Hades', 'Godot / R3F'],
    accentColor: 'emerald',
    link: {
      label: { zh: '试玩 T-Soldier Reborn', en: 'Play T-Soldier Reborn' },
      url: 'https://deyif.github.io/T-Soldier-Reborn/',
    },
  },
  {
    id: 'music',
    icon: 'music',
    title: { zh: '音乐与声音氛围', en: 'Music & Soundscapes' },
    subtitle: { zh: '听歌 · 翻弹/混音 · 视频记录', en: 'Listening · Covers · Bilibili' },
    description: {
      zh: '写代码和做设计时离不开好听的旋律，也会在 B 站分享生活碎片、音乐与折腾记录。音乐对我来说既是情绪的锚点，也是游戏节奏感的来源。',
      en: 'Music keeps every coding session flowing. I occasionally share creative clips, music, and dev explorations on my Bilibili channel.',
    },
    highlights: ['Game OST', 'Lo-Fi / Electronic', 'Bilibili Creator'],
    accentColor: 'indigo',
    link: {
      label: { zh: '前往 B 站主页', en: 'Visit Bilibili' },
      url: 'https://space.bilibili.com/456201605',
    },
  },
  {
    id: 'creative-photo',
    icon: 'camera',
    title: { zh: '摄影二创与赛博视觉', en: 'Photography & Visual Hacks' },
    subtitle: { zh: 'GTA6-HUD 生活切片 · 平面与 UI 实验', en: 'GTA6-HUD Photo Overlays · Visual Craft' },
    description: {
      zh: '喜欢用镜头记录日常烟火气，再把游戏里的 UI 语言（比如 GTA VI PS5 HUD、WAiNK 扫描框）嫁接到真实生活照片里，让普通瞬间变成一场游戏过场。',
      en: 'Capturing everyday moments and playfully fusing them with video game HUD aesthetics—like overlaying GTA VI interaction prompts onto real-life photos.',
    },
    highlights: ['GTA6-Life-HUD', 'Street Snapshots', 'UI Motion'],
    accentColor: 'amber',
    link: {
      label: { zh: '查看 gta6-life-hud', en: 'View gta6-life-hud' },
      url: 'https://github.com/DEYIF/gta6-life-hud',
    },
  },
];
