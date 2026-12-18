---
title: "2026 年度总结与归档指南（Markdown 写作模板）"
titleEn: "2026 Annual Review & Writing Template"
date: "2026-12-15"
category: "Notes"
tags: ["Annual Review", "Template", "Life"]
summary: "如何在个人网站中用纯 Markdown 文件管理年度总结、技术笔记与随笔？这是一份可以直接复用的 2026 年度复盘模板。"
summaryEn: "A clean Markdown starter template for publishing annual reviews, technical notes, and essays directly on this site."
---

# 2026 年度总结（模板示例）

> 这篇文章同时演示了新版个人网站的 **Markdown 文章渲染能力**。你只需在 `src/content/posts/` 目录下新建 `.md` 文件，推送到 GitHub 后就会自动编译上线。

## 这一年的关键词

1. **AI Agent 工程化**：从零散的脚本走向有记忆、会主动触发的智能体系统（`dsh-kairos`、`Bubbles`）。
2. **创意与好玩**：做了 `gta6-life-hud` 摄影二创工具，翻新了个人网站，还做了一款让清洁工当主角的游戏。
3. **生活与热爱**：游戏、音乐、镜头里的日常瞬间。

## 年度清单示例

| 领域 | 2026 完成度 | 备注 |
| --- | --- | --- |
| 个人网站 v2 | ✅ 已上线 | Bento 网格 + 双语 + 子路径导航 |
| [魔王城夜班](https://deyif.github.io/castle-night-shift/) | ✅ 九区试玩版上线 | 110 个房间，拖把解谜与战斗 |
| 2026 Steam 回顾 | 📝 待补充 | 可把本地 `steam游戏.png` 放进 `public/img/` 引用 |

## 如何使用这个博客区？

在 `src/content/posts/` 中新建任意 `xxx.md`，顶部写好 Frontmatter：

```markdown
---
title: "你的中文标题"
titleEn: "Your English Title"
date: "2026-12-20"
category: "Essay"
tags: ["Tag1", "Tag2"]
summary: "一段简短摘要"
summaryEn: "Short English summary"
---
```

保存并 `git push`，GitHub Actions 会在 1 分钟内自动完成部署。
