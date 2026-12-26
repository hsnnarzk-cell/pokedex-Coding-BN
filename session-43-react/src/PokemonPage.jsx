import { getTypeBadgeClass } from "./typeStyles.js";
import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router";
import PokemonDetails from "./PokemonDetails.jsx";

function artworkUrl(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

function formatName(name = "") {
  return name
    .split("-")
    .map((word) => (word ? word.charAt(0).toUpperCase() + word.slice(1) : ""))
    .join(" ");
}

function getEnglishDescription(entries = []) {
  for (const item of entries) {
    if (item.language?.name === "en") {
      return item.flavor_text.replace(/\s+/g, " ").trim();
    }
  }
  return "";
}

const pagerClass =
  "inline-flex items-center rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700";

export default function PokemonPage({
  roster = [],
  teamIds = [],
  captainId = null,
  teamLocked = false,
  onToggleTeam,
}) {
  const { id } = useParams();
  const { state } = useLocation();
  const pokemonId = Number(id);
  const validId = Number.isInteger(pokemonId) && pokemonId >= 1 && pokemonId <= 1025;

  const index = roster.findIndex((item) => Number(item.id) === pokemonId);
  const rosterPokemon = index >= 0 ? roster[index] : null;
  const rosterDescription = rosterPokemon?.description || "";

  const [fetchedPokemon, setFetchedPokemon] = useState(null);
  const [loading, setLoading] = useState(validId && !rosterPokemon);
  const [notFound, setNotFound] = useState(!validId);
  const [errorMsg, setErrorMsg] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    if (!validId) {
      setNotFound(true);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setNotFound(false);
    setErrorMsg("");

    async function loadPokemon() {
      try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`, {
          signal: controller.signal,
        });
        if (res.status === 404) {
          setNotFound(true);
          return;
        }
        if (!res.ok) throw new Error("fetch failed");

        const data = await res.json();
        const speciesRes = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${pokemonId}`, {
          signal: controller.signal,
        });
        const species = speciesRes.ok ? await speciesRes.json() : null;

        const types = (data.types || []).map((t) => formatName(t.type.name));
        const description =
          (species && getEnglishDescription(species.flavor_text_entries)) ||
          rosterDescription ||
          "";

        setFetchedPokemon({
          id: data.id,
          name: formatName(data.name),
          type: types.join(" / "),
          description,
        });
      } catch (err) {
        if (err.name === "AbortError") return;
        if (!rosterDescription) {
          setErrorMsg("Could not load this Pokémon. Check your connection and retry.");
        }
      } finally {
        setLoading(false);
      }
    }

    loadPokemon();
    return () => controller.abort();
  }, [pokemonId, validId, retry, rosterDescription]);

  if (notFound) {
    return <MissingPage title="Pokémon not found" />;
  }

  const pokemon = fetchedPokemon || rosterPokemon;
  if (!pokemon && errorMsg) {
    return (
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 text-slate-100 sm:px-6">
        <section className="space-y-4 rounded-2xl border border-slate-700/80 bg-slate-900/90 p-8 shadow-lg">
          <h1 className="text-2xl font-bold text-white">Couldn&apos;t load Pokémon #{pokemonId}</h1>
          <p className="text-sm text-slate-300">{errorMsg}</p>
          <button
            type="button"
            onClick={() => setRetry((n) => n + 1)}
            className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-500"
          >
            Retry
          </button>
        </section>
      </main>
    );
  }

  if (!pokemon) {
    return (
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 text-slate-100 sm:px-6">
        <p role="status" className="text-sm text-slate-300">Loading Pokémon...</p>
      </main>
    );
  }

  const previous = index > 0 ? roster[index - 1] : null;
  const next = index >= 0 && index < roster.length - 1 ? roster[index + 1] : null;
  const returnState = state?.fromTeam ? { fromTeam: true } : undefined;

  const isTeamMember = teamIds.includes(pokemonId);
  const isCaptain = captainId === pokemonId;
  const disableAdd = teamLocked && !isTeamMember;

  const types = Array.isArray(pokemon.type)
    ? pokemon.type
    : String(pokemon.type || "")
        .split(" / ")
        .map((t) => t.trim())
        .filter(Boolean);

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 text-slate-100 sm:px-6">
      <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-slate-200 underline-offset-4 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
        >
          <span aria-hidden="true">←</span> Field guide
        </Link>
        {returnState && (
          <Link
            to="/team"
            className="inline-flex items-center gap-2 text-slate-200 underline-offset-4 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          >
            <span aria-hidden="true">←</span> Back to team
          </Link>
        )}
      </div>

      <article className="mt-5 grid gap-6 rounded-2xl border border-slate-700/80 bg-slate-900/90 p-5 shadow-lg sm:p-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div className="flex min-w-0 items-center justify-center rounded-xl border border-slate-800 bg-gradient-to-b from-sky-500/15 to-rose-400/15 p-6">
          <img
            src={artworkUrl(pokemonId)}
            alt={`${pokemon.name} official artwork`}
            className="h-56 w-56 max-w-full object-contain sm:h-64 sm:w-64"
          />
        </div>

        <div className="min-w-0 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold tabular-nums text-sky-300">
                #{String(pokemonId).padStart(3, "0")}
              </span>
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
              {isCaptain && (
                <span className="rounded-full bg-amber-500 px-2.5 py-0.5 text-xs font-semibold text-slate-900">
                  Captain
                </span>
              )}
            </div>

            {onToggleTeam && (
              <button
                type="button"
                disabled={disableAdd}
                onClick={() => onToggleTeam(pokemonId)}
                className="rounded-lg bg-purple-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isTeamMember ? "Remove from team" : "Add to team"}
              </button>
            )}
          </div>

          {disableAdd && (
            <p role="status" className="text-xs text-amber-200">
              Team is full (6/6). Remove a member to add another.
            </p>
          )}

          <div className="min-w-0">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {pokemon.name}
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              {loading ? "Loading description..." : pokemon.description}
            </p>
          </div>

          <PokemonDetails key={pokemonId} id={pokemonId} />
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
