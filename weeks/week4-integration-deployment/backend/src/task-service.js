import { createTask, listTasks, removeTask, toggleTask } from "./database.js";

export function getTasksPayload() {
  const tasks = listTasks().map((task) => ({
    ...task,
    done: Boolean(task.done)
  }));

  return {
    tasks,
    summary: {
      total: tasks.length,
      done: tasks.filter((task) => task.done).length,
      todo: tasks.filter((task) => !task.done).length
    }
  };
}

export function addTask(payload) {
  const title = payload.title?.trim();
  const notes = payload.notes?.trim() ?? "";

  if (!title) {
    return { error: "任务标题不能为空。" };
  }

  return { task: createTask({ title, notes }) };
}

export function flipTask(id) {
  const task = toggleTask(id);
  return task ? { task } : { error: "任务不存在。" };
}

export function deleteTask(id) {
  return removeTask(id) ? { deleted: true } : { error: "任务不存在。" };
}
