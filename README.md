# Full Stack Learning Camp

这是你的全栈学习仓库。

目前已经整理成按周划分的结构：

- `weeks/week1-frontend-basics`：前端基础
- `weeks/week2-react-basics`：React 基础
- `weeks/week3-node-database`：Node + 数据库
- `weeks/week4-integration-deployment`：联调 + 部署
- `weeks/week5-blog-system`：个人博客系统

## 当前学习顺序

1. 第 1 周：复盘前端基础
2. 第 2 周：开始 React
3. 第 3 周：Node + 数据库
4. 第 4 周：联调 + 部署
5. 第 5 周：个人博客系统

## 如何使用

### 第 1 周

直接打开：

- `weeks/week1-frontend-basics/index.html`

或在仓库根目录启动静态服务：

```bash
python3 -m http.server 8000
```

然后访问：

- `http://localhost:8000/weeks/week1-frontend-basics/`

### 第 2 周

进入目录后安装依赖并启动：

```bash
cd weeks/week2-react-basics
npm install
npm run dev
```

然后打开 Vite 提示的本地地址。

### 第 3 周

进入目录后安装依赖并启动：

```bash
cd weeks/week3-node-database
npm install
npm run dev
```

然后访问：

- `http://localhost:3001`

### 第 4 周

先启动后端：

```bash
cd weeks/week4-integration-deployment/backend
npm install
npm run dev
```

再启动前端：

```bash
cd weeks/week4-integration-deployment/frontend
npm install
npm run dev
```

然后打开前端启动后显示的本地地址。

### 第 5 周

后端：

```bash
cd weeks/week5-blog-system/backend
cp .env.example .env
```

配置好本地 MySQL 后，用 Maven 或 IDE 启动 Spring Boot。

前端：

```bash
cd weeks/week5-blog-system/frontend
cp .env.example .env
npm install
npm run dev
```

## 学习原则

- 先跑起来，再看代码
- 每学一个概念，就改一小段代码验证
- 框架是工具，核心是“数据如何驱动界面”
