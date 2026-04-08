import { createTask, listTasks, removeTask, toggleTask } from "./database.js";

export function getTaskSummary() {
  const tasks = listTasks();

  return {
    total: tasks.length,
    done: tasks.filter((task) => task.done).length,
    todo: tasks.filter((task) => !task.done).length
  };
}

export function getAllTasks() {
  return listTasks();
}

export function addTask(input) {
  const title = input.title?.trim();
  const notes = input.notes?.trim() ?? "";

  if (!title) {
    return {
      error: "任务标题不能为空。数据库不是许愿池，空任务它也没法存。"
    };
  }

  const task = createTask({ title, notes });
  return { task };
}

export function switchTask(id) {
  const task = toggleTask(id);

  if (!task) {
    return {
      error: "没有找到这条任务。可能它已经被删掉了。"
    };
  }

  return { task };
}

export function deleteTask(id) {
  const deleted = removeTask(id);

  if (!deleted) {
    return {
      error: "删除失败，因为这条任务不存在。"
    };
  }

  return { deleted: true };
}
