"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const device = window.matchMedia("(prefers-color-scheme: dark)");
    const read = () => setTheme((document.documentElement.dataset.theme as Theme) ?? (device.matches ? "dark" : "light"));
    read();
    device.addEventListener("change", read);
    return () => device.removeEventListener("change", read);
  }, []);

  const next: Theme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      onClick={(event) => {
        const apply = () => { document.documentElement.dataset.theme = next; };
        const root = document.documentElement;
        const box = event.currentTarget.getBoundingClientRect();
        root.style.setProperty("--from-x", `${box.left + box.width / 2}px`);
        root.style.setProperty("--from-y", `${box.top + box.height / 2}px`);
        // The new theme opens as a circle from the button, where the browser supports it.
        if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          document.startViewTransition(apply);
        } else {
          apply();
        }
        try { localStorage.setItem("theme", next); } catch { /* the choice lasts for this page only */ }
        setTheme(next);
      }}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
      </svg>
    </button>
  );
}
