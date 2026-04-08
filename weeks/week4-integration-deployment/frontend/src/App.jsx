import React, { useEffect, useState } from "react";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:3001";

async function apiRequest(path, options = {}) {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    headers: {
      "Content-Type": "application/json"
    },
    ...options
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "请求失败");
  }

  return data;
}

export default function App() {
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [tasks, setTasks] = useState([]);
  const [summary, setSummary] = useState({ total: 0, done: 0, todo: 0 });
  const [statusText, setStatusText] = useState("正在连接后端...");
  const [isLoading, setIsLoading] = useState(true);

  async function loadTasks() {
    setIsLoading(true);

    try {
      const data = await apiRequest("/api/tasks");
      setTasks(data.tasks);
      setSummary(data.summary);
      setStatusText("联调成功。前端已经拿到后端数据。");
    } catch (error) {
      setStatusText(`连接失败：${error.message}`);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      await apiRequest("/api/tasks", {
        method: "POST",
        body: JSON.stringify({ title, notes })
      });
      setTitle("");
      setNotes("");
      setStatusText("新任务已通过 API 写进数据库。");
      await loadTasks();
    } catch (error) {
      setStatusText(`提交失败：${error.message}`);
    }
  }

  async function toggleTask(id) {
    await apiRequest(`/api/tasks/${id}/toggle`, {
      method: "PATCH"
    });
    await loadTasks();
  }

  async function deleteTask(id) {
    await apiRequest(`/api/tasks/${id}`, {
      method: "DELETE"
    });
    await loadTasks();
  }

  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">Week 4 · Integration + Deployment</p>
          <h1>全栈联调控制台</h1>
          <p className="hero-text">
            这一页的意义不只是“能看见任务列表”，而是让你确认：
            React 前端、Express 后端和 SQLite 数据库已经真的串起来了。
          </p>
        </div>
        <aside className="status-card">
          <p className="eyebrow">Connection</p>
          <h2>当前 API</h2>
          <p>{apiBaseUrl}</p>
          <div className="status-box">{statusText}</div>
        </aside>
      </header>

      <main className="grid">
        <section className="panel">
          <p className="eyebrow">Create</p>
          <h2>通过前端调用后端</h2>
          <form className="form" onSubmit={handleSubmit}>
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="输入一个需要联调验证的任务"
            />
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="写一点备注，比如这个请求对应哪个接口。"
            />
            <button type="submit">提交给后端 API</button>
          </form>
        </section>

        <section className="panel">
          <p className="eyebrow">Summary</p>
          <h2>数据库摘要</h2>
          <div className="stats">
            <article className="stat-card">
              <span>总任务</span>
              <strong>{summary.total}</strong>
            </article>
            <article className="stat-card">
              <span>已完成</span>
              <strong>{summary.done}</strong>
            </article>
            <article className="stat-card">
              <span>待办</span>
              <strong>{summary.todo}</strong>
            </article>
          </div>
        </section>

        <section className="panel panel--wide">
          <p className="eyebrow">Tasks</p>
          <h2>后端返回的数据</h2>
          {isLoading ? (
            <p>正在请求后端，请稍等。</p>
          ) : (
            <div className="task-list">
              {tasks.map((task) => (
                <article key={task.id} className="task-card">
                  <div>
                    <div className={task.done ? "task-title is-done" : "task-title"}>
                      {task.title}
                    </div>
                    <p>{task.notes || "这条任务没有备注。"}</p>
                    <p>创建时间：{new Date(task.createdAt).toLocaleString()}</p>
                  </div>
                  <div className="button-row">
                    <button type="button" onClick={() => toggleTask(task.id)}>
                      {task.done ? "改回待办" : "标记完成"}
                    </button>
                    <button type="button" onClick={() => deleteTask(task.id)}>
                      删除
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
