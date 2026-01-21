"use client";

import { useEffect } from "react";

type ThemeMode = "light" | "dark";

const THEME_STORAGE_ID = "starter-theme-mode-v1";

const getInitialTheme = (): ThemeMode => {
  if (typeof window === "undefined") {
    return "light";
  }
  const saved = window.localStorage.getItem(THEME_STORAGE_ID);
  if (saved === "light" || saved === "dark") {
    return saved;
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

export default function ThemeToggle() {
  useEffect(() => {
    const initialTheme = getInitialTheme();
    document.documentElement.dataset.theme = initialTheme;
    window.localStorage.setItem(THEME_STORAGE_ID, initialTheme);
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const currentTheme: ThemeMode = root.dataset.theme === "dark" ? "dark" : "light";
    const nextTheme: ThemeMode = currentTheme === "dark" ? "light" : "dark";
    root.dataset.theme = nextTheme;
    window.localStorage.setItem(THEME_STORAGE_ID, nextTheme);
  };

  return (
    <button
      className="fixed right-6 top-6 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--border-muted)] bg-card-bg text-ui-two shadow-[var(--shadow-surface)] transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-float)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-two"
      type="button"
      aria-label="Toggle theme"
      onClick={toggleTheme}
    >
      <span className="theme-icon theme-icon-moon" aria-hidden="true">
        <MoonIcon />
      </span>
      <span className="theme-icon theme-icon-sun" aria-hidden="true">
        <SunIcon />
      </span>
    </button>
  );
}

function MoonIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="currentColor"
    >
      <path d="M21.75 14.4a8.38 8.38 0 0 1-9.8-10.1.75.75 0 0 0-1.03-.86A9.75 9.75 0 1 0 22.6 15.43a.75.75 0 0 0-.85-1.03Z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="currentColor"
    >
      <path d="M12 7.25a4.75 4.75 0 1 0 0 9.5 4.75 4.75 0 0 0 0-9.5ZM12 2.5a.75.75 0 0 1 .75-.75h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 12 2.5ZM12 21.25a.75.75 0 0 1 .75-.75h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1-.75-.75ZM3.5 12a.75.75 0 0 1 .75-.75h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 3.5 12ZM19.25 12a.75.75 0 0 1 .75-.75h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1-.75-.75ZM5.15 5.15a.75.75 0 0 1 1.06 0l.36.36a.75.75 0 0 1-1.06 1.06l-.36-.36a.75.75 0 0 1 0-1.06ZM17.43 17.43a.75.75 0 0 1 1.06 0l.36.36a.75.75 0 0 1-1.06 1.06l-.36-.36a.75.75 0 0 1 0-1.06ZM5.15 18.85a.75.75 0 0 1 0-1.06l.36-.36a.75.75 0 1 1 1.06 1.06l-.36.36a.75.75 0 0 1-1.06 0ZM17.43 6.57a.75.75 0 0 1 0-1.06l.36-.36a.75.75 0 0 1 1.06 1.06l-.36.36a.75.75 0 0 1-1.06 0Z" />
    </svg>
  );
}
