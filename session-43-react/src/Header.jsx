import { Link, useLocation } from "react-router";
import ThemeToggle from "./themeToggle.jsx";

// function showTeamHelp() {
//   alert("Select the Pokemon you want on your team.");
// }

export default function Header({ teamCount = 0, isDark = true, onToggleTheme }) {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  const navLinkClass = isDark
    ? "rounded-full px-3 py-2 text-sm font-semibold text-slate-200 transition hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
    : "rounded-full px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600";

  return (
    <header
      className={`border-b transition-colors ${
        isDark
          ? "border-slate-700/80 bg-slate-900/90 text-slate-100"
          : "border-slate-200/80 bg-white/90 text-slate-900"
      }`}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className={`relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 ${
              isDark
                ? "border-purple-300/80 bg-slate-950"
                : "border-purple-600/70 bg-white"
            }`}
          >
            <span
              className={`absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 ${
                isDark ? "bg-purple-300/80" : "bg-purple-600/70"
              }`}
            />
            <span
              className={`relative h-3 w-3 rounded-full border-2 ${
                isDark
                  ? "border-slate-950 bg-purple-400"
                  : "border-white bg-purple-600"
              }`}
            />
          </span>
          <span
            className={`text-lg font-black tracking-tight ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Pokédex
          </span>
        </div>

        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-1">
          <Link to="/" className={navLinkClass}>
            Field guide
          </Link>
          <Link to="/team" className={navLinkClass}>
            Team builder ({teamCount})
          </Link>
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
        </nav>
      </div>

      {isHomePage && (
        <div className="mx-auto max-w-6xl px-4 pb-6 pt-2 sm:px-6">
          <h1
            className={`text-3xl font-bold tracking-tight sm:text-5xl ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Pokédex Field Guide
          </h1>

          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              to="/team"
              className={`rounded-xl px-4 py-2 text-sm font-semibold text-white transition focus-visible:outline-2 focus-visible:outline-offset-2 ${
                isDark
                  ? "bg-purple-500 hover:bg-purple-400 focus-visible:outline-purple-300"
                  : "bg-purple-600 hover:bg-purple-500 focus-visible:outline-purple-600"
              }`}
            >
              Open Team Builder
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
