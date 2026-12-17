export interface LocalizedText {
  zh: string;
  en: string;
}

export interface TimelineItem {
  id: string;
  type: 'work' | 'education';
  period: string;
  role: LocalizedText;
  organization: LocalizedText;
  location: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedText[];
  tags: string[];
  isTemplate?: boolean;
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  items: string[];
}

export interface HonorItem {
  id: string;
  year: string;
  title: LocalizedText;
  issuer: LocalizedText;
  isTemplate?: boolean;
}

/**
 * 个人信息与可编辑简历配置
 * 提示：带有 `TODO` 标记的条目为结构化简历模板，直接替换为你的真实经历即可。
 */
export const PROFILE = {
  name: { zh: '邓羽丰', en: 'Yufeng Deng' },
  handle: 'DEYIF',
  avatar: '/img/avatar.jpg',
  wechatQr: '/img/wechat-personal-qr.jpg',
  wechatName: { zh: '个人微信', en: 'Personal WeChat Account' },
  location: { zh: '中国 · 广东 · 深圳 / 东莞', en: 'China · Guangdong · Shenzhen / Dongguan' },
  status: {
    zh: '正在打磨 AI Agent、交互网页与独立小游戏',
    en: 'Crafting AI Agents, Interactive Web & Indie Games',
  },
  roleHeadline: {
    zh: 'AI 算法 & 应用工程师 · 生物医学工程背景 · 独立游戏与创意开发者',
    en: 'AI Algorithm & Application Engineer · Biomedical Engineering · Indie Game & Creative Maker',
  },
  bio: {
    zh: '游走于 AI 智能体系统、医学影像分割与交互式 Web 体验之间。喜欢把天马行空的想法落地成真正能用、能玩、好看的作品——从 2022 年用 C++/Qt 手搓第一款 2D 塞尔达风小游戏，到如今用 Three.js 重构 3D 黏土箱庭世界。',
    en: 'Working at the intersection of AI agent systems, medical image segmentation, and tactile web experiences. I love turning ideas into things people can actually use and play—from hand-coding my first 2D Zelda-like game in C++/Qt in 2022 to rebuilding it as a 3D clay diorama in Three.js.',
  },
  email: 'deyif163@outlook.com',
  links: {
    github: 'https://github.com/DEYIF',
    bilibili: 'https://space.bilibili.com/456201605',
    team: 'https://tofurd.github.io/',
    teamName: { zh: '池骋未来团队', en: 'Tofurd Team' },
  },
  quickStats: [
    {
      value: '40+',
      label: { zh: 'GitHub 开源/探索仓库', en: 'GitHub Repositories' },
    },
    {
      value: '2022→2026',
      label: { zh: 'T-Soldier 跨代重构', en: 'T-Soldier Evolution' },
    },
    {
      value: 'AI × Med × Game',
      label: { zh: '跨界技术栈', en: 'Cross-domain Stack' },
    },
  ],
};

export const TIMELINE_ITEMS: TimelineItem[] = [
  // 华为
  {
    id: 'work-current',
    type: 'work',
    period: '2026.09 — Present',
    isTemplate: false,
    role: {
      zh: 'AI 算法与应用工程师',
      en: 'AI Algorithm & Application Engineer',
    },
    organization: {
      zh: '华为技术有限公司 / 云核心网技术规划部',
      en: 'HUAWEI Technologies / Cloud Core Network Technology Planning',
    },
    location: { zh: '中国 · 广东 · 东莞', en: 'China · Guangdong · Dongguan' },
    summary: {
      zh: '负责主动式 AI Agent 架构探索、多工具调度与自动化工作流落地，构建面向个人与业务场景的智能体产品。',
      en: 'Designing proactive AI agent workflows, tool orchestration, and end-to-end interactive web interfaces.',
    },
    highlights: [
      {
        zh: '主导/参与多智能体编排、事件记忆与定时触发系统（参考 dsh-kairos 等探索项目）',
        en: 'Built agent systems with event memory, proactive reminders, and structured tool execution.',
      },
      {
        zh: '结合现代前端与轻量工程架构，打通从模型推理到可视化交互的完整链路',
        en: 'Delivered responsive full-stack interfaces connecting LLM capabilities with real user workflows.',
      },
    ],
    tags: ['AI Agents', 'Python', 'TypeScript', 'React', 'LLM'],
  },
  {
    id: 'work-internship',
    type: 'work',
    period: '2025.06 — 2025.08',
    isTemplate: false,
    role: {
      zh: '图像算法工程师',
      en: 'Image Algorithm Engineer',
    },
    // 华大
    organization: {
      zh: '华大基因生命科学研究院 / 图像算法组',
      en: 'BGI Life Sciences / Image Algorithm Group',
    },
    location: { zh: '中国 · 广东 · 深圳', en: 'China · Guangdong · Shenzhen' },
    summary: {
      zh: '负责主动式 AI Agent 架构探索、多工具调度与自动化工作流落地，构建面向个人与业务场景的智能体产品。',
      en: 'Designing proactive AI agent workflows, tool orchestration, and end-to-end interactive web interfaces.',
    },
    highlights: [
      {
        zh: '主导/参与多智能体编排、事件记忆与定时触发系统（参考 dsh-kairos 等探索项目）',
        en: 'Built agent systems with event memory, proactive reminders, and structured tool execution.',
      },
      {
        zh: '结合现代前端与轻量工程架构，打通从模型推理到可视化交互的完整链路',
        en: 'Delivered responsive full-stack interfaces connecting LLM capabilities with real user workflows.',
      },
    ],
    tags: ['AI Agents', 'Python', 'TypeScript', 'React', 'LLM'],
  },
  // TODO: 研究生
  {
    id: 'edu-master',
    type: 'education',
    period: '2024 — 2026',
    isTemplate: false,
    role: {
      zh: '医学工程 / 医学影像与信号处理方向',
      en: 'Medical Engineering · Medical AI & Biosignals (Template)',
    },
    organization: {
      zh: '瑞典皇家理工学院 / 医学影像系',
      en: 'KTH Royal Institute of Technology / Department of Medical Imaging, CBH',
    },
    location: { zh: '瑞典 · 斯德哥尔摩', en: 'Sweden · Stockholm' },
    summary: {
      zh: '围绕超声病灶分割（SAM / SAM2 微调适配）、多导联生理信号自动睡眠分期及眼电信号（EOG）人机交互展开研究与竞赛实践。',
      en: 'Focused on ultrasound lesion segmentation (SAM/SAM2 adaptation), physiological sleep scoring, and EOG-based HCI.',
    },
    highlights: [
      {
        zh: '完成乳腺超声病灶分割模型跨域适配课题（BUS-Lesion-Seg / SAM2-Adapter）',
        en: 'Adapted foundation vision models for breast ultrasound lesion segmentation (BUS-Lesion-Seg).',
      },
      {
        zh: '带队参与 BME 2024 全国大学生生物医学工程创新设计竞赛，实现 EOG 眼电控制鼠标交互系统',
        en: 'Developed an EOG-controlled mouse HCI prototype for BME 2024 National Competition.',
      },
    ],
    tags: ['PyTorch', 'SAM2', 'Biomedical Signals', 'EOG HCI', 'MATLAB'],
  },
  // TODO: 本科
  {
    id: 'edu-bachelor',
    type: 'education',
    period: '2021 — 2024',
    isTemplate: false,
    role: {
      zh: '生物医学工程 / 医学影像与信号处理方向（待补充学位与院校）',
      en: 'Biomedical Engineering · Medical AI & Biosignals (Template)',
    },
    organization: {
      zh: '东南大学 / 生物科学与医学工程学院',
      en: 'Southeast University / School of Biomedical Engineering',
    },
    location: { zh: '中国 · 江苏 · 南京', en: 'China · Jiangsu · Nanjing' },
    summary: {
      zh: '围绕超声病灶分割（SAM / SAM2 微调适配）、多导联生理信号自动睡眠分期及眼电信号（EOG）人机交互展开研究与竞赛实践。',
      en: 'Focused on ultrasound lesion segmentation (SAM/SAM2 adaptation), physiological sleep scoring, and EOG-based HCI.',
    },
    highlights: [
      {
        zh: '完成乳腺超声病灶分割模型跨域适配课题（BUS-Lesion-Seg / SAM2-Adapter）',
        en: 'Adapted foundation vision models for breast ultrasound lesion segmentation (BUS-Lesion-Seg).',
      },
      {
        zh: '带队参与 BME 2024 全国大学生生物医学工程创新设计竞赛，实现 EOG 眼电控制鼠标交互系统',
        en: 'Developed an EOG-controlled mouse HCI prototype for BME 2024 National Competition.',
      },
    ],
    tags: ['PyTorch', 'SAM2', 'Biomedical Signals', 'EOG HCI', 'MATLAB'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ai-ml',
    title: { zh: 'AI 智能体与深度学习', en: 'AI Agents & Deep Learning' },
    items: ['LLM Agents', 'PyTorch', 'SAM / SAM2', 'Medical Image Seg', 'OpenSMILE', 'Prompt & Tooling'],
  },
  {
    id: 'frontend-3d',
    title: { zh: '现代 Web 与交互图形', en: 'Web & Interactive 3D' },
    items: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Three.js / R3F', 'Framer Motion'],
  },
  {
    id: 'systems-gamedev',
    title: { zh: '系统开发与游戏原型', en: 'Systems & Game Dev' },
    items: ['Python', 'C++ / Qt', 'Node.js', 'Godot', 'GitHub Actions', 'Linux / Shell'],
  },
];

export const HONORS: HonorItem[] = [
  {
    id: 'bme-2024',
    year: '2024',
    title: {
      zh: '全国大学生生物医学工程创新设计竞赛 · EOG 眼电人机交互项目（可补充具体奖项）',
      en: 'BME 2024 National Competition · EOG-Controlled Mouse HCI (Add Award Tier)',
    },
    issuer: { zh: 'BME 2024 竞赛组委会', en: 'BME 2024 Committee' },
    isTemplate: true,
  },
  {
    id: 'honor-template-2',
    year: '2023',
    title: {
      zh: '其他奖学金 / 论文 / 竞赛荣誉（编辑 src/data/profile.ts 补充）',
      en: 'Scholarships / Publications / Awards (Edit src/data/profile.ts)',
    },
    issuer: { zh: '请填写颁发机构', en: 'Issuing Organization' },
    isTemplate: true,
  },
];
