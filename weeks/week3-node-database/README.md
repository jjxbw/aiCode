# Week 3 · Node + Database

这一周我们从“页面会动”升级到“数据会落地”。

如果说前端像餐厅前台，这一周就是去厨房和仓库报到：

- `Node.js`：让 JavaScript 跑在服务器上
- `Express`：帮你更顺手地接住 HTTP 请求
- `SQLite`：一个轻量数据库，像练手版仓库

## 这一周你要抓住什么

- 路由：不同 URL 对应不同功能
- HTTP 方法：`GET`、`POST`、`PATCH`、`DELETE`
- 请求和响应：客户端说什么，服务端回什么
- 数据库表：把任务真正存下来
- SQL：对数据库说“查、加、改、删”
- 分层：路由、业务逻辑、数据访问别搅成一锅粥

## 这个工程里有什么

- `src/server.js`：后端入口
- `src/database.js`：数据库初始化和查询函数
- `src/task-service.js`：任务相关业务逻辑
- `public/index.html`：一个极简管理台，方便你直接看见接口效果

## 如何启动

```bash
cd weeks/week3-node-database
npm install
npm run dev
```

启动后打开：

- [http://localhost:3001](http://localhost:3001)

接口示例：

- `GET /api/health`
- `GET /api/tasks`
- `POST /api/tasks`
- `PATCH /api/tasks/:id/toggle`
- `DELETE /api/tasks/:id`

## 学习建议

1. 先打开页面点几下，感受数据真的被保存了
2. 再看 `server.js`，理解接口是怎么接请求的
3. 然后看 `database.js`，理解数据库文件、建表和 SQL
4. 最后看 `task-service.js`，理解“业务逻辑”为什么值得单独拆出来

## 本周目标

做完后，你应该能自己讲清楚：

- 浏览器发请求时，后端到底收到了什么
- 为什么数据库比数组更适合存长期数据
- 一个 CRUD 接口从路由到 SQL 到响应的完整流程
