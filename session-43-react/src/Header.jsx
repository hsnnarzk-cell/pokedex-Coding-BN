import { Link } from "react-router";

const navLinkClass =
  "rounded-full px-3 py-2 text-sm font-semibold text-slate-200 transition hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400";

// function showTeamHelp() {
//   alert("Select the Pokemon you want on your team.");
// }

export default function Header({ teamCount = 0 }) {
  return (
    <header className="border-b border-slate-700/80 bg-slate-900/90 text-slate-100">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-slate-200 bg-slate-950"
          >
            <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-slate-200" />
            <span className="relative h-3 w-3 rounded-full border-2 border-slate-950 bg-rose-400" />
          </span>
          <span className="text-lg font-black tracking-tight text-white">
            My Pokédex
          </span>
        </div>

        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-1">
          <Link to="/" className={navLinkClass}>
            Field guide
          </Link>
          <Link to="/team" className={navLinkClass}>
            Team builder ({teamCount})
          </Link>
          {/* <button
            type="button"
            onClick={showTeamHelp}
            className={navLinkClass}
          >
            Team Help
          </button> */}
        </nav>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-6 pt-2 sm:px-6">
        <p className="mb-2 text-sm font-semibold text-emerald-300">Session 50</p>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Kanto Field Guide
        </h1>

        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href="#starter-pokemon"
            className="rounded-xl bg-purple-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-purple-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300"
          >
            Browse Pokémon
          </a>
        </div>
      </div>
    </header>
  );
}
