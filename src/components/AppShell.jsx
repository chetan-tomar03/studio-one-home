import { useState } from "react";
import { APP_META } from "../data/studioData.js";
import { Button } from "./ui/index.js";

function toggleTheme(theme, setTheme) {
  const next = theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem("studio-home-theme", next);
  } catch {
    /* ignore storage errors */
  }
  setTheme(next);
}

export default function AppShell({
  route,
  role,
  onRoleChange,
  attentionCount,
  children,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "light",
  );

  const visibleApps = APP_META.filter((a) => role.apps.includes(a.id));
  const hiddenApps = APP_META.filter((a) => !role.apps.includes(a.id));

  const currentLabel = (() => {
    if (route.page === "home") return "Home";
    if (route.page === "design-system") return "Design System";
    if (route.page === "client-call") return "Before the client call";
    return APP_META.find((a) => a.id === route.page)?.label ?? "Workspace";
  })();

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="shell">
      {menuOpen && (
        <div className="drawer-backdrop" onClick={closeMenu} aria-hidden="true" />
      )}

      <aside className={`sidebar ${menuOpen ? "sidebar--open" : ""}`} aria-label="Primary navigation">
        <a className="brand" href="#/" onClick={closeMenu}>
          <span className="brand-mark">
            <span className="brand-dot" aria-hidden="true" />
            Studio Home
          </span>
        </a>

        <nav className="nav-group" aria-label="Daily focus">
          <p className="nav-group-title">Workspace</p>
          <a
            className="nav-link"
            href="#/"
            aria-current={route.page === "home" ? "page" : undefined}
            onClick={closeMenu}
          >
            <span className="nav-link-left">
              <span aria-hidden="true">⌂</span>
              <span>Home</span>
            </span>
            <span className="nav-badge">{attentionCount}</span>
          </a>
          <a
            className="nav-link"
            href="#/clients/sunrise-foods"
            aria-current={route.page === "client-call" ? "page" : undefined}
            onClick={closeMenu}
          >
            <span className="nav-link-left">
              <span aria-hidden="true">◷</span>
              <span>Client Call Prep</span>
            </span>
            <span className="nav-badge">10m</span>
          </a>
        </nav>

        <nav className="nav-group" aria-label="Apps">
          <p className="nav-group-title">
            Apps ({visibleApps.length} of {APP_META.length})
          </p>
          {visibleApps.map((app) => (
            <a
              key={app.id}
              className="nav-link"
              href={app.path}
              aria-current={route.page === app.id ? "page" : undefined}
              onClick={closeMenu}
            >
              <span className="nav-link-left">
                <span aria-hidden="true">{app.icon}</span>
                <span>{app.label}</span>
              </span>
            </a>
          ))}
          {hiddenApps.length > 0 && (
            <p className="role-note" role="note">
              <strong>{role.shortLabel} view:</strong> {hiddenApps.map((a) => a.label).join(", ")}{" "}
              hidden — only assigned apps appear so daily navigation stays focused.
            </p>
          )}
        </nav>

        <nav className="nav-group" aria-label="System">
          <p className="nav-group-title">System</p>
          <a
            className="nav-link"
            href="#/design-system"
            aria-current={route.page === "design-system" ? "page" : undefined}
            onClick={closeMenu}
          >
            <span className="nav-link-left">
              <span aria-hidden="true">❖</span>
              <span>Design System</span>
            </span>
          </a>
        </nav>

        <div className="sidebar-footer">
          <div>
            <p className="t-xs" style={{ fontWeight: 600 }}>
              {role.name}
            </p>
            <p className="t-xs faint">{role.title}</p>
          </div>
          <div className="role-switch" role="group" aria-label="Preview user role">
            <button
              type="button"
              aria-pressed={role.id === "producer"}
              onClick={() => onRoleChange("producer")}
            >
              Producer (5)
            </button>
            <button
              type="button"
              aria-pressed={role.id === "editor"}
              onClick={() => onRoleChange("editor")}
            >
              Editor (2)
            </button>
          </div>
        </div>
      </aside>

      <div className="workspace">
        <header className="topbar">
          <div className="topbar-left">
            <Button
              size="sm"
              className="menu-btn"
              aria-label="Open navigation menu"
              onClick={() => setMenuOpen(true)}
            >
              ☰ Menu
            </Button>
            <div className="breadcrumb">
              <span className="topbar-hide-sm">Studio Home</span>
              <span className="topbar-hide-sm" aria-hidden="true">
                /
              </span>
              <strong>{currentLabel}</strong>
            </div>
          </div>

          <div className="topbar-right">
            <Button
              as="a"
              href="#/clients/sunrise-foods"
              size="sm"
              variant="ghost"
              className="topbar-hide-sm"
            >
              Next call in 10 min · Sunrise
            </Button>
            <Button
              size="sm"
              onClick={() => toggleTheme(theme, setTheme)}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? "Light mode" : "Dark mode"}
            </Button>
          </div>
        </header>

        <main className="page">{children}</main>
      </div>
    </div>
  );
}
