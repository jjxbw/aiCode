import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const dataDir = join(__dirname, "../data");
const dbPath = join(dataDir, "camp.sqlite");

mkdirSync(dirname(dbPath), { recursive: true });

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

function normalizeTask(row) {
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
  const statement = db.prepare(`
    SELECT id, title, notes, done, created_at, updated_at
    FROM tasks
    ORDER BY created_at DESC, id DESC
  `);

  return statement.all().map(normalizeTask);
}

export function getTaskById(id) {
  const statement = db.prepare(`
    SELECT id, title, notes, done, created_at, updated_at
    FROM tasks
    WHERE id = ?
  `);
  const row = statement.get(id);
  return row ? normalizeTask(row) : null;
}

export function createTask({ title, notes }) {
  const now = new Date().toISOString();
  const statement = db.prepare(`
    INSERT INTO tasks (title, notes, done, created_at, updated_at)
    VALUES (?, ?, 0, ?, ?)
  `);
  const result = statement.run(title, notes, now, now);
  return getTaskById(result.lastInsertRowid);
}

export function toggleTask(id) {
  const task = getTaskById(id);

  if (!task) {
    return null;
  }

  const statement = db.prepare(`
    UPDATE tasks
    SET done = ?, updated_at = ?
    WHERE id = ?
  `);
  statement.run(task.done ? 0 : 1, new Date().toISOString(), id);
  return getTaskById(id);
}

export function removeTask(id) {
  const statement = db.prepare("DELETE FROM tasks WHERE id = ?");
  const result = statement.run(id);
  return result.changes > 0;
}

export function seedTasksIfEmpty() {
  const countStatement = db.prepare("SELECT COUNT(*) AS count FROM tasks");
  const { count } = countStatement.get();

  if (count > 0) {
    return;
  }

  const sampleTasks = [
    {
      title: "理解后端的职责",
      notes: "记住一句话：后端主要负责规则、数据和安全。"
    },
    {
      title: "看懂第一条 SQL",
      notes: "把 SELECT、INSERT、UPDATE、DELETE 当成数据库世界的四个基础招式。"
    },
    {
      title: "用 API 改一次数据库",
      notes: "点一下按钮，让数据进数据库，再从数据库回到页面。"
    }
  ];

  sampleTasks.forEach((task) => {
    createTask(task);
  });
}

export function resetDatabase() {
  db.exec("DELETE FROM tasks;");
  seedTasksIfEmpty();
}
