import { useState } from "react";
import { Link } from "react-router";
import { getTypeBadgeClass } from "./typeStyles.js";

const secondaryButtonClass =
  "rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-sm font-semibold text-slate-100 hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400 disabled:cursor-not-allowed disabled:opacity-40";

function artworkUrl(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

export default function PokemonCard({
  pokemon,
  viewMode = "grid",
  isOpen,
  onToggleDetails,
  Details,
  isTeamMember,
  isCaptain,
  teamLocked,
  onToggleTeam,
}) {
  const [trainingLevel, setTrainingLevel] = useState(1);
  const types = String(pokemon.type || "")
    .split(" / ")
    .filter(Boolean);

  const listRow = (
    <article
      className={`flex items-center gap-3 rounded-2xl border p-3 transition ${
        isTeamMember
          ? "border-purple-400/70 bg-slate-900 ring-1 ring-purple-500/30"
          : "border-slate-700/80 bg-slate-900/90 hover:border-slate-600"
      }`}
    >
      <Link
        to={`/pokemon/${pokemon.id}`}
        className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-800/70 p-1.5 no-underline hover:no-underline"
      >
        <span className="absolute top-1 left-1.5 text-[10px] font-medium tabular-nums text-slate-400">
          #{String(pokemon.id).padStart(3, "0")}
        </span>
        <img
          src={artworkUrl(pokemon.id)}
          alt={`${pokemon.name} official artwork`}
          loading="lazy"
          className="h-14 w-14 object-contain"
        />
      </Link>

      <div className="min-w-0 flex-1 space-y-1.5">
        <Link
          to={`/pokemon/${pokemon.id}`}
          className="block truncate text-base font-bold text-white no-underline hover:text-purple-300 hover:no-underline"
        >
          {pokemon.name}
        </Link>
        <div className="flex flex-wrap gap-1.5">
          {types.map((typeName) => (
            <span
              key={typeName}
              className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${getTypeBadgeClass(typeName)}`}
            >
              {typeName}
            </span>
          ))}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          disabled={teamLocked && !isTeamMember}
          onClick={onToggleTeam}
          aria-label={
            isTeamMember
              ? `Remove ${pokemon.name} from team`
              : `Add ${pokemon.name} to team`
          }
          className={`whitespace-nowrap rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${
            isTeamMember
              ? "border-emerald-400/40 bg-emerald-400/15 text-emerald-200"
              : "border-slate-600 bg-slate-800 text-slate-100 hover:bg-slate-700"
          }`}
        >
          {isTeamMember ? "✓ In team" : "+ Add"}
        </button>

        <Link
          to={`/pokemon/${pokemon.id}`}
          aria-label={`Open ${pokemon.name} details`}
          className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-700 bg-slate-800/70 text-slate-300 no-underline hover:border-slate-500 hover:text-white hover:no-underline"
        >
          ↗
        </Link>
      </div>
    </article>
  );

  const gridCard = (
    <article
      className={`flex h-full flex-col rounded-2xl border p-4 shadow-sm transition-all hover:shadow-md ${
        isTeamMember
          ? "border-purple-400 bg-slate-900 ring-2 ring-purple-500/30"
          : "border-slate-700/80 bg-slate-900/95 hover:border-slate-600"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-slate-800 px-2.5 py-1 text-xs font-semibold tabular-nums text-slate-300">
          #{String(pokemon.id).padStart(3, "0")}
        </span>
        <div className="flex gap-1.5">
          {isCaptain && (
            <span className="rounded-full bg-amber-500 px-2.5 py-1 text-xs font-semibold text-slate-900">
              Captain
            </span>
          )}
          {isTeamMember && (
            <span className="rounded-full bg-purple-600 px-2.5 py-1 text-xs font-semibold text-white">
              On team
            </span>
          )}

          <button
            type="button"
            disabled={teamLocked && !isTeamMember}
            onClick={onToggleTeam}
            aria-label={
              isTeamMember
                ? `Remove ${pokemon.name} from team`
                : `Add ${pokemon.name} to team`
            }
            title={isTeamMember ? "Remove from team" : "Add to team"}
            className={`group inline-flex h-7 items-center overflow-hidden rounded-full border px-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400 disabled:cursor-not-allowed disabled:opacity-40 ${
              isTeamMember
                ? "border-slate-600 bg-slate-800 text-slate-200 hover:bg-slate-700"
                : "border-purple-500/70 bg-purple-600 text-white hover:bg-purple-500"
            }`}
          >
            <span aria-hidden="true" className="text-sm leading-none">
              {isTeamMember ? "−" : "+"}
            </span>
            <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-200 group-hover:ml-1.5 group-hover:max-w-[9rem] group-hover:opacity-100 group-focus-visible:ml-1.5 group-focus-visible:max-w-[9rem] group-focus-visible:opacity-100">
              {isTeamMember ? "Remove" : "Add to team"}
            </span>
          </button>
        </div>
      </div>

      <div className="mt-3 space-y-2">
        <h3 className="text-xl font-bold tracking-tight text-white">
          <Link
            to={`/pokemon/${pokemon.id}`}
            className="group flex w-full flex-col gap-3 no-underline underline-offset-4 transition hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
          >
            <span className="flex h-44 w-full items-center justify-center overflow-hidden rounded-xl bg-slate-800/70 p-3">
              <img
                src={artworkUrl(pokemon.id)}
                alt={`${pokemon.name} official artwork`}
                loading="lazy"
                className="h-full max-h-36 w-full max-w-36 object-contain"
              />
            </span>
            <span className="no-underline transition group-hover:text-purple-300 group-hover:no-underline">
              {pokemon.name}
            </span>
          </Link>
        </h3>

        <div className="flex flex-wrap gap-1.5">
          {types.map((typeName) => (
            <span
              key={typeName}
              className={`rounded-full border px-3 py-0.5 text-xs font-medium ${getTypeBadgeClass(typeName)}`}
            >
              {typeName}
            </span>
          ))}
        </div>
        <p className="text-sm leading-6 text-slate-300">{pokemon.description}</p>
      </div>

      <p className="mt-4 border-t border-slate-700/80 pt-3">
        <Link
          to={`/pokemon/${pokemon.id}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-purple-300 no-underline hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
        >
          Details <span aria-hidden="true">→</span>
        </Link>
      </p>

      {isOpen && (
        <div className="mt-4 space-y-3 border-t border-slate-700/80 pt-4">
          {Details ? (
            <Details key={pokemon.id} id={pokemon.id} />
          ) : (
            <p className="text-sm text-slate-300">Live facts will appear here.</p>
          )}

          <div className="rounded-xl border border-slate-700/80 bg-slate-800/70 p-3">
            <p className="font-semibold text-white" aria-live="polite">
              Training level {trainingLevel}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                className={secondaryButtonClass}
                disabled={trainingLevel === 1}
                onClick={() => setTrainingLevel((level) => Math.max(1, level - 1))}
              >
                −1
              </button>
              <button
                type="button"
                className={secondaryButtonClass}
                disabled={trainingLevel === 5}
                onClick={() => setTrainingLevel((level) => Math.min(5, level + 1))}
              >
                +1
              </button>
              <button
                type="button"
                className={secondaryButtonClass}
                onClick={() => setTrainingLevel(1)}
              >
                Reset level
              </button>
            </div>
          </div>
        </div>
      )}
    </article>
  );

  if (viewMode === "list") {
    return listRow;
  }

  return (
    <>
      <div className="md:hidden">{listRow}</div>
      <div className="hidden h-full md:block">{gridCard}</div>
    </>
  );
}
