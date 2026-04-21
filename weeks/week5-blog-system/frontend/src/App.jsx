import React, { useEffect, useState } from "react";
import { Link, Route, Routes, useNavigate, useParams } from "react-router-dom";
import { SiteLayout } from "./components/SiteLayout";
import {
  API_BASE_URL,
  clearAuthToken,
  createDiary,
  createPost,
  fetchCategories,
  fetchCurrentUser,
  fetchMyDiaries,
  fetchPostBySlug,
  fetchPosts,
  hasAuthToken,
  login,
  register,
  saveAuthToken
} from "./lib/api";

function HomePage() {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState("正在向后端要文章...");

  useEffect(() => {
    fetchPosts()
      .then((data) => {
        setPosts(data);
        setStatus("博客前台已经连上后端接口。");
      })
      .catch((error) => {
        setStatus(`加载失败：${error.message}`);
      });
  }, []);

  return (
    <section className="page-grid">
      <div className="hero-card">
        <p className="eyebrow">Week 5 · Blog System</p>
        <h1>个人博客系统</h1>
        <p className="hero-text">
          这是你的第一套“像样作品”。它不只是几个页面，而是一条完整内容链路：
          写作、保存、读取、展示、部署。
        </p>
        <div className="hint-box">{status}</div>
      </div>

      <aside className="side-card">
        <p className="eyebrow">Deploy</p>
        <h2>当前前后端分工</h2>
        <ul className="plain-list">
          <li>React 负责展示博客内容</li>
          <li>Spring Boot 负责处理文章 API</li>
          <li>MySQL 负责保存文章和分类</li>
          <li>Vercel 和 Railway 负责把它们带上网</li>
        </ul>
        <p className="tiny-text">当前 API 基地址：{API_BASE_URL}</p>
      </aside>

      <section className="panel panel--wide">
        <div className="section-head">
          <div>
            <p className="eyebrow">Posts</p>
            <h2>最新文章</h2>
          </div>
          <Link className="cta-link" to="/admin">
            去后台写文章
          </Link>
        </div>

        <div className="post-grid">
          {posts.map((post) => (
            <article key={post.id} className="post-card">
              <div className="post-meta">
                <span>{post.categoryName}</span>
                <span>{post.publishedAt?.slice(0, 10)}</span>
              </div>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <Link className="read-link" to={`/posts/${post.slug}`}>
                阅读全文
              </Link>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}

function PostPage() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [status, setStatus] = useState("正在加载文章...");

  useEffect(() => {
    fetchPostBySlug(slug)
      .then((data) => {
        setPost(data);
        setStatus("");
      })
      .catch((error) => {
        setStatus(`加载失败：${error.message}`);
      });
  }, [slug]);

  if (status) {
    return <div className="panel">{status}</div>;
  }

  if (!post) {
    return <div className="panel">这篇文章不存在。</div>;
  }

  return (
    <article className="article-shell">
      <p className="eyebrow">{post.categoryName}</p>
      <h1>{post.title}</h1>
      <p className="article-meta">
        作者：{post.authorName} · 发布时间：{post.publishedAt?.slice(0, 10)}
      </p>
      <div className="article-body">
        {post.content.split("\n").map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}

function AdminPage() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [status, setStatus] = useState("正在读取分类...");
  const [form, setForm] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    authorName: "DJ",
    categoryId: ""
  });

  useEffect(() => {
    fetchCategories()
      .then((data) => {
        setCategories(data);
        setStatus("你现在可以写文章了。");

        if (data.length > 0) {
          setForm((current) => ({
            ...current,
            categoryId: current.categoryId || String(data[0].id)
          }));
        }
      })
      .catch((error) => {
        setStatus(`分类加载失败：${error.message}`);
      });
  }, []);

  function updateField(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const created = await createPost({
        ...form,
        categoryId: Number(form.categoryId)
      });
      setStatus("文章已保存进数据库。博客像小报社一样开始运转了。");
      navigate(`/posts/${created.slug}`);
    } catch (error) {
      setStatus(`保存失败：${error.message}`);
    }
  }

  return (
    <section className="panel">
      <p className="eyebrow">Admin</p>
      <h1>博客后台</h1>
      <p className="tiny-text">{status}</p>
      <form className="editor-form" onSubmit={handleSubmit}>
        <input
          value={form.title}
          onChange={(event) => updateField("title", event.target.value)}
          placeholder="文章标题"
        />
        <input
          value={form.slug}
          onChange={(event) => updateField("slug", event.target.value)}
          placeholder="文章 slug，比如 spring-boot-blog"
        />
        <input
          value={form.authorName}
          onChange={(event) => updateField("authorName", event.target.value)}
          placeholder="作者名"
        />
        <select
          value={form.categoryId}
          onChange={(event) => updateField("categoryId", event.target.value)}
        >
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        <textarea
          value={form.excerpt}
          onChange={(event) => updateField("excerpt", event.target.value)}
          placeholder="文章摘要"
        />
        <textarea
          className="content-editor"
          value={form.content}
          onChange={(event) => updateField("content", event.target.value)}
          placeholder="正文内容，先用纯文本写就够了。"
        />
        <button type="submit">发布文章</button>
      </form>
    </section>
  );
}

function AuthPage({ currentUser, onAuthSuccess }) {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [status, setStatus] = useState("欢迎回来，先登录再写下你的日记。");
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: ""
  });

  useEffect(() => {
    if (currentUser) {
      navigate("/diary");
    }
  }, [currentUser, navigate]);

  function updateField(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const result = mode === "login"
        ? await login({
            email: form.email,
            password: form.password
          })
        : await register(form);

      saveAuthToken(result.token);
      onAuthSuccess(result.user);
      setStatus(mode === "login" ? "登录成功。" : "注册成功，欢迎来到你的私人写作角落。");
      navigate("/diary");
    } catch (error) {
      setStatus(error.message);
    }
  }

  return (
    <section className="panel auth-panel">
      <div className="section-head">
        <div>
          <p className="eyebrow">Auth</p>
          <h1>{mode === "login" ? "登录" : "注册"}</h1>
        </div>
        <button
          className="ghost-button"
          onClick={() => setMode(mode === "login" ? "register" : "login")}
          type="button"
        >
          {mode === "login" ? "去注册" : "去登录"}
        </button>
      </div>
      <p className="tiny-text">{status}</p>
      <form className="editor-form" onSubmit={handleSubmit}>
        {mode === "register" ? (
          <input
            value={form.username}
            onChange={(event) => updateField("username", event.target.value)}
            placeholder="用户名"
          />
        ) : null}
        <input
          value={form.email}
          onChange={(event) => updateField("email", event.target.value)}
          placeholder="邮箱"
        />
        <input
          type="password"
          value={form.password}
          onChange={(event) => updateField("password", event.target.value)}
          placeholder="密码，至少 6 位"
        />
        <button type="submit">{mode === "login" ? "登录" : "注册"}</button>
      </form>
    </section>
  );
}

function DiaryPage({ currentUser }) {
  const navigate = useNavigate();
  const [status, setStatus] = useState("正在读取你的日记...");
  const [diaries, setDiaries] = useState([]);
  const [form, setForm] = useState({
    title: "",
    content: ""
  });

  async function loadDiaries() {
    try {
      const data = await fetchMyDiaries();
      setDiaries(data);
      setStatus(data.length > 0 ? "这是只属于你的日记列表。" : "你还没有写过日记。");
    } catch (error) {
      setStatus(error.message);
    }
  }

  useEffect(() => {
    if (!currentUser) {
      navigate("/auth");
      return;
    }

    loadDiaries();
  }, [currentUser, navigate]);

  function updateField(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      await createDiary(form);
      setForm({ title: "", content: "" });
      setStatus("新的日记已经被好好收进你的私人抽屉。");
      await loadDiaries();
    } catch (error) {
      setStatus(error.message);
    }
  }

  return (
    <section className="page-grid">
      <section className="panel">
        <p className="eyebrow">Diary</p>
        <h1>{currentUser ? `${currentUser.username} 的日记本` : "我的日记"}</h1>
        <p className="tiny-text">{status}</p>
        <form className="editor-form" onSubmit={handleSubmit}>
          <input
            value={form.title}
            onChange={(event) => updateField("title", event.target.value)}
            placeholder="今天这篇日记想取什么标题"
          />
          <textarea
            className="content-editor"
            value={form.content}
            onChange={(event) => updateField("content", event.target.value)}
            placeholder="写下今天的想法、情绪、灵感或者流水账。"
          />
          <button type="submit">保存日记</button>
        </form>
      </section>

      <aside className="panel">
        <p className="eyebrow">My Entries</p>
        <h2>只属于你的内容</h2>
        <div className="diary-list">
          {diaries.map((entry) => (
            <article key={entry.id} className="diary-card">
              <h3>{entry.title}</h3>
              <p>{entry.content}</p>
              <p className="tiny-text">创建时间：{entry.createdAt?.replace("T", " ").slice(0, 16)}</p>
            </article>
          ))}
        </div>
      </aside>
    </section>
  );
}

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    if (!hasAuthToken()) {
      setCurrentUser(null);
      return;
    }

    fetchCurrentUser()
      .then((user) => setCurrentUser(user))
      .catch(() => setCurrentUser(null));
  }, []);

  function handleLogout() {
    clearAuthToken();
    setCurrentUser(null);
  }

  return (
    <SiteLayout currentUser={currentUser} onLogout={handleLogout}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/posts/:slug" element={<PostPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/auth" element={<AuthPage currentUser={currentUser} onAuthSuccess={setCurrentUser} />} />
        <Route path="/diary" element={<DiaryPage currentUser={currentUser} />} />
      </Routes>
    </SiteLayout>
  );
}
