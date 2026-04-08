import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const dataDir = join(__dirname, "../data");
const dbPath = join(dataDir, "integration.sqlite");

mkdirSync(dataDir, { recursive: true });

const db = new DatabaseSync(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    notes TEXT NOT NULL DEFAULT '',
    done INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
`);

function toTask(row) {
  return {
    id: row.id,
    title: row.title,
    notes: row.notes,
    done: Boolean(row.done),
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

export function listTasks() {
  return db
    .prepare(`
      SELECT id, title, notes, done, created_at, updated_at
      FROM tasks
      ORDER BY created_at DESC, id DESC
    `)
    .all()
    .map(toTask);
}

export function createTask({ title, notes }) {
  const now = new Date().toISOString();
  const result = db
    .prepare(`
      INSERT INTO tasks (title, notes, done, created_at, updated_at)
      VALUES (?, ?, 0, ?, ?)
    `)
    .run(title, notes, now, now);

  return db
    .prepare(`
      SELECT id, title, notes, done, created_at, updated_at
      FROM tasks
      WHERE id = ?
    `)
    .get(result.lastInsertRowid);
}

export function toggleTask(id) {
  const existing = db
    .prepare("SELECT id, done FROM tasks WHERE id = ?")
    .get(id);

  if (!existing) {
    return null;
  }

  db.prepare(`
    UPDATE tasks
    SET done = ?, updated_at = ?
    WHERE id = ?
  `).run(existing.done ? 0 : 1, new Date().toISOString(), id);

  return db
    .prepare(`
      SELECT id, title, notes, done, created_at, updated_at
      FROM tasks
      WHERE id = ?
    `)
    .get(id);
}

export function removeTask(id) {
  return db.prepare("DELETE FROM tasks WHERE id = ?").run(id).changes > 0;
}

export function seedTasksIfEmpty() {
  const row = db.prepare("SELECT COUNT(*) AS count FROM tasks").get();

  if (row.count > 0) {
    return;
  }

  [
    {
      title: "前端连上后端 API",
      notes: "把 fetch 跑通，比盯着控制台发呆强。"
    },
    {
      title: "看懂跨域为什么出现",
      notes: "不是后端坏了，是浏览器在站岗。"
    },
    {
      title: "用环境变量切 API 地址",
      notes: "本地和线上不是一个世界。"
    }
  ].forEach((task) => {
    createTask(task);
  });
}

export function resetDatabase() {
  db.exec("DELETE FROM tasks;");
  seedTasksIfEmpty();
}
