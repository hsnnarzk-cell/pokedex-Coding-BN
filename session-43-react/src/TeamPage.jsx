import { Link } from "react-router";

const secondaryButtonClass =
  "rounded-lg border border-purple-400/35 bg-slate-900 px-3 py-1.5 text-sm text-purple-100 hover:bg-purple-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400";

function artworkUrl(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

function TypeBadges({ type }) {
  const types = String(type || "")
    .split(" / ")
    .map((t) => t.trim())
    .filter(Boolean);

  return (
    <div className="flex flex-wrap gap-1.5">
      {types.map((t) => (
        <span
          key={t}
          className="rounded-full border border-purple-400/30 bg-purple-950/60 px-2.5 py-0.5 text-xs font-semibold text-purple-200"
        >
          {t}
        </span>
      ))}
    </div>
  );
}

export default function TeamPage({ members, onRemove }) {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 space-y-6 px-4 py-8 sm:px-6">
      <section className="space-y-1">
        <h1 className="text-4xl font-black tracking-tight text-white">
          Your team
        </h1>
        <p className="text-purple-200">Team count: {members.length}</p>
      </section>

      {members.length === 0 ? (
        <section className="space-y-4 rounded-xl border border-purple-400/40 bg-slate-900/90 p-8 text-white">
          <h2 className="text-xl font-bold">Your team is empty</h2>
          <p className="text-slate-300">
            Open the roster to add Pokémon to your team.
          </p>
          <Link
            to="/"
            className="inline-flex items-center rounded-lg bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-purple-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
          >
            Browse the roster
          </Link>
        </section>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {members.map((pokemon) => (
            <li key={pokemon.id}>
              <article className="flex h-full flex-col justify-between gap-4 rounded-xl border border-purple-400/40 bg-slate-900/90 p-4 text-white">
                <div className="flex items-center gap-4">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/90">
                    <img
                      src={artworkUrl(pokemon.id)}
                      alt={`${pokemon.name} official artwork`}
                      className="h-16 w-16 object-contain"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Link
                      to={`/pokemon/${pokemon.id}`}
                      state={{ fromTeam: true }}
                      className="text-lg font-bold text-white underline-offset-4 hover:text-purple-300 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
                    >
                      {pokemon.name}
                    </Link>
                    <TypeBadges type={pokemon.type} />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onRemove(pokemon.id)}
                    className={secondaryButtonClass}
                  >
                    Remove {pokemon.name}
                  </button>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}