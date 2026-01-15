---
title: "使用 Next.js 构建个人博客"
date: "2026-01-14"
excerpt: "手把手教你使用 Next.js 14 和 Markdown 构建一个现代化的个人博客。"
category: "技术"
tags: ["Next.js", "React", "TypeScript", "教程"]
---

## 前言

Next.js 是一个非常适合构建博客的框架，它支持静态生成（SSG），可以让博客拥有极快的加载速度。

## 项目结构

```
├── app/                 # Next.js App Router
│   ├── layout.tsx      # 全局布局
│   ├── page.tsx        # 首页
│   ├── posts/          # 文章页面
│   └── categories/     # 分类页面
├── content/
│   └── posts/          # Markdown 文章
├── lib/
│   └── posts.ts        # 文章处理逻辑
└── public/             # 静态资源
```

## 核心功能

### 1. Markdown 解析

使用 `gray-matter` 解析 frontmatter，`remark` 将 Markdown 转换为 HTML。

### 2. 静态生成

Next.js 的 `generateStaticParams` 可以在构建时生成所有文章页面。

### 3. 分类和标签

通过 frontmatter 中的 `category` 和 `tags` 字段实现文章分类。

## 总结

Next.js + Markdown 的组合非常适合个人博客，简单易维护，性能优秀。
