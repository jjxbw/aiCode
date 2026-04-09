const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json"
    },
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
  return request("/posts");
}

export async function fetchPostBySlug(slug) {
  return request(`/posts/${slug}`);
}

export async function fetchCategories() {
  return request("/categories");
}

export async function createPost(payload) {
  return request("/posts", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export { API_BASE_URL };
