---
title: "从 2022 C++/Qt 到 2026 Three.js 3D 黏土世界：T-Soldier 重制开发手记"
titleEn: "From 2022 C++/Qt to a 2026 3D Clay Diorama: Remaking T-Soldier"
date: "2026-12-16"
category: "Devlog"
tags: ["Three.js", "R3F", "GameDev", "Remake"]
summary: "为什么我要把 2022 年夏天手搓的第一个 Qt 2D 小游戏，用 React Three Fiber 重构成 3D 俯视角黏土箱庭？这里记录了机制保留、手感升级与可扩展关卡设计。"
summaryEn: "Why I rebuilt my 2022 C++/Qt 2D game into a 3D miniature clay diorama with React Three Fiber—preserving its quirky mop mechanic while modernizing combat and level extensibility."
---

# 从 2022 C++/Qt 到 2026 Three.js 3D 黏土世界

2022 年夏天，我用 **C++ 和 Qt** 从零写了人生第一款小游戏——[**T-Soldier**](https://deyif.github.io/T-Soldier/)。那时候没有现成引擎，靠 `QTimer` 刷帧、`QPainter` 贴图，硬是拼出了一个 16×11 格子的 2D 俯视角冒险 Demo。

虽然界面很稚嫩，但里面藏着几个让我一直念念不忘的灵魂设定：

- **双角色致敬**：既可以选绿帽小兵，也能切白发猎魔人；
- **地形与武器解谜**：有的哥布林被深坑（`Hole`）围住，拿大师剑够不着，必须找到宝箱里的**古代兵装枪**（Blue Spear）隔坑刺穿；
- **「打完怪还得扫地」**：击败怪物后会留下残骸，必须拿**拖把**（Mop）把所有残骸扫成干净泥土，马琳公主才会认可你过关！

## 2026 重制版的三个升级目标

### 1. 微缩黏土箱庭（Clay Diorama）质感
受到 Switch 版《塞尔达传说：织梦岛》与《Tunic》的启发，新版 [`T-Soldier-Reborn`](https://deyif.github.io/T-Soldier-Reborn/) 采用 **Three.js + React Three Fiber** 搭建：

- 使用偏暖哑光/半清漆 PBR 黏土材质与实时软阴影；
- 窄视角（FOV 32°）俯视跟随相机，让整个棋盘看起来像摆在桌面上的微缩手工模型；
- 战争迷雾升级为悬浮在未探索格子上的「蓬松云团」，靠近时自动消散。

### 2. 现代动作手感
- **360° 平滑移动 + 碰撞滑行**：告别以前卡在方格边缘的生硬感；
- **Space 翻滚闪避**：带短暂无敌帧与 Q 弹挤压形变；
- **武器差异化**：大师剑三段弧形斩、古代兵装枪高穿透能量突刺、清洁拖把大范围泡沫清扫（还能回精力和回血）；
- **Web Audio 合成音效 + 打击顿帧**：零外部音频依赖，每次挥砍和扫地都有清脆的玩具感反馈。

### 3. 为后续自制关卡铺路
为了让未来能轻松往里面塞第 3 关、第 4 关，所有关卡都抽象成了**纯字符网格 + 配置表**（`src/levels/`），换一行 `theme: 'dungeon'` 就能把阳光草地切换成火把地牢。

欢迎直接在线试玩：[打开 T-Soldier Reborn →](https://deyif.github.io/T-Soldier-Reborn/)
