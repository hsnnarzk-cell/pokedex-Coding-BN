import { TEAM_LIMIT } from "./useTeam.js"

const btn =
  "rounded-lg border border-purple-400/35 bg-slate-900 px-3 py-1.5 text-sm text-purple-100 enabled:hover:bg-purple-500/20 disabled:opacity-50"

export default function TeamSummary({
  members, captainId, pendingPokemon, onRemove, onClear, onCaptain, onReplace, onCancel,
}) {
  const choosingReplacement = Boolean(pendingPokemon)

  return (
    <section
      aria-label="Your team"
      className="space-y-3 rounded-xl border border-purple-400/40 bg-slate-900/90 p-4 text-white"
    >
      <div className="flex items-baseline justify-between">
        <h3 className="text-lg font-bold">Your team</h3>
        <p role="status" className="text-sm text-purple-200">
          {members.length} of {TEAM_LIMIT}
        </p>
      </div>

      {members.length === 0 && (
        <p className="text-sm text-slate-300">Your team is empty.</p>
      )}

      {members.length > 0 && (
        <ol className="space-y-2">
          {members.map(pokemon => (
            <li
              key={pokemon.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-700 bg-slate-800/90 px-3 py-2"
            >
              <div className="flex items-center gap-2">
                <span className="font-medium">{pokemon.name}</span>
                {pokemon.id === captainId && (
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">
                    Captain
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  className={btn}
                  aria-label={`Make ${pokemon.name} captain`}
                  disabled={choosingReplacement || pokemon.id === captainId}
                  onClick={() => onCaptain(pokemon.id)}
                >
                  Make captain
                </button>
                <button
                  type="button"
                  className={btn}
                  disabled={choosingReplacement}
                  onClick={() => onRemove(pokemon.id)}
                >
                  Remove {pokemon.name}
                </button>
              </div>
            </li>
          ))}
        </ol>
      )}

      {pendingPokemon && (
        <div
          role="group"
          aria-label="Replace a team member"
          className="space-y-2 rounded-lg border border-purple-400/50 bg-purple-950/50 p-3"
        >
          <p role="status" className="text-sm text-purple-100">
            {pendingPokemon.name} is waiting to join. Choose who to replace:
          </p>
          <div className="flex flex-wrap gap-2">
            {members.map(pokemon => (
              <button key={pokemon.id} type="button" className={btn} onClick={() => onReplace(pokemon.id)}>
                Replace {pokemon.name}
              </button>
            ))}
            <button type="button" className={btn} onClick={onCancel}>
              Cancel replacement
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        className={btn}
        onClick={onClear}
        disabled={choosingReplacement || members.length === 0}
      >
        Clear team
      </button>
    </section>
  )
}
