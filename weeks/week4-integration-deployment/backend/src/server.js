import express from "express";
import { config, isAllowedOrigin } from "./config.js";
import { seedTasksIfEmpty } from "./database.js";
import { addTask, deleteTask, flipTask, getTasksPayload } from "./task-service.js";

const app = express();

seedTasksIfEmpty();

app.use((request, response, next) => {
  const origin = request.headers.origin;

  if (isAllowedOrigin(origin)) {
    response.setHeader("Access-Control-Allow-Origin", origin || config.clientOrigin);
  }

  response.setHeader("Access-Control-Allow-Methods", "GET,POST,PATCH,DELETE,OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (request.method === "OPTIONS") {
    response.status(204).end();
    return;
  }

  next();
});

app.use(express.json());

app.get("/api/health", (_request, response) => {
  response.json({
    ok: true,
    message: "Week 4 backend is awake."
  });
});

app.get("/api/tasks", (_request, response) => {
  response.json(getTasksPayload());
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
  const result = flipTask(Number(request.params.id));

  if (result.error) {
    response.status(404).json(result);
    return;
  }

  response.json(result);
});

app.delete("/api/tasks/:id", (request, response) => {
  const result = deleteTask(Number(request.params.id));

  if (result.error) {
    response.status(404).json(result);
    return;
  }

  response.json(result);
});

app.listen(config.port, () => {
  console.log(`Week 4 backend listening on http://localhost:${config.port}`);
});
