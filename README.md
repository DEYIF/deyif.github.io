# DEYIF · 邓羽丰的个人网站

基于 **Vite + React + TypeScript + Tailwind CSS + Framer Motion** 重构的现代 Bento 风格个人主页，支持深浅双主题切换、中英双语切换、在线子路径项目导航及 Markdown 随笔/年度总结。

访问地址：[https://deyif.github.io/](https://deyif.github.io/)

## 内容编辑速查

- **个人简介 / 履历 / 技能 / 荣誉**：编辑 [`src/data/profile.ts`](src/data/profile.ts)
- **在线应用**（如 [《魔王城夜班》](https://deyif.github.io/castle-night-shift/)）的入口由 [`src/data/subpathApps.ts`](src/data/subpathApps.ts) 管理
- **精选项目**见 [`src/data/projects.ts`](src/data/projects.ts)，未填写 `repoUrl` 的项目会隐藏 GitHub 按钮
- **业余爱好 Bento 卡片**：编辑 [`src/data/hobbies.ts`](src/data/hobbies.ts)
- **随笔与年度总结**：在 [`src/content/posts/`](src/content/posts/) 下新增 `.md` 文件即可自动发布

## 本地开发与部署

```bash
npm install
npm run dev
npm run build
```

推送至 `main` 分支后，`.github/workflows/deploy.yml` 会自动构建并部署到 GitHub Pages。

《魔王城夜班》随主站发布到 `/castle-night-shift/`。发布新版本时，先推送游戏代码，再把工作流中游戏检出步骤的 `ref` 更新为通过测试的提交哈希。
