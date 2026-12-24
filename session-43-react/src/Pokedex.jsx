import { useState } from "react"
import PokemonCard from "./PokemonCard.jsx"
import Header from "./Header.jsx"
import Footer from "./Footer.jsx"
import Section from "./Section.jsx"
import pokemonList from "./pokemonList.js"

const pokemonTypes = ["Bug", "Electric", "Fire", "Flying", "Grass", "Normal", "Water"]
const fieldClass = "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"

export default function Pokedex({ children, Details, teamIds, onTeamToggle, teamSummary, captainId, teamLocked, Details }) {
  const [search, setSearch] = useState("")
  const [selectedType, setSelectedType] = useState("")
  const [openPokemonId, setOpenPokemonId] = useState(null)

  const searchText = search.trim().toLowerCase()
  const matchingPokemon = pokemonList.filter(pokemon => {
    const matchesSearch = pokemon.name.toLowerCase().includes(searchText)
    const matchesType = selectedType === "" || pokemon.type.split(" / ").includes(selectedType)
    return matchesSearch && matchesType
  })

  function clearFilters() {
    setSearch("")
    setSelectedType("")
  }

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
      <Header />
      <div id="roster">
        <Section title="Pokémon Roster">
          <div className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-[2fr_1fr_auto] sm:items-end">
            <label className="grid gap-1 text-sm font-medium text-slate-700">
              Search by name
              <input
                type="search"
                className={fieldClass}
                value={search}
                onChange={event => setSearch(event.target.value)}
              />
            </label>
            <label className="grid gap-1 text-sm font-medium text-slate-700">
              Pokémon type
              <select
                className={fieldClass}
                value={selectedType}
                onChange={event => setSelectedType(event.target.value)}
              >
                <option value="">All Types</option>
                {pokemonTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </label>
            <button type="button" className={`${fieldClass} text-sm font-medium hover:bg-slate-100`} onClick={clearFilters}>
              Clear Filters
            </button>
          </div>

          {teamSummary}
          <p role="status" className="text-sm text-slate-600">
            {matchingPokemon.length} Pokémon found
          </p>
          {matchingPokemon.length === 0 ? (
            <p className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-slate-700">
              No Pokémon match your filters.
            </p>
          ) : (
            <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
              {matchingPokemon.map(pokemon => (
                <PokemonCard
                  key={pokemon.id}
                  pokemon={pokemon}
                  selected={teamIds.includes(pokemon.id)}
                  onTeamToggle={onTeamToggle}
                  isCaptain={captainId === pokemon.id}
                  teamLocked={teamLocked}
                  Details={Details}
                  open={openPokemonId === pokemon.id}
                  onToggle={() => setOpenPokemonId(openId => openId === pokemon.id ? null : pokemon.id)}
                />
              ))}
            </div>
          )}
        </Section>
      </div>
      {children}
      <Section title="Trainer’s Guide">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-slate-700">
          <ul className="list-disc space-y-2 pl-5">
            <li>Use Add to team or Remove from team to change your team.</li>
            <li>Open a Pokémon’s details to adjust its training level from 1 to 5.</li>
            <li>Use Reset level to return that Pokémon to level 1.</li>
          </ul>
        </div>
      </Section>
      <Footer />
    </main>
  );
}
