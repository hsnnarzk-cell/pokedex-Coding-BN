// export default function PokemonCard() {
//   const name = "Bulbasaur";

//   return (
//     <article className="p-4 border rounded-md">
//       <h2 className="text-red-300 hover:text-blue-400">{name}</h2>
//       <p className="text-slate-300">A Grass-type starter Pokémon.</p>
//       {/* <input type="text" className="border border-white rounded-md focus:border-emerald-500 outline-0 ring-0" /> */}
//       <button className="bg-red-300 text-slate-700 px-4 py-2 rounded-md">
//         See Pokemon Detail
//       </button>
//     </article>
//   );
// }

import { useState } from "react";
import { Link } from "react-router";

const secondaryButtonClass =
  "rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-sm font-semibold text-slate-100 hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400 disabled:cursor-not-allowed disabled:opacity-40";
const primaryButtonClass =
  "rounded-lg border border-purple-500 bg-purple-600 px-3 py-2 text-sm font-semibold text-white hover:bg-purple-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400";

function artworkUrl(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

export default function PokemonCard({
  pokemon,
  isOpen,
  onToggleDetails,
  Details,
  isTeamMember,
  isCaptain,
  teamLocked,
  onToggleTeam,
}) {
  const [trainingLevel, setTrainingLevel] = useState(1);
  const types = String(pokemon.type || "").split(" / ") .filter(Boolean);


  return (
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
            aria-label={isTeamMember ? `Remove ${pokemon.name} from team` : `Add ${pokemon.name} to team`}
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
            className="group flex w-full flex-col gap-3 underline-offset-4 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
          >
            <span className="flex h-44 w-full items-center justify-center overflow-hidden rounded-xl bg-slate-800/70 p-3">
              <img
                src={artworkUrl(pokemon.id)}
                alt={`${pokemon.name} official artwork`}
                loading="lazy"
                className="h-full w-full max-h-36 max-w-36 object-contain"
              />
          </span>
          <span className="transition group-hover:text-purple-300 group-hover:underline">
             {pokemon.name}
        </span>
      </Link>
    </h3>


        <div className="flex flex-wrap gap-1.5">
          {types.map((typeName) => (
            <span
              key={typeName}
              className="rounded-full border border-purple-400/30 bg-purple-500/15 px-2.5 py-0.5 text-xs font-semibold text-purple-200"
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
          className="inline-flex items-center gap-2 text-sm font-semibold text-purple-300 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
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
}
