import { Link, useLocation, useParams } from "react-router";
import PokemonDetails from "./PokemonDetails.jsx";

function artworkUrl(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

const pagerClass =
  "inline-flex items-center rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700";

export default function PokemonPage({ roster = [] }) {
  const { id } = useParams();
  const { state } = useLocation();
  const index = roster.findIndex((item) => String(item.id) === id);
  const pokemon = roster[index];

  if (!pokemon) {
    return <MissingPage title="Pokémon not found" />;
  }

  const previous = roster[index - 1];
  const next = roster[index + 1];
  const returnState = state?.fromTeam ? { fromTeam: true } : undefined;


  const types = Array.isArray(pokemon.type)
    ? pokemon.type
    : String(pokemon.type)
        .split(" / ")
        .map((t) => t.trim())
        .filter(Boolean);

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 text-slate-100 sm:px-6">
      {/* <Link
        to="/"
        className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-sky-400/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
      >
        <span aria-hidden="true">←</span> Back to roster
      </Link> */}
      <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-stone-700 underline-offset-4 hover:text-red-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
        >
          <span aria-hidden="true">←</span> Back to roster
        </Link>
        {returnState && (
          <Link
            to="/team"
            className="inline-flex items-center gap-2 text-stone-700 underline-offset-4 hover:text-red-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          >
            <span aria-hidden="true">←</span> Back to team
          </Link>
        )}
      </div>

      <article className="mt-5 grid gap-6 rounded-2xl border border-slate-700/80 bg-slate-900/90 p-5 shadow-lg sm:p-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div className="flex min-w-0 items-center justify-center rounded-xl border border-slate-800 bg-gradient-to-b from-sky-500/15 to-rose-400/15 p-6">
          <img
            src={artworkUrl(pokemon.id)}
            alt={`${pokemon.name} official artwork`}
            className="h-56 w-56 max-w-full object-contain sm:h-64 sm:w-64"
          />
        </div>

        <div className="min-w-0 space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold tabular-nums text-sky-300">
              #{String(pokemon.id).padStart(3, "0")}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {types.map((typeName) => (
                <span
                  key={typeName}
                  className="rounded-full bg-rose-400/15 px-3 py-0.5 text-xs font-medium text-rose-200"
                >
                  {typeName}
                </span>
              ))}
            </div>
          </div>

          <div className="min-w-0">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {pokemon.name}
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              {pokemon.description}
            </p>
          </div>

          <PokemonDetails key={pokemon.id} id={pokemon.id} />
        </div>
      </article>

      <nav
        aria-label="Previous and next Pokémon"
        className="mt-6 flex flex-wrap items-center justify-between gap-3"
      >
        {previous && (
          <Link
            to={`/pokemon/${previous.id}`}
            state={returnState}
            className={pagerClass}
          >
            <span aria-hidden="true">←</span>&nbsp;Previous Pokémon: {previous.name}
          </Link>
        )}
        {next && (
          <Link
            to={`/pokemon/${next.id}`}
            state={returnState}
            className={pagerClass}
          >
            Next Pokémon: {next.name}&nbsp;<span aria-hidden="true">→</span>
          </Link>
        )}
      </nav>
    </main>
  );
}

export function MissingPage({ title }) {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 text-slate-100 sm:px-6">
      <section className="space-y-4 rounded-2xl border border-slate-700/80 bg-slate-900/90 p-8 shadow-lg">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-300">
          Kanto Pokédex
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {title}
        </h1>
        <p className="text-sm text-slate-300">
          Head back to the roster to keep browsing.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-purple-300 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
        >
          <span aria-hidden="true">←</span> Back to roster
        </Link>
      </section>
    </main>
  );
}
