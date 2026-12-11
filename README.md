# 我的个人博客

使用 Hexo 和自定义主题 `fieldnotes` 搭建。首页汇总最新文章，学习笔记按主题浏览，另有论文阅读、科研记录、项目展示和关于我。

## 本地预览

使用 Node.js 24 LTS。在项目目录运行以下命令，然后打开 [本地博客](http://localhost:4000)。

```bash
npm ci
npm run server
```

`npm run build` 将网站生成为 `public/` 下的静态文件。

## 写文章

在 `source/_posts/` 新建 Markdown 文件，例如 `agent-tool-loop.md`。用文件开头的配置选择栏目和主题，随后写正文。

```markdown
---
title: Agent 的工具调用循环
date: 2026-12-11 12:00:00
description: 记录模型如何选择工具，并根据执行结果决定下一步。
section: notes
topic: agent
categories:
  - 学习笔记
  - Agent
---

在这里写正文。
```

| 栏目 | `section` | 访问路径 |
| --- | --- | --- |
| 学习笔记 | `notes` | `/notes/` |
| 论文阅读 | `papers` | `/papers/` |
| 科研记录 | `research` | `/research/` |
| 项目展示 | `projects` | `/projects/` |

学习笔记的 `topic` 决定文章显示在哪个专题页。其他栏目的文章填写 `section` 即可，`categories` 填对应的中文栏目名。

| 专题 | `topic` | 访问路径 |
| --- | --- | --- |
| 深度学习 | `deep-learning` | `/notes/deep-learning/` |
| 大语言模型 | `llm` | `/notes/llm/` |
| 强化学习 | `reinforcement-learning` | `/notes/reinforcement-learning/` |
| 大模型后训练 | `post-training` | `/notes/post-training/` |
| Agent | `agent` | `/notes/agent/` |

编辑 `source/about/index.md` 更新关于我页面，编辑 `_config.yml` 调整站点标题和描述。

## 发布到 GitHub Pages

1. 在 GitHub 创建仓库。如果希望博客使用个人主页地址 `用户名.github.io`，将仓库命名为 `用户名.github.io`。普通仓库的默认博客地址为 `用户名.github.io/仓库名`。
2. 将源码推送到仓库的 `main` 分支，包含 `package-lock.json` 和 `.github/workflows/pages.yml`。
3. 打开仓库的 **Settings → Pages**，将 **Source** 设为 **GitHub Actions**。在 **Actions → Deploy Hexo to GitHub Pages** 手动运行一次，完成后打开部署记录中的网址。

首次从本地推送时，可以在博客目录执行以下命令。将 `USERNAME` 和 `REPOSITORY` 换成你的 GitHub 用户名和仓库名。

```bash
git init -b main
git add .
git commit -m "Create Hexo blog"
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

之后推送到 `main` 会自动发布。工作流从 GitHub Pages 读取站点地址，并为项目仓库自动设置子路径。参见 [Hexo 的 GitHub Pages 部署文档](https://hexo.io/zh-cn/docs/github-pages)。
