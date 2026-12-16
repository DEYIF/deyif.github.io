import type { LocalizedText } from './profile';

export type ProjectCategory = 'all' | 'ai' | 'medical' | 'games';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  year: string;
  summary: LocalizedText;
  tech: string[];
  repoUrl: string;
  liveUrl?: string;
  highlight?: boolean;
}

export const PROJECT_CATEGORIES: { id: ProjectCategory; label: LocalizedText }[] = [
  { id: 'all', label: { zh: '全部项目', en: 'All' } },
  { id: 'ai', label: { zh: 'AI 与智能体', en: 'AI & Agents' } },
  { id: 'medical', label: { zh: '医学影像与信号', en: 'Medical AI & Signals' } },
  { id: 'games', label: { zh: '游戏与创意交互', en: 'Games & Creative' } },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 't-soldier-reborn',
    title: 'T-Soldier-Reborn',
    category: 'games',
    year: '2026',
    highlight: true,
    summary: {
      zh: '基于 Three.js + R3F 的 3D 俯视角黏土小人动作冒险游戏重构，支持多关卡主题与扩展配置。',
      en: '3D top-down clay diorama remake of T-Soldier using Three.js & R3F with extensible level configs.',
    },
    tech: ['Three.js', 'R3F', 'TypeScript', 'Zustand'],
    repoUrl: 'https://github.com/DEYIF/T-Soldier-Reborn',
    liveUrl: 'https://deyif.github.io/T-Soldier-Reborn/',
  },
  {
    id: 'bubbles',
    title: 'Bubbles（泡泡）',
    category: 'ai',
    year: '2025',
    highlight: true,
    summary: {
      zh: '致力于连接万物的个人微信 AI 助手机器人，探索多场景个人自动化与消息交互。',
      en: 'A personal WeChat AI assistant bot built to connect daily workflows and services.',
    },
    tech: ['Python', 'LLM', 'Automation'],
    repoUrl: 'https://github.com/DEYIF/Bubbles',
  },
  {
    id: 'dsh-kairos',
    title: 'dsh-kairos',
    category: 'ai',
    year: '2026',
    highlight: true,
    summary: {
      zh: '面向主动式体验的个人 AI 智能体，支持事件记忆与定时主动唤醒提醒。',
      en: 'Proactive personal AI agent featuring event memory and scheduled reminders.',
    },
    tech: ['AI Agent', 'Event Memory', 'Scheduler'],
    repoUrl: 'https://github.com/DEYIF/dsh-kairos',
  },
  {
    id: 'bus-lesion-seg',
    title: 'BUS-Lesion-Seg',
    category: 'medical',
    year: '2025',
    highlight: true,
    summary: {
      zh: '面向乳腺超声病灶分割的通用视觉基础模型（SAM / SAM2）跨域适配研究与实现。',
      en: 'Bridging domain gaps in foundation segmentation models for breast ultrasound lesions.',
    },
    tech: ['PyTorch', 'SAM2', 'Medical Imaging'],
    repoUrl: 'https://github.com/DEYIF/BUS-Lesion-Seg',
  },
  {
    id: 'gta6-life-hud',
    title: 'gta6-life-hud',
    category: 'games',
    year: '2026',
    summary: {
      zh: '为现实生活照片叠加 GTA VI 风格 PS5 交互提示、状态图标与 WAiNK 扫描标记的创意工具/Skill。',
      en: 'Creative tool & agent skill adding GTA VI-style PS5 HUD prompts and WAiNK reticles onto real photos.',
    },
    tech: ['Python', 'Pillow', 'Visual Design'],
    repoUrl: 'https://github.com/DEYIF/gta6-life-hud',
  },
  {
    id: 'eog-hci-bme2024',
    title: 'EOG_HCI_BME2024',
    category: 'medical',
    year: '2024',
    summary: {
      zh: '2024 年全国大学生生物医学工程竞赛项目：基于眼电信号（EOG）实时控制鼠标光标的人机交互系统。',
      en: 'BME 2024 National Competition entry: real-time mouse cursor control driven by EOG biosignals.',
    },
    tech: ['Biosignals', 'EOG', 'HCI', 'Python'],
    repoUrl: 'https://github.com/DEYIF/EOG_HCI_BME2024',
  },
  {
    id: 'sleep-scoring',
    title: 'Automatic-Sleep-Scoring-System',
    category: 'medical',
    year: '2024',
    summary: {
      zh: '基于多导联生理信号（EEG/EOG/EMG）的自动睡眠分期系统开发与实验管线。',
      en: 'Automatic sleep-stage scoring pipeline powered by multi-channel physiological signals.',
    },
    tech: ['Signal Processing', 'Deep Learning', 'Python'],
    repoUrl: 'https://github.com/DEYIF/Automatic-Sleep-Scoring-System',
  },
  {
    id: 'daily-stock-analysis',
    title: 'daily_stock_analysis',
    category: 'ai',
    year: '2026',
    summary: {
      zh: 'LLM 驱动的 A/H/美股智能分析器，聚合多数据源行情与实时新闻，生成决策仪表盘并定时多渠道推送。',
      en: 'LLM-powered A/H/US stock analyzer combining multi-source market data, news, and scheduled alerts.',
    },
    tech: ['LLM', 'Gemini', 'Data Pipeline'],
    repoUrl: 'https://github.com/DEYIF/daily_stock_analysis',
  },
  {
    id: 'dsh-superagent',
    title: 'dsh-superagent-dyf',
    category: 'ai',
    year: '2026',
    summary: {
      zh: '面向更高自主性智能体系统（Autonomous Agent System）的架构与工具协同实验。',
      en: 'Exploration towards more autonomous multi-step AI agent architectures.',
    },
    tech: ['Autonomous Agents', 'Tool Use'],
    repoUrl: 'https://github.com/DEYIF/dsh-superagent-dyf',
  },
  {
    id: 't-soldier-legacy',
    title: 'T-Soldier (2022 Qt)',
    category: 'games',
    year: '2022',
    summary: {
      zh: '2022 年夏天用 C++ 和 Qt 完成的第一款 2D 俯视角地牢动作 Demo，本次重制的灵感原点。',
      en: 'First 2D top-down Zelda-like game demo written in C++ & Qt in summer 2022.',
    },
    tech: ['C++', 'Qt', '2D Game'],
    repoUrl: 'https://github.com/DEYIF/T-Soldier',
    liveUrl: 'https://deyif.github.io/T-Soldier/',
  },
  {
    id: 'platform-game',
    title: 'platform-game (Godot)',
    category: 'games',
    year: '2024',
    summary: {
      zh: '基于 Godot 引擎制作的 2D 平台跳跃游戏练习项目，探索物理手感与像素关卡设计。',
      en: '2D platformer experiment built in Godot Engine focusing on responsive jump physics.',
    },
    tech: ['Godot', 'GDScript', '2D Platformer'],
    repoUrl: 'https://github.com/DEYIF/platform-game',
  },
  {
    id: 'cyberlife',
    title: 'CyberLife',
    category: 'games',
    year: '2025',
    summary: {
      zh: '用于收集与展示个人赛博数字生活切片的创意实验项目。',
      en: 'Creative showcase project capturing personal digital life slices.',
    },
    tech: ['Python', 'Web'],
    repoUrl: 'https://github.com/DEYIF/CyberLife',
    liveUrl: 'https://deyif.github.io/CyberLife/',
  },
];
