# DEYIF · 邓羽丰的个人网站

基于 **Vite + React + TypeScript + Tailwind CSS + Framer Motion** 重构的现代 Bento 风格个人主页，支持深浅双主题切换、中英双语切换、在线子路径项目导航及 Markdown 随笔/年度总结。

访问地址：[https://deyif.github.io/](https://deyif.github.io/)

## 内容编辑速查

- **个人简介 / 履历 / 技能 / 荣誉**：编辑 [`src/data/profile.ts`](src/data/profile.ts)
- **挂载子路径的在线应用（如 `/T-Soldier-Reborn/`）**：编辑 [`src/data/subpathApps.ts`](src/data/subpathApps.ts)
- **精选 GitHub 项目列表**：编辑 [`src/data/projects.ts`](src/data/projects.ts)
- **业余爱好 Bento 卡片**：编辑 [`src/data/hobbies.ts`](src/data/hobbies.ts)
- **随笔与年度总结**：在 [`src/content/posts/`](src/content/posts/) 下新增 `.md` 文件即可自动发布

## 本地开发与部署

```bash
npm install
npm run dev
npm run build
```

推送至 `main` 分支后，`.github/workflows/deploy.yml` 会自动构建并部署到 GitHub Pages。
