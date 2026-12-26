import { useEffect, useState } from "react";
import { Link } from "react-router";

const ENDPOINT = "https://pokeapi.co/api/v2/pokemon";

const STAT_NAMES = {
  hp: "HP",
  attack: "Attack",
  defense: "Defense",
  "special-attack": "Sp. Atk",
  "special-defense": "Sp. Def",
  speed: "Speed",
};

function cleanName(name) {
  if (!name) return "";
  return name
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function getIdFromUrl(url) {
  if (!url) return 0;
  const parts = url.split("/").filter(Boolean);
  return Number(parts[parts.length - 1]);
}

function getChainStages(chain, list = []) {
  if (!chain) return list;
  const detail = chain.evolution_details && chain.evolution_details[0];
  let requirement = "";
  if (detail) {
    if (detail.min_level) requirement = `Lv. ${detail.min_level}`;
    else if (detail.item) requirement = cleanName(detail.item.name);
    else if (detail.trigger) requirement = cleanName(detail.trigger.name);
  }

  list.push({
    id: getIdFromUrl(chain.species.url),
    name: cleanName(chain.species.name),
    requirement,
  });

  for (const next of chain.evolves_to || []) {
    getChainStages(next, list);
  }
  return list;
}

function formatMultiplier(m) {
  if (m === 0.25) return "1/4x";
  if (m === 0.5) return "1/2x";
  return `${m}x`;
}

function readFacts(storageKey) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && Array.isArray(saved.stats) && Number.isFinite(saved.height)) {
      return saved;
    }
  } catch {
  }
  return null;
}

export default function PokemonDetails({ id }) {
  const storageKey = `pokedex-facts-${id}`;
  const [facts, setFacts] = useState(() => readFacts(storageKey));
  const [attempt, setAttempt] = useState(facts ? 0 : 1);
  const [loading, setLoading] = useState(!facts);
  const [isLive, setIsLive] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (attempt === 0) return;
    let ignore = false;

    async function loadDetails() {
      try {
        const response = await fetch(`${ENDPOINT}/${id}/`, { cache: "no-store" });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();

        const speciesRes = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}/`, {
          cache: "no-store",
        });
        const species = speciesRes.ok ? await speciesRes.json() : null;
        const abilities = [];
        for (const a of data.abilities || []) {
          abilities.push(
            a.is_hidden ? `${cleanName(a.ability.name)} (Hidden)` : cleanName(a.ability.name)
          );
        }

        const stats = [];
        let total = 0;
        for (const s of data.stats || []) {
          total += s.base_stat;
          stats.push({
            name: STAT_NAMES[s.stat.name] || cleanName(s.stat.name),
            value: s.base_stat,
          });
        }

        // Defensive type matchups
        const multMap = {};
        for (const t of data.types || []) {
          const typeRes = await fetch(t.type.url);
          if (!typeRes.ok) continue;
          const typeJson = await typeRes.json();
          const rel = typeJson.damage_relations || {};

          for (const x of rel.double_damage_from || []) {
            multMap[x.name] = (multMap[x.name] || 1) * 2;
          }
          for (const x of rel.half_damage_from || []) {
            multMap[x.name] = (multMap[x.name] || 1) * 0.5;
          }
          for (const x of rel.no_damage_from || []) {
            multMap[x.name] = 0;
          }
        }

        const weak = [];
        const resistant = [];
        const immune = [];
        for (const typeName in multMap) {
          const m = multMap[typeName];
          const label = `${cleanName(typeName)} ${formatMultiplier(m)}`;
          if (m === 0) immune.push(label);
          else if (m > 1) weak.push(label);
          else if (m < 1) resistant.push(label);
        }

        let evolutions = [];
        if (species && species.evolution_chain && species.evolution_chain.url) {
          const evoRes = await fetch(species.evolution_chain.url);
          if (evoRes.ok) {
            const evoJson = await evoRes.json();
            evolutions = getChainStages(evoJson.chain);
          }
        }

        if (ignore) return;
        const nextFacts = {
          height: data.height / 10,
          weight: data.weight / 10,
          abilities: abilities.join(", ") || "—",
          habitat: species && species.habitat ? cleanName(species.habitat.name) : "Unknown",
          stats,
          total,
          weak,
          resistant,
          immune,
          evolutions,
          eggGroups:
            species && species.egg_groups
              ? species.egg_groups.map((g) => cleanName(g.name)).join(", ")
              : "—",
          growthRate:
            species && species.growth_rate ? cleanName(species.growth_rate.name) : "—",
          captureRate: species ? species.capture_rate : "—",
          baseHappiness: species ? species.base_happiness : "—",
          fetchedAt: new Date().toISOString(),
        };

        setFacts(nextFacts);
        setIsLive(true);
        try {
          localStorage.setItem(storageKey, JSON.stringify(nextFacts));
        } catch {
        }
      } catch {
        if (!ignore) {
          setError("Could not load Pokémon details.");
          setIsLive(false);
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadDetails();
    return () => {
      ignore = true;
    };
  }, [id, attempt, storageKey]);

  function refreshFacts() {
    setError("");
    setLoading(true);
    setAttempt((previous) => previous + 1);
  }

  return (
    <div className="space-y-4 text-sm text-slate-200">
      {facts && (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-800 bg-slate-800/70 p-4">
            <p className="mb-2 text-xs font-semibold text-purple-300">
              {isLive ? "Live" : "Saved copy"}
            </p>
            <dl className="grid grid-cols-2 gap-3">
              <div>
                <dt className="text-xs text-slate-400">Height</dt>
                <dd className="font-semibold text-white">{facts.height} m</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Weight</dt>
                <dd className="font-semibold text-white">{facts.weight} kg</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Habitat</dt>
                <dd className="font-semibold text-white">{facts.habitat || "Unknown"}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Abilities</dt>
                <dd className="font-semibold text-white">{facts.abilities || "—"}</dd>
              </div>
            </dl>
          </div>

          {facts.stats && (
            <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-800/70 p-4">
              <div className="flex justify-between font-bold text-white">
                <span>Base Stats</span>
                <span className="text-purple-300">Total: {facts.total}</span>
              </div>
              {facts.stats.map((s) => (
                <div key={s.name} className="grid grid-cols-[5rem_2.5rem_1fr] items-center gap-2">
                  <span className="text-xs text-slate-300">{s.name}</span>
                  <span className="text-right text-xs font-semibold text-white">{s.value}</span>
                  <div className="h-2 rounded-full bg-slate-700">
                    <div
                      className="h-2 rounded-full bg-purple-400"
                      style={{ width: `${Math.min(100, (s.value / 255) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {(facts.weak || facts.resistant || facts.immune) && (
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-800 bg-slate-800/70 p-3">
                <h2 className="text-xs font-bold text-white">Weak to</h2>
                <p className="mt-1 text-xs text-slate-300">
                  {facts.weak && facts.weak.length > 0 ? facts.weak.join(", ") : "None"}
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-800/70 p-3">
                <h2 className="text-xs font-bold text-white">Resistant to</h2>
                <p className="mt-1 text-xs text-slate-300">
                  {facts.resistant && facts.resistant.length > 0
                    ? facts.resistant.join(", ")
                    : "None"}
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-800/70 p-3">
                <h2 className="text-xs font-bold text-white">Immune to</h2>
                <p className="mt-1 text-xs text-slate-300">
                  {facts.immune && facts.immune.length > 0 ? facts.immune.join(", ") : "None"}
                </p>
              </div>
            </div>
          )}

          {facts.evolutions && facts.evolutions.length > 0 && (
            <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-800/70 p-4">
              <h2 className="text-xs font-bold text-white">Evolution Chain</h2>
              <div className="flex flex-wrap items-center gap-2">
                {facts.evolutions.map((evo, i) => (
                  <span key={`${evo.id}-${i}`} className="flex items-center gap-2">
                    {i > 0 && (
                      <span className="text-xs text-slate-400">
                        → {evo.requirement || "Evolve"} →
                      </span>
                    )}
                    <Link
                      to={`/pokemon/${evo.id}`}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                        evo.id === Number(id)
                          ? "bg-purple-600 text-white"
                          : "bg-slate-900 text-slate-200 hover:bg-slate-700"
                      }`}
                    >
                      #{String(evo.id).padStart(3, "0")} {evo.name}
                    </Link>
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="rounded-xl border border-slate-800 bg-slate-800/70 p-4">
            <h2 className="mb-2 text-xs font-bold text-white">Training</h2>
            <dl className="grid grid-cols-2 gap-3">
              <div>
                <dt className="text-xs text-slate-400">Egg groups</dt>
                <dd className="font-semibold text-white">{facts.eggGroups || "—"}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Growth rate</dt>
                <dd className="font-semibold text-white">{facts.growthRate || "—"}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Capture rate</dt>
                <dd className="font-semibold text-white">{facts.captureRate ?? "—"}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Base happiness</dt>
                <dd className="font-semibold text-white">{facts.baseHappiness ?? "—"}</dd>
              </div>
            </dl>
          </div>

          {facts.fetchedAt && (
            <p className="text-xs text-slate-400">
              Last fetched:{" "}
              <time dateTime={facts.fetchedAt}>
                {new Date(facts.fetchedAt).toLocaleString()}
              </time>
            </p>
          )}
        </div>
      )}

      {loading && (
        <p role="status" className="text-slate-300">
          {facts ? "Refreshing Pokémon facts…" : "Loading Pokémon details…"}
        </p>
      )}
      {error && (
        <p role="alert" className="text-red-300">
          {facts ? "Could not refresh Pokémon facts. Showing the last saved copy." : error}
        </p>
      )}
      {(facts || error) && (
        <button
          type="button"
          disabled={loading}
          onClick={refreshFacts}
          className="rounded-md border border-slate-600 bg-slate-800 px-3 py-2 text-xs font-medium text-white hover:bg-slate-700 disabled:opacity-50"
        >
          {error ? "Try again" : "Refresh facts"}
        </button>
      )}
    </div>
  );
}
