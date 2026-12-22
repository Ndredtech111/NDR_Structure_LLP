"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

/** Two small buttons — Light / Dark. Choice is saved in localStorage and applied via <html data-theme>. */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  const apply = (t: Theme) => {
    setTheme(t);
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem("ndr-theme", t); } catch {}
  };

  const btn = (t: Theme, label: string, icon: React.ReactNode) => (
    <button
      type="button"
      onClick={() => apply(t)}
      aria-pressed={theme === t}
      aria-label={label}
      title={label}
      className={`theme-btn ${theme === t ? "is-active" : ""}`}
    >
      {icon}
    </button>
  );

  return (
    <div role="group" aria-label="Colour theme" className={`theme-toggle ${className}`}>
      {btn("light", "Light mode", (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <g className="theme-rays"><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" /></g>
        </svg>
      ))}
      {btn("dark", "Dark mode", (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path className="theme-moon" d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
          <path className="theme-star" d="M17 4v3M15.5 5.5h3" />
        </svg>
      ))}
    </div>
  );
}
