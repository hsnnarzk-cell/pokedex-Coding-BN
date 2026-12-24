import { useMemo, useState } from "react";
import { Route, Routes } from "react-router";
import "./index.css";
import "./App.css";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Section from "./Section.jsx";
import PokemonCard from "./PokemonCard.jsx";
import PokemonPage, { MissingPage } from "./PokemonPage.jsx";
import PokemonDetails from "./PokemonDetails.jsx";
import TeamPage from "./TeamPage.jsx";
import TrainerNote from "./TrainerNote.jsx";
import TeamSummary from "./TeamSummary.jsx";
import useTeam from "./useTeam.js";

export default function App() {
  // === Pokemon data ===
  const bulbasaur = {
    id: 1,
    name: "Bulbasaur",
    type: "Grass",
    description: "A Grass-type starter Pokémon.",
  };
  const charmander = {
    id: 4,
    name: "Charmander",
    type: "Fire",
    description: "A Fire-type starter Pokémon.",
  };
  const squirtle = {
    id: 7,
    name: "Squirtle",
    type: "Water",
    description: "A Water-type starter Pokémon.",
  };
  const pikachu = {
    id: 25,
    name: "Pikachu",
    type: "Electric",
    description: "An Electric-type Pokémon.",
  };
  const geodude = {
    id: 74,
    name: "Geodude",
    type: "Rock",
    description: "A Rock-type Pokémon.",
  };
  const eevee = {
    id: 133,
    name: "Eevee",
    type: "Normal",
    description: "A Normal-type Pokémon.",
  };
  const vulpix = {
    id: 37,
    name: "Vulpix",
    type: "Fire",
    description: "A Fire-type Pokémon.",
  };
  const psyduck = {
    id: 54,
    name: "Psyduck",
    type: "Water",
    description: "A Water-type Pokémon.",
  };

  const starters = [bulbasaur, charmander, squirtle];
  const otherPokemon = [pikachu, geodude, eevee, vulpix, psyduck];
  const roster = useMemo(() => [...starters, ...otherPokemon], []);
  const validIds = useMemo(
    () => new Set(roster.map((pokemon) => pokemon.id)),
    [roster]
  );

  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const [openId, setOpenId] = useState(null);
  const [sortBy, setSortBy] = useState("number");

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

  const members = teamIds
    .map((id) => roster.find((pokemon) => pokemon.id === id))
    .filter(Boolean);
  const pendingPokemon =
    roster.find((pokemon) => pokemon.id === pendingId) ?? null;

  const searchText = query.trim().toLowerCase();

  function toggleDetails(id) {
    setOpenId((current) => (current === id ? null : id));
  }

  function matchesFilter(pokemon) {
    const matchesSearch = pokemon.name.toLowerCase().includes(searchText);
    const matchesType =
      type === "All" || pokemon.type.split(" / ").includes(type);
    return matchesSearch && matchesType;
  }

  const filteredStarters = starters.filter(matchesFilter);
  const filteredOtherPokemon = otherPokemon.filter(matchesFilter);
  const filteredRoster = roster.filter(matchesFilter);

  function comparePokemon(a, b) {
    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    }
    return a.id - b.id;
  }

  const sortedStarters = [...filteredStarters].sort(comparePokemon);
  const sortedOtherPokemon = [...filteredOtherPokemon].sort(comparePokemon);

  function clearFilters() {
    setQuery("");
    setType("All");
    setSortBy("number");
  }

  const rosterPage = (
    <>
      {/* Search and Type Controls */}
      <div className="my-6 flex flex-wrap items-end gap-4">
        <label className="flex flex-col gap-1 text-sm text-slate-200">
          Search Pokémon
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Bulbasaur..."
            className="rounded-xl border border-purple-400/30 bg-slate-900/80 px-3.5 py-2 text-sm text-white placeholder-slate-400 focus:border-purple-400 focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1 text-xs font-medium text-purple-200">
          Type
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="rounded-xl border border-purple-400/30 bg-slate-900/80 px-3.5 py-2 text-sm text-white focus:border-purple-400 focus:outline-none"
          >
            {["All", "Grass", "Fire", "Water", "Electric", "Rock", "Normal"].map(
              (t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              )
            )}
          </select>
        </label>

        <button
          type="button"
          onClick={clearFilters}
          className="rounded-xl border border-slate-500 px-3.5 py-2 text-sm text-slate-200 hover:bg-slate-700"
        >
          Clear Filters
        </button>

        <label className="flex flex-col gap-1 text-xs font-medium text-purple-200">
          SortBy
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-xl border border-purple-400/30 bg-slate-900/80 px-3.5 py-2 text-sm text-white focus:border-purple-400 focus:outline-none"
          >
            <option value="number">Pokemon Number</option>
            <option value="name">Name A-Z</option>
          </select>
        </label>
      </div>

      <div className="my-6">
        <TeamSummary
          members={members}
          captainId={captainId}
          pendingPokemon={pendingPokemon}
          onRemove={removeMember}
          onClear={clearTeam}
          onCaptain={makeCaptain}
          onReplace={replaceMember}
          onCancel={cancelReplacement}
        />
      </div>

      {/* Kanto Starters */}
      <Section title="Kanto Starters">
        <div
          id="starter-pokemon"
          className="my-10 grid grid-cols-1 gap-4 text-slate-100 md:grid-cols-2 lg:grid-cols-3"
        >
          {sortedStarters.map((pokemon) => (
            <PokemonCard
              key={pokemon.id}
              pokemon={pokemon}
              isOpen={openId === pokemon.id}
              onToggleDetails={() => toggleDetails(pokemon.id)}
              isTeamMember={teamIds.includes(pokemon.id)}
              isCaptain={captainId === pokemon.id}
              teamLocked={pendingId !== null}
              onToggleTeam={() => toggleMember(pokemon.id)}
              Details={PokemonDetails}
            />
          ))}
        </div>
      </Section>

      {/* Other Kanto Pokemon */}
      <Section title="Other Kanto Pokemon">
        <div className="my-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {sortedOtherPokemon.map((pokemon) => (
            <PokemonCard
              key={pokemon.id}
              pokemon={pokemon}
              isOpen={openId === pokemon.id}
              onToggleDetails={() => toggleDetails(pokemon.id)}
              isTeamMember={teamIds.includes(pokemon.id)}
              isCaptain={captainId === pokemon.id}
              teamLocked={pendingId !== null}
              onToggleTeam={() => toggleMember(pokemon.id)}
              Details={PokemonDetails}
            />
          ))}
        </div>
      </Section>

      {filteredRoster.length === 0 && (
        <p className="my-6 text-sm text-slate-300">
          No Pokemon match that search
        </p>
      )}

      <Section title="Trainer's Guide">
        <div className="my-6 space-y-4">
          <TrainerNote roster={roster} />
          <p>
            Your first Pokemon will be your partner on the whole journey, so
            choose carefully.
          </p>
          <ul className="mt-2 list-disc pl-5">
            <li>Pick the one you like the most that you find it very cute.</li>
            <li>Fire beats Grass, Grass beats Water, Water beats Fire.</li>
            <li>Choose a Pokemon that fits how you like to play.</li>
          </ul>
        </div>
      </Section>
    </>
  );

  return (
    <div className="mx-auto min-h-screen overflow-x-hidden bg-slate-800 px-6 text-white [&_h1]:text-white [&_h2]:text-white">
      <Header teamCount={teamIds.length} />
      <Routes>
        <Route path="/" element={rosterPage} />
        <Route
          path="/team"
          element={
            <TeamPage
              members={members}
              captainId={captainId}
              pendingPokemon={pendingPokemon}
              onRemove={removeMember}
              onCaptain={makeCaptain}
              onReplace={replaceMember}
              onCancel={cancelReplacement}
              onClear={clearTeam}
            />
          }
        />
        <Route path="/pokemon/:id" element={<PokemonPage roster={roster} />} />
        <Route path="*" element={<MissingPage title="Page not found" />} />
      </Routes>
      <Footer />
    </div>
  );
}





// import "./index.css"
// import './App.css'
// import PokemonCard from "./PokemonCard.jsx"
// import Header from "./Header.jsx"
// import Footer from "./Footer.jsx"
// import Section from "./Section.jsx"
// import TrainerNote from "./TrainerNote.jsx"
// import PokemonDetails from "./PokemonDetails.jsx"
// import TeamSummary from "./TeamSummary.jsx"
// import pokemonList from "./pokemonList.js"
// import useTeam from "./useTeam.js";
// import { Route, Routes } from "react-router";
// import { useMemo, useState } from "react";


// // import PracticeCounter from "./PracticeCounter.jsx"


// export default function App ({ Details={PokemonDetails} }){
// // === Pokemon data ===  
//   // const region = "Kanto";
//   // const starters = ["Bulbasaur", "Charmander, Squirtle"];
// const bulbasaur = { id: 1, name: "Bulbasaur", type: "Grass",
//   description: "A Grass-type starter Pokémon." };
// const charmander = { id: 4, name: "Charmander", type: "Fire",
//   description: "A Fire-type starter Pokémon." };
// const squirtle = { id: 7, name: "Squirtle", type: "Water",
//   description: "A Water-type starter Pokémon." };
// const pikachu = { id: 25, name: "Pikachu", type: "Electric",
//   description: "A Electric-type Pokémon" };
// const geodude = { id: 74, name: "Geodude", type: "Rock",
//   description: "A Rock-type starter Pokémon." };
// const eevee = { id: 133, name: "Eevee", type: "Normal",
//   description: "A Normal-type starter Pokémon." };
// const vulpix = { id: 37, name: "Vulpix", type: "Fire",
//   description: "A Fire-type starter Pokémon." };
// const psyduck = { id: 54, name: "Psyduck", type: "Water",
//   description: "A Water-type starter Pokémon." };

// const starters = [bulbasaur, charmander, squirtle]
// const otherPokemon = [pikachu, geodude, eevee, vulpix, psyduck]
// const roster = [...starters, ...otherPokemon];
// const validIds = useMemo(() => new Set(roster.map((pokemon) => pokemon.id)), [roster]);

//   const [query, setQuery] = useState("");
//   const [type, setType] = useState("All");
//   const [openId, setOpenId] = useState(null)

//   const {
//     teamIds,
//     captainId,
//     pendingId,
//     toggleMember,
//     removeMember,
//     makeCaptain,
//     clearTeam,
//     cancelReplacement,
//     replaceMember,
//   } = useTeam(validIds);

//   const members = teamIds
//     .map((id) => roster.find((pokemon) => pokemon.id === id))
//     .filter(Boolean);
//   const pendingPokemon = roster.find((pokemon) => pokemon.id === pendingId) ?? null;

//   const searchText = query.trim().toLowerCase()

//   function toggleDetails(id) {
//     setOpenId((current) => (current === id ? null : id));
//   }       

//   function matchesFilter(pokemon) {
//     const matchesSearch = pokemon.name.toLowerCase().includes(searchText)
//     const matchesType = type === "All" || pokemon.type.split(" / ").includes(type)
//     return matchesSearch && matchesType;
//   }

//   const filteredStarters = starters.filter(matchesFilter);
//   const filteredOtherPokemon = otherPokemon.filter(matchesFilter);
//   const filteredRoster = roster.filter(matchesFilter);

//   const [sortBy, setSortBy] = useState("number");

//   function comparePokemon(a, b) {
//     if (sortBy === "name") {
//       return a.name.localeCompare(b.name);
//     }
//     return a.id - b.id;
//   }

//   const sortedStarters = [...filteredStarters].sort(comparePokemon);
//   const sortedOtherPokemon = [...filteredOtherPokemon].sort(comparePokemon);

//   function clearFilters() {
//     setQuery("");
//     setType("All");
//     setSortBy("number");
//   }

//   return (  
//     <div className="mx-auto min-h-screen overflow-x-hidden bg-slate-800 px-6 text-white [&_h1]:text-white [&_h2]:text-white">
//       <Header />

//       {/* Search and Type Controls */}
//       <div className="my-6 flex flex-wrap items-end gap-4">
//         <label className="flex flex-col gap-1 text-sm text-slate-200">
//           Search Pokémon
//           <input
//             value={query}
//             onChange={e => setQuery(e.target.value)} 
//             placeholder="Bulbasaur..."
//             className="rounded-xl border border-purple-400/30 bg-slate-900/80 px-3.5 py-2 text-sm text-white placeholder-slate-400 focus:border-purple-400 focus:outline-none"
//           />
//         </label>

//         <label className="flex flex-col gap-1 text-xs font-medium text-purple-200">
//           Type
//           <select
//             value={type}
//             onChange={e => setType(e.target.value)}
//             className="rounded-xl border border-purple-400/30 bg-slate-900/80 px-3.5 py-2 text-sm text-white focus:border-purple-400 focus:outline-none"
//           >
//             {["All", "Grass", "Fire", "Water", "Electric", "Rock", "Normal"].map(t =>
//               <option key={t} value={t}>{t}</option>
//             )}
//           </select>
//         </label>

//         <button
//           type="button"
//           onClick={clearFilters}
//           className="rounded-xl border border-slate-500 px-3.5 py-2 text-sm text-slate-200 hover:bg-slate-700"
//         >
//           Clear Filters
//         </button>

//         <label className="flex flex-col gap-1 text-xs font-medium text-purple-200">
//           SortBy
//           <select
//             value={sortBy}
//             onChange={(e) => setSortBy(e.target.value)}
//             className="rounded-xl border border-purple-400/30 bg-slate-900/80 px-3.5 py-2 text-sm text-white focus:border-purple-400 focus:outline-none"
//           >
//             <option value="number">Pokemon Number</option>
//             <option value="name">Name A-Z</option>
//           </select>
//         </label>
//       </div>

//       <div className="my-6">
//         <TeamSummary
//           members={members}
//           captainId={captainId}
//           pendingPokemon={pendingPokemon}
//           onRemove={removeMember}
//           onClear={clearTeam}
//           onCaptain={makeCaptain}
//           onReplace={replaceMember}
//           onCancel={cancelReplacement}
//         />
//       </div>

//       {/* Kanto Starters */}
//       <Section title="Kanto Starters">
//         <div id="starter-pokemon" className="my-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 text-white-100">
//           {sortedStarters.map((pokemon) => (
//             <PokemonCard
//               key={pokemon.id}
//               pokemon={pokemon}
//               isOpen={openId === pokemon.id}
//               onToggleDetails={() => toggleDetails(pokemon.id)}
//               isTeamMember={teamIds.includes(pokemon.id)}
//               isCaptain={captainId === pokemon.id}
//               teamLocked={pendingId !== null}
//               onToggleTeam={() => toggleMember(pokemon.id)}
//             />
//           ))}
//         </div>
//       </Section>

//       {/* Other Kanto Pokemon */}
//       <Section title="Other Kanto Pokemon">
//         <div className="my-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
//           {sortedOtherPokemon.map((pokemon) => (
//             <PokemonCard
//               key={pokemon.id}
//               pokemon={pokemon}
//               isOpen={openId === pokemon.id}
//               onToggleDetails={() => toggleDetails(pokemon.id)}
//               isTeamMember={teamIds.includes(pokemon.id)}
//               isCaptain={captainId === pokemon.id}
//               teamLocked={pendingId !== null}
//               onToggleTeam={() => toggleMember(pokemon.id)}
//             />
//           ))}
//         </div>
//       </Section>

//       {filteredRoster.length === 0 && (
//         <p className="my-6 text-sm text-slate-300">
//           No Pokemon match that search
//         </p>
//       )}

//       <Section title="Trainer's Guide">
//         <div className="my-6 space-y-4">
//           <TrainerNote roster={roster} />
//           <p>
//             Your first Pokemon will be your partner on the whole journey, so choose carefully.
//           </p>
//           <ul className="mt-2 list-disc pl-5">
//             <li>Pick the one you like the most that you find it very cute.</li>
//             <li>Fire beats Grass, Grass beats Water, Water beats Fire.</li>
//             <li>Choose a Pokemon that fits how you like to play.</li>
//           </ul>
//         </div>
//       </Section>
//       <Footer />
//     </div>
//   );
// }
