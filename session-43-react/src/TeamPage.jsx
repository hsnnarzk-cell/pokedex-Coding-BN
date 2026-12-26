import { Link } from "react-router";
import { teamLimit } from "./useTeam.js";

function artworkUrl(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

function TypeBadges({ type, isDark }) {
  const types = String(type || "")
    .split(" / ")
    .map((t) => t.trim())
    .filter(Boolean);

  return (
    <div className="flex flex-wrap gap-1.5">
      {types.map((t) => (
        <span
          key={t}
          className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
            isDark
              ? "border-purple-400/30 bg-purple-950/60 text-purple-200"
              : "border-purple-300 bg-purple-50 text-purple-800"
          }`}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

export default function TeamPage({
  members,
  captainId,
  pendingPokemon,
  onRemove,
  onCaptain,
  onReplace,
  onCancel,
  onClear,
  isDark = true,
}) {
  const choosingReplacement = Boolean(pendingPokemon && members.length > 0);

  const cardTone = isDark
    ? "border-purple-400/40 bg-slate-900/90 text-white"
    : "border-purple-200 bg-white text-slate-900";

  const actionBtnClass = isDark
    ? "rounded-lg border border-purple-400/35 bg-slate-950/70 px-2.5 py-1.5 text-xs font-medium text-purple-100 enabled:hover:bg-purple-500/20 disabled:opacity-45"
    : "rounded-lg border border-purple-300 bg-purple-50 px-2.5 py-1.5 text-xs font-medium text-purple-900 enabled:hover:bg-purple-100 disabled:opacity-45";

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 space-y-6 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1
            className={`text-4xl font-black tracking-tight ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Your team
          </h1>
          <p className={isDark ? "text-purple-200" : "text-slate-600"}>
            Manage your squad, captain, and replacements.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <p
            role="status"
            className={`text-sm font-medium ${
              isDark ? "text-purple-200" : "text-slate-600"
            }`}
          >
            {members.length} of {teamLimit}
          </p>

          <button
            type="button"
            disabled={choosingReplacement || members.length === 0}
            onClick={onClear}
            className={`rounded-lg border px-3 py-2 text-sm font-medium disabled:opacity-45 ${
              isDark
                ? "border-purple-400/35 bg-slate-900 text-purple-100 enabled:hover:bg-purple-500/20"
                : "border-slate-300 bg-white text-slate-800 enabled:hover:bg-slate-100"
            }`}
          >
            Clear team
          </button>

          <Link
            to="/"
            className="inline-flex items-center rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-500"
          >
            Browse the roster
          </Link>
        </div>
      </div>

            {choosingReplacement && (
        <div
          role="group"
          aria-label="Replace a team member"
          className={`space-y-2.5 rounded-xl border p-4 transition-colors ${
            isDark
              ? "border-purple-400/50 bg-purple-950/55 text-purple-50"
              : "border-purple-300 bg-purple-50 text-slate-900"
          }`}
        >
          <p role="status" className="text-sm font-semibold">
            {pendingPokemon.name} is waiting to join. Choose who to replace:
          </p>
          <div className="flex flex-wrap gap-2">
            {members.map((pokemon) => (
              <button
                key={pokemon.id}
                type="button"
                className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
                  isDark
                    ? "border-purple-400/40 bg-slate-900/90 text-purple-100 hover:bg-purple-500/25"
                    : "border-purple-300 bg-white text-slate-900 hover:bg-purple-100"
                }`}
                onClick={() => onReplace(pokemon.id)}
              >
                Replace {pokemon.name}
              </button>
            ))}
            <button
              type="button"
              className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
                isDark
                  ? "border-slate-600 bg-slate-900/70 text-slate-200 hover:bg-slate-800"
                  : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
              }`}
              onClick={onCancel}
            >
              Cancel replacement
            </button>
          </div>
        </div>
      )}


      {members.length === 0 ? (
        <p className={`text-sm ${isDark ? "text-slate-300" : "text-slate-600"}`}>
          Your team is empty.
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {members.map((pokemon) => {
            const isCaptain = pokemon.id === captainId;

            return (
              <li key={pokemon.id}>
                <article
                  className={`flex h-full items-center gap-4 rounded-xl border p-4 ${cardTone}`}
                >
                  <div
                    className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-lg border ${
                      isDark
                        ? "border-slate-700 bg-slate-800/90"
                        : "border-slate-200 bg-slate-50"
                    }`}
                  >
                    <img
                      src={artworkUrl(pokemon.id)}
                      alt={`${pokemon.name} official artwork`}
                      className="h-16 w-16 object-contain"
                    />
                  </div>

                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <Link
                        to={`/pokemon/${pokemon.id}`}
                        state={{ fromTeam: true }}
                        className="text-lg font-bold underline-offset-4 hover:underline"
                      >
                        {pokemon.name}
                      </Link>
                      {isCaptain && (
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            isDark
                              ? "bg-amber-100 text-amber-900"
                              : "bg-amber-200 text-amber-950"
                          }`}
                        >
                          Captain
                        </span>
                      )}
                    </div>

                    <TypeBadges type={pokemon.type} isDark={isDark} />

                    <div className="flex flex-wrap gap-2 pt-1">
                      <button
                        type="button"
                        className={actionBtnClass}
                        aria-label={`Make ${pokemon.name} captain`}
                        disabled={choosingReplacement || isCaptain}
                        onClick={() => onCaptain(pokemon.id)}
                      >
                        Make captain
                      </button>
                      <button
                        type="button"
                        className={actionBtnClass}
                        disabled={choosingReplacement}
                        onClick={() => onRemove(pokemon.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
