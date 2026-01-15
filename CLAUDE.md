# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 常用命令

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建生产版本
npm run build

# 启动生产服务
npm start

# 代码检查
npm run lint
```

## 项目架构

这是一个基于 Next.js 14 (App Router) 的个人博客系统，使用 Markdown 文件管理内容。

### 核心模块

- **`lib/posts.ts`** - 文章处理核心逻辑，包括读取、解析 Markdown 文件，获取分类/标签统计
- **`app/`** - Next.js App Router 页面
- **`content/posts/`** - Markdown 文章存放目录

### 数据流

1. Markdown 文件存放在 `content/posts/` 目录
2. `lib/posts.ts` 使用 `gray-matter` 解析 frontmatter，`remark` 转换为 HTML
3. 页面组件调用 `getAllPosts()` 和 `getPostBySlug()` 获取数据
4. 构建时通过 `generateStaticParams()` 静态生成所有页面

### 文章格式

Markdown 文件需包含以下 frontmatter：

```yaml
---
title: "文章标题"
date: "2026-01-15"
excerpt: "文章摘要"
category: "分类名"
tags: ["标签1", "标签2"]
---
```

## 配置说明

- **`next.config.js`** - 配置了 `output: 'export'` 用于静态导出
- **`tailwind.config.js`** - Tailwind CSS 配置，扫描 `app/` 和 `components/` 目录
