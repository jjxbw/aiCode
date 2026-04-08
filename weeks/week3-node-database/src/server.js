import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { seedTasksIfEmpty } from "./database.js";
import { addTask, deleteTask, getAllTasks, getTaskSummary, switchTask } from "./task-service.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = 3001;

seedTasksIfEmpty();

app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

app.get("/api/health", (_request, response) => {
  response.json({
    ok: true,
    message: "后端正在工作。厨房有火，仓库有货。"
  });
});

app.get("/api/tasks", (_request, response) => {
  response.json({
    tasks: getAllTasks(),
    summary: getTaskSummary()
  });
});

app.post("/api/tasks", (request, response) => {
  const result = addTask(request.body ?? {});

  if (result.error) {
    response.status(400).json(result);
    return;
  }

  response.status(201).json(result);
});

app.patch("/api/tasks/:id/toggle", (request, response) => {
  const id = Number(request.params.id);
  const result = switchTask(id);

  if (result.error) {
    response.status(404).json(result);
    return;
  }

  response.json(result);
});

app.delete("/api/tasks/:id", (request, response) => {
  const id = Number(request.params.id);
  const result = deleteTask(id);

  if (result.error) {
    response.status(404).json(result);
    return;
  }

  response.json(result);
});

app.listen(port, () => {
  console.log(`Week 3 server is running at http://localhost:${port}`);
});
