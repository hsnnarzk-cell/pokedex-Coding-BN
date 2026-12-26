export const typeStyles = {
  all: "border-purple-400/40 bg-purple-400/15 text-purple-200",
  normal: "border-slate-400/40 bg-slate-400/15 text-slate-200",
  fire: "border-orange-400/40 bg-orange-400/15 text-orange-200",
  water: "border-sky-400/40 bg-sky-400/15 text-sky-200",
  electric: "border-amber-300/40 bg-amber-400/15 text-amber-200",
  grass: "border-emerald-400/40 bg-emerald-400/15 text-emerald-200",
  ice: "border-cyan-300/40 bg-cyan-400/15 text-cyan-200",
  fighting: "border-rose-400/40 bg-rose-400/15 text-rose-200",
  poison: "border-fuchsia-400/40 bg-fuchsia-400/15 text-fuchsia-200",
  ground: "border-amber-400/40 bg-amber-400/15 text-amber-200",
  flying: "border-indigo-300/40 bg-indigo-400/15 text-indigo-200",
  psychic: "border-pink-400/40 bg-pink-400/15 text-pink-200",
  bug: "border-lime-400/40 bg-lime-400/15 text-lime-200",
  rock: "border-stone-400/40 bg-stone-400/15 text-stone-200",
  ghost: "border-violet-400/40 bg-violet-400/15 text-violet-200",
  dragon: "border-indigo-400/40 bg-indigo-400/15 text-indigo-200",
  dark: "border-zinc-400/40 bg-zinc-400/15 text-zinc-200",
  steel: "border-slate-300/40 bg-slate-300/15 text-slate-100",
  fairy: "border-rose-300/40 bg-rose-400/15 text-rose-200",
};

export function getTypeBadgeClass(typeName) {
  const key = String(typeName || "").trim().toLowerCase();
  return typeStyles[key] || typeStyles.all;
}
