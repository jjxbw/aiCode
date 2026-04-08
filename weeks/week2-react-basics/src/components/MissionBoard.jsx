import React, { useState } from "react";

const initialTasks = [
  { id: 1, title: "理解组件是什么", done: true },
  { id: 2, title: "亲手改一次 useState", done: false },
  { id: 3, title: "用 map 渲染一个列表", done: false }
];

export function MissionBoard() {
  const [tasks, setTasks] = useState(initialTasks);
  const [draft, setDraft] = useState("");
  const [filter, setFilter] = useState("all");

  const visibleTasks = tasks.filter((task) => {
    if (filter === "done") {
      return task.done;
    }

    if (filter === "todo") {
      return !task.done;
    }

    return true;
  });

  function handleSubmit(event) {
    event.preventDefault();
    const title = draft.trim();

    if (!title) {
      return;
    }

    setTasks((currentTasks) => [
      {
        id: Date.now(),
        title,
        done: false
      },
      ...currentTasks
    ]);
    setDraft("");
  }

  function toggleTask(id) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  }

  function deleteTask(id) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
  }

  return (
    <section className="panel">
      <p className="eyebrow">Mini Project</p>
      <h2>React 任务板</h2>
      <p className="panel-text">
        这个组件把 React 的几个核心动作都串起来了：输入框绑定状态、提交表单、更新数组、重新渲染列表。
      </p>

      <form className="task-form" onSubmit={handleSubmit}>
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="输入一个新的 React 学习任务"
        />
        <button type="submit">添加</button>
      </form>

      <div className="filter-row">
        <button
          className={filter === "all" ? "is-active" : ""}
          onClick={() => setFilter("all")}
          type="button"
        >
          全部
        </button>
        <button
          className={filter === "todo" ? "is-active" : ""}
          onClick={() => setFilter("todo")}
          type="button"
        >
          待办
        </button>
        <button
          className={filter === "done" ? "is-active" : ""}
          onClick={() => setFilter("done")}
          type="button"
        >
          已完成
        </button>
      </div>

      <div className="task-list">
        {visibleTasks.map((task) => (
          <article key={task.id} className="task-card">
            <div>
              <div className={task.done ? "task-title is-done" : "task-title"}>
                {task.title}
              </div>
              <p>{task.done ? "这项任务已经收编成功。" : "这项任务还在排队上车。"}</p>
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
    </section>
  );
}
