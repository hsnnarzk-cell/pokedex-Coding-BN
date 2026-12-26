import { useEffect, useState } from "react";

const storageKey = "pokedex-theme";

function readInitialTheme() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === "light" || saved === "dark") return saved;
  } catch {}
  return "dark";
}

export default function ThemeToggle({ isDark, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`ml-1 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400 ${
        isDark
          ? "border-slate-600 bg-slate-800 text-slate-100 hover:bg-slate-700"
          : "border-slate-300 bg-slate-100 text-slate-800 hover:bg-slate-200"
      }`}
    >
      <span aria-hidden="true">{isDark ? "☀" : "☾"}</span>
      <span>{isDark ? "Light" : "Dark"}</span>
    </button>
  );
}
