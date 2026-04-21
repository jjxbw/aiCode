# Week 5 · Personal Blog System

这一周我们不再只做练习组件或练习接口，而是开始做一个像样的作品：

- 前端：React
- 后端：Spring Boot
- 数据库：MySQL
- 前端部署：Vercel
- 后端部署：Railway

你可以把这一周理解成：

- 前 4 周是在练单项技能
- 第 5 周是在开始做作品集级别的项目

## 这周你会做什么

- 搭一个博客首页
- 展示文章列表和文章详情
- 做一个简单的后台写文章页面
- 用户注册与登录
- 私人日记编写与查看
- 用 Spring Boot 提供文章 API
- 用 MySQL 存文章和分类
- 为 Vercel 和 Railway 准备部署配置

## 目录结构

- `frontend/`：React 博客前端
- `backend/`：Spring Boot 博客后端

## 最重要的系统认知

博客系统不是“页面 + 接口”的拼盘，它其实只有一条主线：

1. 作者在后台创建文章
2. 后端校验并保存到 MySQL
3. 前端读取文章列表和详情
4. 用户在博客前台浏览内容

也就是说，这个项目最核心的东西不是炫酷动效，而是：

- 内容模型
- API 设计
- 数据存储
- 部署链路
- 用户身份

## 本地开发顺序

### 1. 启动 MySQL

先准备一个本地数据库，比如：

- 数据库名：`aicode_blog`
- 用户名：`root`
- 密码：你自己的本地密码

### 2. 启动后端

```bash
cd weeks/week5-blog-system/backend
cp .env.example .env
```

把 `.env` 里的数据库连接改成你自己的本地 MySQL。

然后用你本机的 Maven 或 IDE 启动 Spring Boot。

默认端口：

- `http://localhost:8080`

### 3. 启动前端

```bash
cd weeks/week5-blog-system/frontend
cp .env.example .env
npm install
npm run dev
```

默认前端会请求：

- `http://localhost:8080/api`

## 为什么这一周选 Spring Boot

因为当项目开始变成“真实业务”时，Java 后端的这些优势会很明显：

- 结构清晰
- 生态成熟
- 配置规范
- 很适合做中大型业务系统

你会慢慢感觉到，Spring Boot 像一间很讲秩序的大厨房。

## 部署路线

### 前端到 Vercel

- 构建命令：`npm run build`
- 输出目录：`dist`
- 环境变量：`VITE_API_BASE_URL`
- 已附带 `frontend/vercel.json`，确保 React 路由刷新时仍然回到前端入口

### 后端到 Railway

- Railway 读取 Java 项目并构建 Spring Boot 应用
- 环境变量里配置 MySQL 连接
- 如果使用 Railway MySQL 插件，记得把连接参数映射进 Spring 配置
- 已附带 `backend/Dockerfile`，让 Railway 可以稳定构建 Spring Boot 服务

## 当前工程包含的内容

- 文章列表页
- 文章详情页
- 简易博客管理页
- 用户注册 / 登录接口
- 用户个人日记接口
- 文章 API
- 分类 API
- 跨域配置
- MySQL 配置模板
- `schema.sql` 建表脚本
- `data.sql` 初始博客数据

## 当前工程未完成的部分

- 登录鉴权
- 评论系统
- 富文本编辑器
- 图片上传
- SEO 深化

这些是后续可以继续扩展的高级版本。

## 本周目标

做完后，你应该能自己说明白：

- 一篇博客文章从后台发布到前台展示，中间经过了哪些环节
- Spring Boot、MySQL、React 三者如何配合
- 为什么部署时最容易出问题的是环境变量、数据库连接和跨域

## SQL 文件说明

后端项目已经补上了两份 SQL：

- [schema.sql](/Users/djin/workspace/aiCode/codex/weeks/week5-blog-system/backend/src/main/resources/schema.sql)
- [data.sql](/Users/djin/workspace/aiCode/codex/weeks/week5-blog-system/backend/src/main/resources/data.sql)

你可以把它们理解成：

- `schema.sql`：告诉数据库“仓库里有哪些货架”
- `data.sql`：告诉数据库“先放两篇样例文章进去”

当前 Spring Boot 配置会在启动时自动执行这两份 SQL。

如果你想手动执行，也可以在 MySQL 里先创建数据库：

```sql
CREATE DATABASE aicode_blog CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

然后导入这两份脚本。

## 新增的用户与日记系统

现在项目已经补上了两套新能力：

- 用户系统：注册、登录、获取当前用户
- 日记系统：写日记、查看自己的日记

对应表结构是：

- `users`
- `user_sessions`
- `diary_entries`

你可以把它想成：

- `users`：谁在用系统
- `user_sessions`：谁现在处于登录状态
- `diary_entries`：这个人写过什么

当前版本里，用户通过 token 会话访问自己的日记。

## 新增接口

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/diaries`
- `POST /api/diaries`

这套接口的目标很直接：

- 先确认“你是谁”
- 再确认“哪些内容属于你”

## 官方部署参考

- Vercel 环境变量文档：[Vercel Docs](https://vercel.com/docs/environment-variables)
- Railway Spring Boot 指南：[Railway Docs](https://docs.railway.com/guides/spring-boot)
- Spring Boot MySQL 配置参考：[Spring Boot Docs](https://docs.spring.io/spring-boot/how-to/data-access.html)
