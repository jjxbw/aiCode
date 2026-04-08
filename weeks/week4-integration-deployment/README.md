# Week 4 · Integration + Deployment

这一周我们终于来到全栈开发最像“真实工作”的部分：

- 前端和后端怎么接起来
- 为什么会出现跨域、端口、环境变量这些烦人但重要的东西
- 本地能跑和真正上线之间，还差哪些步骤

你可以把这一周理解成：

- 前 3 周是在学做零件
- 第 4 周是在学装配、通电、开门营业

## 这周的核心目标

- 让 React 前端连上 Express 后端
- 通过环境变量切换 API 地址
- 理解跨域为什么会发生
- 学会“本地开发”和“生产部署”是两套不同环境
- 跑通一个最小部署思路

## 目录结构

- `frontend/`：React 客户端
- `backend/`：Express + SQLite API

## 本地联调怎么启动

先启动后端：

```bash
cd weeks/week4-integration-deployment/backend
cp .env.example .env
npm install
npm run dev
```

后端默认地址：

- `http://localhost:3001`

再启动前端：

```bash
cd weeks/week4-integration-deployment/frontend
cp .env.example .env
npm install
npm run dev
```

前端会通过 `VITE_API_BASE_URL` 去请求后端。

## 本地联调的脑内模型

1. 浏览器打开 React 页面
2. React 用 `fetch` 请求后端 API
3. Express 收到请求，去查 SQLite
4. Express 返回 JSON
5. React 用返回的数据更新页面

这就叫联调。

## 为什么会有跨域

因为浏览器像一个比较谨慎的保安。

如果页面来自：

- `http://localhost:5173`

却去请求：

- `http://localhost:3001`

浏览器会问一句：

"你俩不是同一个来源，我凭什么放行？"

所以后端需要明确告诉浏览器：

"这位前端同学是自己人，可以进。"

## 为什么要用环境变量

因为同一套前端代码，请求地址会变：

- 本地开发时请求 `http://localhost:3001`
- 上线后可能请求 `https://api.example.com`

如果把地址写死在代码里，部署时就会很痛苦。

环境变量就是“在不同环境下注入不同配置”。

## 这周建议你重点看

- `frontend/src/App.jsx`
- `backend/src/server.js`
- `frontend/.env.example`
- `backend/.env.example`

## 部署思路

最容易理解的部署拆法：

1. 前端部署到静态托管平台
   - 比如 Vercel / Netlify
2. 后端部署到能跑 Node 的平台
   - 比如 Railway / Render / 云服务器
3. 数据库存到后端可持久化的磁盘或换成 PostgreSQL
4. 把前端的 API 地址改成线上后端地址

## 本周目标

做完后，你应该能自己说清楚：

- 为什么本地联调时会有两个端口
- 为什么上线后要改环境变量
- 为什么“能跑在我电脑上”不等于“已经部署成功”
