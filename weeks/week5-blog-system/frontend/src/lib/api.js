const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";

function getAuthToken() {
  return window.localStorage.getItem("blog_token");
}

export function hasAuthToken() {
  return Boolean(getAuthToken());
}

export function saveAuthToken(token) {
  window.localStorage.setItem("blog_token", token);
}

export function clearAuthToken() {
  window.localStorage.removeItem("blog_token");
}

async function request(path, options = {}) {
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {})
  };

  if (options.auth !== false) {
    const token = getAuthToken();

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers,
    ...options
  });

  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new Error(data?.message || data?.error || "请求失败");
  }

  return data;
}

export async function fetchPosts() {
  return request("/posts", { auth: false });
}

export async function fetchPostBySlug(slug) {
  return request(`/posts/${slug}`, { auth: false });
}

export async function fetchCategories() {
  return request("/categories", { auth: false });
}

export async function createPost(payload) {
  return request("/posts", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export async function register(payload) {
  return request("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
    auth: false
  });
}

export async function login(payload) {
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
    auth: false
  });
}

export async function fetchCurrentUser() {
  return request("/auth/me");
}

export async function fetchMyDiaries() {
  return request("/diaries");
}

export async function createDiary(payload) {
  return request("/diaries", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export { API_BASE_URL };
