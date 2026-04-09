import React from "react";
import { Link, NavLink } from "react-router-dom";

export function SiteLayout({ children }) {
  return (
    <div className="site-shell">
      <header className="topbar">
        <Link className="brand" to="/">
          代码写作局
        </Link>
        <nav className="nav">
          <NavLink to="/">首页</NavLink>
          <NavLink to="/admin">写文章</NavLink>
        </nav>
      </header>
      <main className="content">{children}</main>
    </div>
  );
}
