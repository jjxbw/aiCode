const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
const todoList = document.querySelector("#todo-list");
const emptyState = document.querySelector("#empty-state");
const totalCount = document.querySelector("#total-count");
const doneCount = document.querySelector("#done-count");
const filterButtons = document.querySelectorAll("[data-filter]");

let currentFilter = "all";
let nextId = 3;
const STORAGE_KEY = "codex.todoWorkshops.todos.v1";

const defaultTodos = [
  {
    id: 1,
    title: "看懂 HTML 基础标签",
    done: true,
    createdAt: Date.now() - 1000 * 60 * 60
  },
  {
    id: 2,
    title: "给页面加上按钮样式",
    done: false,
    createdAt: Date.now()
  }
];

let todos = defaultTodos;

function loadTodosFromStorage() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;

    // 兼容旧数据：createdAt 可能是数字也可能是字符串（Date 序列化结果）
    return parsed.map((t) => ({
      id: Number(t.id),
      title: String(t.title ?? ""),
      done: Boolean(t.done),
      createdAt: (() => {
        const asNumber = Number(t.createdAt);
        if (Number.isFinite(asNumber)) return asNumber;
        const asParsed = Date.parse(String(t.createdAt));
        return Number.isFinite(asParsed) ? asParsed : Date.now();
      })()
    }));
  } catch {
    return null;
  }
}

function saveTodosToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function setTodos(nextTodos) {
  todos = nextTodos;
  saveTodosToStorage();
  renderTodos();
}

const savedTodos = loadTodosFromStorage();
if (savedTodos) {
  todos = savedTodos;
  nextId = Math.max(3, ...todos.map((t) => Number(t.id) || 0)) + 1;
}

function getFilteredTodos() {
  if (currentFilter === "done") {
    return todos.filter((todo) => todo.done);
  }

  if (currentFilter === "todo") {
    return todos.filter((todo) => !todo.done);
  }

  return todos;
}

function updateMeta() {
  totalCount.textContent = String(todos.length);
  doneCount.textContent = String(todos.filter((todo) => todo.done).length);
}

function formatCreatedAt(ts) {
  return new Date(ts).toLocaleString("zh-CN", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function createTodoElement(todo) {
  const item = document.createElement("article");
  item.className = "todo-item";

  const content = document.createElement("div");
  const title = document.createElement("div");
  title.className = "todo-item__title";
  if (todo.done) {
    title.classList.add("is-done");
  }
  title.textContent = todo.title;
  content.append(title);

  const actions = document.createElement("div");
  actions.className = "todo-actions";

  const createdAtEl = document.createElement("time");
  createdAtEl.className = "todo-item__created-at";
  createdAtEl.dateTime = new Date(todo.createdAt).toISOString();
  createdAtEl.textContent = formatCreatedAt(todo.createdAt);
  content.append(createdAtEl);

  const toggleButton = document.createElement("button");
  toggleButton.className = "tiny-button";
  toggleButton.textContent = todo.done ? "改回待办" : "标记完成";
  toggleButton.addEventListener("click", () => {
    setTodos(
      todos.map((item) => (item.id === todo.id ? { ...item, done: !item.done } : item))
    );
  });

  const editButton = document.createElement("button");
  editButton.className = "tiny-button";
  editButton.textContent = "编辑";
  editButton.addEventListener("click", () => {
    const nextTitle = window.prompt("编辑任务标题", todo.title)?.trim();
    if (!nextTitle) return;

    setTodos(todos.map((item) => (item.id === todo.id ? { ...item, title: nextTitle } : item)));
  });

  const deleteButton = document.createElement("button");
  deleteButton.className = "tiny-button tiny-button--danger";
  deleteButton.textContent = "删除";
  deleteButton.addEventListener("click", () => {
    setTodos(todos.filter((item) => item.id !== todo.id));
  });

  actions.append(toggleButton, editButton, deleteButton);
  item.append(content, actions);
  return item;
}

function renderTodos() {
  const filteredTodos = getFilteredTodos();
  todoList.innerHTML = "";

  if (filteredTodos.length === 0) {
    emptyState.hidden = false;
  } else {
    emptyState.hidden = true;
    filteredTodos.forEach((todo) => {
      todoList.append(createTodoElement(todo));
    });
  }

  filterButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.filter === currentFilter);
  });

  updateMeta();
}

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = todoInput.value.trim();

  if (!title) {
    todoInput.focus();
    return;
  }

  const newTodo = {
    id: nextId,
    title,
    done: false,
    createdAt: Date.now()
  };
  nextId += 1;
  todoInput.value = "";
  setTodos([newTodo, ...todos]);
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    renderTodos();
  });
});

renderTodos();
