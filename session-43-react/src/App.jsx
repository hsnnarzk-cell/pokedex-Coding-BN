import { useEffect, useMemo, useRef, useState } from "react";
import { Route, Routes, useNavigate, useSearchParams } from "react-router";
import "./index.css";
import "./App.css";
import pokemonList from "./pokemonList.js";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Section from "./Section.jsx";
import PokemonCard from "./PokemonCard.jsx";
import PokemonPage, { MissingPage } from "./PokemonPage.jsx";
import PokemonDetails from "./PokemonDetails.jsx";
import TeamPage from "./TeamPage.jsx";
import TrainerNote from "./TrainerNote.jsx";
import useTeam, { teamLimit } from "./useTeam.js";

const pageSize = 12;
const types = [
  "All", "Normal", "Fire", "Water", "Electric", "Grass", "Ice", "Fighting",
  "Poison", "Ground", "Flying", "Psychic", "Bug", "Rock", "Ghost", "Dragon",
  "Dark", "Steel", "Fairy",
];

function formatName(apiName) {
  return apiName
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export default function App() {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();

  const q = params.get("q") || "";
  const type = params.get("type") || "All";
  const sortBy = params.get("sort") === "name" ? "name" : "number";
  const page = Math.max(1, Number(params.get("page")) || 1);

  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("pokedex-theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch {}
    return "dark";
  });
  const isDark = theme === "dark";

  useEffect(() => {
    try {
      localStorage.setItem("pokedex-theme", theme);
    } catch {}
  }, [theme]);

  function toggleTheme() {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }

  const [liveList, setLiveList] = useState([]);
  const [viewMode, setViewMode] = useState("grid");
  const [useSample, setUseSample] = useState(false);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [openId, setOpenId] = useState(null);
  const [stats, setStats] = useState({});
  const seenRef = useRef({});

  function setParam(key, value) {
    const next = new URLSearchParams(params);
    if (!value || value === "All" || (key === "sort" && value === "number") || (key === "page" && value <= 1)) {
      next.delete(key);
    } else {
      next.set(key, String(value));
    }
    if (key !== "page") {
      next.delete("page");
    }
    setParams(next);
  }

  function clearFilters() {
    setParams(new URLSearchParams());
  }

  useEffect(() => {
    if (useSample) {
      setLoading(false);
      return;
    }

    const ac = new AbortController();
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      ac.abort();
    }, 8000);

    setLoading(true);
    setErrorMsg("");

    fetch("https://pokeapi.co/api/v2/pokemon?limit=1025&offset=0", { signal: ac.signal })
      .then((res) => {
        if (!res.ok) throw new Error("bad response");
        return res.json();
      })
      .then((data) => {
        const items = [];
        for (const entry of data.results || []) {
          const parts = entry.url.split("/").filter(Boolean);
          const id = Number(parts[parts.length - 1]);
          if (id >= 1 && id <= 1025) {
            items.push({ id, name: formatName(entry.name), type: "", types: [], description: "" });
          }
        }
        setLiveList(items);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === "AbortError" && !timedOut) return;
        setUseSample(true);
        setErrorMsg(
          timedOut
            ? "Live PokéAPI timed out. Showing the 25-Pokémon classroom sample."
            : "Live list failed. Showing the 25-Pokémon classroom sample."
        );
        setLoading(false);
      })
      .finally(() => clearTimeout(timer));

    return () => {
      clearTimeout(timer);
      ac.abort();
    };
  }, [useSample]);

  const roster = useMemo(() => {
    const base = useSample || liveList.length === 0 ? pokemonList : liveList;
    return base.map((p) => {
      const saved = stats[p.id] || seenRef.current[p.id];
      const types = saved?.types || String(p.type || "").split(" / ").filter(Boolean);
      return { ...p, types, type: types.join(" / "), bst: saved?.bst ?? null };
    });
  }, [liveList, useSample, stats]);

  const validIds = useMemo(() => {
    const set = new Set(pokemonList.map((p) => p.id));
    if (!useSample) {
      for (let id = 1; id <= 1025; id++) set.add(id);
    }
    return set;
  }, [useSample]);

  const {
    teamIds,
    captainId,
    pendingId,
    toggleMember,
    removeMember,
    makeCaptain,
    clearTeam,
    cancelReplacement,
    replaceMember,
  } = useTeam(validIds);

  const isTeamFull = teamIds.length >= teamLimit;
  const teamLocked = pendingId !== null;

  function handleToggleTeam(id) {
    const targetId = Number(id);
    const wasMember = teamIds.includes(targetId);
    const wasFull = teamIds.length >= teamLimit;

    if (pendingId !== null && wasMember) {
      cancelReplacement();
    }

    toggleMember(targetId);

    if (!wasMember && wasFull) {
      navigate("/team");
    }
  }

  const members = teamIds
    .map((id) => roster.find((p) => p.id === id) || pokemonList.find((p) => p.id === id))
    .filter(Boolean);
  const pendingPokemon =
    roster.find((p) => p.id === pendingId) ||
    pokemonList.find((p) => p.id === pendingId) ||
    null;

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase().replace(/^#/, "");
    return roster
      .filter((p) => {
        const hitNameOrId = !needle || p.name.toLowerCase().includes(needle) || String(p.id).includes(needle);
        const hitType = type === "All" || p.types.some((t) => t.toLowerCase() === type.toLowerCase());
        return hitNameOrId && hitType;
      })
      .sort((a, b) => (sortBy === "name" ? a.name.localeCompare(b.name) : a.id - b.id));
  }, [roster, q, type, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * pageSize;
  const visiblePokemon = filtered.slice(start, start + pageSize);

  useEffect(() => {
    if (useSample || visiblePokemon.length === 0) return;
    const ac = new AbortController();

    async function loadVisible() {
      const updates = {};
      for (const p of visiblePokemon) {
        if (seenRef.current[p.id]) continue;
        try {
          const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${p.id}`, { signal: ac.signal });
          if (!res.ok) continue;
          const data = await res.json();
          const types = (data.types || []).map((t) => formatName(t.type.name));
          const bst = (data.stats || []).reduce((sum, s) => sum + (s.base_stat || 0), 0);
          seenRef.current[p.id] = { types, bst };
          updates[p.id] = { types, bst };
        } catch (err) {
          if (err.name === "AbortError") return;
        }
      }
      if (Object.keys(updates).length > 0) {
        setStats((prev) => ({ ...prev, ...updates }));
      }
    }

    loadVisible();
    return () => ac.abort();
  }, [visiblePokemon, useSample]);

  const inputClass = isDark
    ? "rounded-xl border border-purple-400/30 bg-slate-900/80 px-3.5 py-2 text-sm text-white placeholder-slate-400 focus:border-purple-400 focus:outline-none"
    : "rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-purple-600 focus:outline-none";

  const inactiveBtnClass = isDark
    ? "border-slate-500 text-slate-200 hover:bg-slate-700"
    : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100";

  const activeBtnClass = isDark
    ? "border-purple-400 bg-purple-600 text-white"
    : "border-purple-600 bg-purple-600 text-white";

  const rosterPage = (
    <>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className={`text-2xl font-bold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
            Field guide
          </h2>
          <p className={`mt-1 text-sm ${isDark ? "text-slate-300" : "text-slate-600"}`}></p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            className={`rounded-xl border px-3.5 py-2 text-sm ${viewMode === "grid" ? activeBtnClass : inactiveBtnClass}`}
          >
            Grid
          </button>

          <button
            type="button"
            onClick={() => setViewMode("list")}
            className={`rounded-xl border px-3.5 py-2 text-sm ${viewMode === "list" ? activeBtnClass : inactiveBtnClass}`}
          >
            List
          </button>
        </div>
      </div>

      <div className="my-6 flex flex-wrap items-end gap-4">
        <label className={`flex flex-col gap-1 text-sm ${isDark ? "text-slate-200" : "text-slate-700"}`}>
          Search Pokémon
          <input
            value={q}
            onChange={(e) => setParam("q", e.target.value)}
            placeholder="Name or Number, e.g Squirtle or 9"
            className={inputClass}
          />
        </label>

        <label className={`flex flex-col gap-1 text-xs font-medium ${isDark ? "text-purple-200" : "text-purple-700"}`}>
          Type
          <select value={type} onChange={(e) => setParam("type", e.target.value)} className={inputClass}>
            {types.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </label>

        <label className={`flex flex-col gap-1 text-xs font-medium ${isDark ? "text-purple-200" : "text-purple-700"}`}>
          SortBy
          <select value={sortBy} onChange={(e) => setParam("sort", e.target.value)} className={inputClass}>
            <option value="number">Pokédex Number</option>
            <option value="name">Name A-Z</option>
          </select>
        </label>

        <button
          type="button"
          onClick={() => {
            setUseSample(false);
            setParam("page", 1);
          }}
          className={`rounded-xl border px-3.5 py-2 text-sm ${!useSample ? activeBtnClass : inactiveBtnClass}`}
        >
          Live PokéAPI
        </button>

        <button
          type="button"
          onClick={() => {
            setUseSample(true);
            setParam("page", 1);
          }}
          className={`rounded-xl border px-3.5 py-2 text-sm ${useSample ? activeBtnClass : inactiveBtnClass}`}
        >
          Use sample
        </button>

        <button
          type="button"
          onClick={clearFilters}
          className={`rounded-xl border px-3.5 py-2 text-sm ${inactiveBtnClass}`}
        >
          Clear Filters
        </button>
      </div>

      {errorMsg && (
        <p role="status" className={`my-2 text-xs ${isDark ? "text-amber-200" : "text-amber-700"}`}>
          {errorMsg}
        </p>
      )}

      {isTeamFull && (
        <p role="status" className={`my-2 text-xs ${isDark ? "text-purple-200" : "text-purple-700"}`}>
          Team full ({teamIds.length}/{teamLimit}). Pick a Pokémon to swap on the Team page.
        </p>
      )}

      <div className={`my-4 flex flex-wrap items-center justify-between gap-3 text-sm ${isDark ? "text-slate-300" : "text-slate-600"}`}>
        <p role="status">
          {loading
            ? "Loading..."
            : `Showing ${filtered.length ? start + 1 : 0}–${Math.min(filtered.length, start + visiblePokemon.length)} of ${filtered.length}`}
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => setParam("page", currentPage - 1)}
            className={`rounded-lg border px-3 py-1.5 disabled:opacity-40 ${
              isDark
                ? "border-slate-600 bg-slate-900 text-slate-100"
                : "border-slate-300 bg-white text-slate-800"
            }`}
          >
            Prev
          </button>
          <span>{currentPage} / {totalPages}</span>
          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => setParam("page", currentPage + 1)}
            className={`rounded-lg border px-3 py-1.5 disabled:opacity-40 ${
              isDark
                ? "border-slate-600 bg-slate-900 text-slate-100"
                : "border-slate-300 bg-white text-slate-800"
            }`}
          >
            Next
          </button>
        </div>
      </div>

      <div
        id="starter-pokemon"
        className={
          viewMode === "list"
            ? "my-10 flex flex-col gap-3"
            : "my-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
        }
      >
        {visiblePokemon.map((pokemon) => (
          <PokemonCard
            key={pokemon.id}
            pokemon={pokemon}
            viewMode={viewMode}
            isOpen={openId === pokemon.id}
            onToggleDetails={() => setOpenId((cur) => (cur === pokemon.id ? null : pokemon.id))}
            isTeamMember={teamIds.includes(pokemon.id)}
            isCaptain={captainId === Number(pokemon.id)}
            teamLocked={teamLocked}
            onToggleTeam={() => handleToggleTeam(pokemon.id)}
            Details={PokemonDetails}
          />
        ))}
      </div>

      {!loading && filtered.length === 0 && (
        <p className={`my-6 text-sm ${isDark ? "text-slate-300" : "text-slate-600"}`}>
          No Pokemon match that search
        </p>
      )}

      <Section title="Trainer's Guide" isDark={isDark}>
        <div
          className={`my-6 space-y-5 rounded-2xl border p-5 sm:p-6 transition-colors ${
            isDark
              ? "border-slate-700/80 bg-slate-900/70 text-slate-200"
              : "border-slate-200 bg-white text-slate-800 shadow-xs"
          }`}
        >
          <TrainerNote roster={roster} isDark={isDark} />

          <div
            className={`border-t pt-4 text-sm ${
              isDark ? "border-slate-800 text-slate-300" : "border-slate-200 text-slate-600"
            }`}
          >
            <p className={`font-medium ${isDark ? "text-slate-100" : "text-slate-900"}`}>
              Your first Pokemon will be your partner on the whole journey, so choose carefully.
            </p>
            <ul className="mt-2.5 w-full list-disc space-y-1 pl-5 text-left">
              <li>Pick the one you like the most that you find it very cute.</li>
              <li>Fire beats Grass, Grass beats Water, Water beats Fire.</li>
              <li>Choose a Pokemon that fits how you like to play.</li>
            </ul>
          </div>
        </div>
      </Section>
    </>
  );

  return (
    <div
      className={`mx-auto min-h-screen overflow-x-hidden px-6 transition-colors ${
        isDark ? "bg-slate-800 text-white" : "bg-slate-50 text-slate-900"
      }`}
    >
      <Header teamCount={teamIds.length} isDark={isDark} onToggleTheme={toggleTheme} />
      <Routes>
        <Route path="/" element={rosterPage} />
        <Route
          path="/team"
          element={
            <TeamPage
              members={members}
              captainId={captainId}
              pendingPokemon={pendingPokemon}
              onRemove={(id) => {
                if (pendingId !== null) cancelReplacement();
                removeMember(Number(id));
              }}
              onCaptain={makeCaptain}
              onReplace={replaceMember}
              onCancel={cancelReplacement}
              onClear={clearTeam}
              isDark={isDark}
            />
          }
        />
        <Route
          path="/pokemon/:id"
          element={
            <PokemonPage
              roster={roster}
              teamIds={teamIds}
              captainId={captainId}
              teamLocked={teamLocked}
              onToggleTeam={handleToggleTeam}
            />
          }
        />
        <Route path="*" element={<MissingPage title="Page not found" />} />
      </Routes>
      <Footer />
    </div>
  );
}
