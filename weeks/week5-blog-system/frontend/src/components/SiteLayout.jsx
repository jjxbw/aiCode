import React from "react";
import { Link, NavLink } from "react-router-dom";

export function SiteLayout({ children, currentUser, onLogout }) {
  return (
    <div className="site-shell">
      <header className="topbar">
        <Link className="brand" to="/">
          代码写作局
        </Link>
        <nav className="nav">
          <NavLink to="/">首页</NavLink>
          <NavLink to="/admin">写文章</NavLink>
          <NavLink to="/diary">我的日记</NavLink>
          {currentUser ? (
            <button className="nav-button" onClick={onLogout} type="button">
              退出 {currentUser.username}
            </button>
          ) : (
            <NavLink to="/auth">登录 / 注册</NavLink>
          )}
        </nav>
      </header>
      <main className="content">{children}</main>
    </div>
  );
}
