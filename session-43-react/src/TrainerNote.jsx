import { useEffect, useState } from "react";

const STORAGE_KEY = "pokedex-notes-v1";

function loadNotebook() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default function TrainerNote({ roster = [], isDark = true }) {
  const [pokemonId, setPokemonId] = useState("");
  const [title, setTitle] = useState("");
  const [draft, setDraft] = useState("");
  const [notes, setNotes] = useState(loadNotebook);
  const [editingId, setEditingId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [filterId, setFilterId] = useState("all");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {}
  }, [notes]);

  function resetForm() {
    setPokemonId("");
    setTitle("");
    setDraft("");
    setEditingId(null);
    setErrors({});
  }

  function clearFieldError(field) {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    const cleanTitle = title.trim();
    const cleanNote = draft.trim();
    const nextErrors = {};

    if (!pokemonId) nextErrors.pokemon = "Choose a Pokémon.";
    if (cleanTitle.length < 3 || cleanTitle.length > 30) {
      nextErrors.title = "Title must be 3 to 30 characters.";
    }
    if (cleanNote.length < 5 || cleanNote.length > 80) {
      nextErrors.note = "Note must be 5 to 80 characters.";
    }

    const isDuplicate = notes.some(
      (n) =>
        n.id !== editingId &&
        String(n.pokemonId) === String(pokemonId) &&
        n.title.trim().toLowerCase() === cleanTitle.toLowerCase()
    );
    if (isDuplicate) {
      nextErrors.title = "That Pokémon already has a note with this title.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    if (editingId !== null) {
      setNotes((prev) =>
        prev.map((n) =>
          n.id === editingId
            ? { ...n, pokemonId, title: cleanTitle, text: cleanNote }
            : n
        )
      );
    } else {
      setNotes((prev) => [
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          pokemonId,
          title: cleanTitle,
          text: cleanNote,
        },
        ...prev,
      ]);
    }

    resetForm();
  }

  function handleEdit(note) {
    setEditingId(note.id);
    setPokemonId(String(note.pokemonId));
    setTitle(note.title);
    setDraft(note.text);
    setConfirmDeleteId(null);
    setErrors({});
  }

  function handleDelete(id) {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    if (confirmDeleteId === id) setConfirmDeleteId(null);
    if (editingId === id) resetForm();
  }

  function getPokemonName(id) {
    const found = roster.find((p) => String(p.id) === String(id));
    return found ? found.name : id;
  }

  const visibleNotes =
    filterId === "all"
      ? notes
      : notes.filter((n) => String(n.pokemonId) === String(filterId));

  const labelClass = isDark
    ? "text-sm font-medium text-purple-200"
    : "text-sm font-medium text-purple-800";

  const fieldClass = isDark
    ? "rounded-xl border border-slate-700 bg-slate-950/90 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-purple-400 focus:outline-none"
    : "rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-purple-600 focus:outline-none";

  const secondaryBtnClass = isDark
    ? "rounded-xl border border-slate-600 bg-slate-800 px-3.5 py-2 text-sm font-medium text-slate-200 hover:bg-slate-700"
    : "rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100";

  return (
    <div className="space-y-5">
      <form
        onSubmit={handleSubmit}
        noValidate
        className={`space-y-4 rounded-2xl border p-4 sm:p-5 transition-colors ${
          isDark
            ? "border-slate-700/80 bg-slate-900/90"
            : "border-slate-200 bg-white shadow-xs"
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <h3
            className={`text-base font-semibold ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            {editingId !== null ? "Edit Trainer Note" : "Add a Trainer Note"}
          </h3>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
              isDark
                ? "bg-purple-500/20 text-purple-200"
                : "bg-purple-100 text-purple-700"
            }`}
          >
            {notes.length} saved
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className={`flex flex-col gap-1 ${labelClass}`}>
            Pokémon
            <select
              id="note-pokemon"
              value={pokemonId}
              onChange={(e) => {
                setPokemonId(e.target.value);
                clearFieldError("pokemon");
              }}
              className={fieldClass}
            >
              <option value="">Choose a Pokémon</option>
              {roster.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            {errors.pokemon && (
              <span role="alert" className="text-xs text-rose-400">
                {errors.pokemon}
              </span>
            )}
          </label>

          <label className={`flex flex-col gap-1 ${labelClass}`}>
            Title
            <input
              id="note-title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                clearFieldError("title");
              }}
              placeholder="Battle plan"
              className={fieldClass}
            />
            {errors.title && (
              <span role="alert" className="text-xs text-rose-400">
                {errors.title}
              </span>
            )}
          </label>
        </div>

        <label className={`flex flex-col gap-1 ${labelClass}`}>
          Note
          <textarea
            id="trainer-note"
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              clearFieldError("note");
            }}
            rows={3}
            placeholder="Write your notes here..."
            className={fieldClass}
          />
          <div
            className={`flex justify-between text-xs ${
              isDark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            <span>{draft.trim().length} / 80</span>
            {errors.note && (
              <span role="alert" className="text-rose-400">
                {errors.note}
              </span>
            )}
          </div>
        </label>

        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            className="rounded-xl bg-purple-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-purple-500"
          >
            {editingId !== null ? "Save changes" : "Add note"}
          </button>

          {editingId !== null && (
            <button type="button" onClick={resetForm} className={secondaryBtnClass}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div
        className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 ${
          isDark
            ? "border-slate-700/80 bg-slate-900/60"
            : "border-slate-200 bg-slate-50"
        }`}
      >
        <label className={`flex items-center gap-2.5 ${labelClass}`}>
          Filter notes
          <select
            id="filter-pokemon"
            value={filterId}
            onChange={(e) => setFilterId(e.target.value)}
            className={fieldClass}
          >
            <option value="all">All Pokémon</option>
            {roster.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>

        <span
          role="status"
          className={`text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}
        >
          Showing {visibleNotes.length} of {notes.length} notes
        </span>
      </div>

      {visibleNotes.length === 0 ? (
        <div
          className={`rounded-2xl border border-dashed p-6 text-center text-sm ${
            isDark
              ? "border-slate-700 bg-slate-900/50 text-slate-400"
              : "border-slate-300 bg-white text-slate-600"
          }`}
        >
          <p className="font-medium">No notes match this filter.</p>
          {filterId !== "all" && (
            <button
              type="button"
              onClick={() => setFilterId("all")}
              className={`mt-2 font-semibold underline ${
                isDark ? "text-purple-300" : "text-purple-700"
              }`}
            >
              Show all notes
            </button>
          )}
        </div>
      ) : (
        <ul className="w-full space-y-3">
          {visibleNotes.map((note) => (
            <li
              key={note.id}
              className={`flex w-full flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5 transition-colors ${
                editingId === note.id
                  ? isDark
                    ? "border-purple-400 bg-slate-800"
                    : "border-purple-500 bg-purple-50/70"
                  : isDark
                    ? "border-slate-700/80 bg-slate-900/90"
                    : "border-slate-200 bg-white shadow-xs"
              }`}
            >
              <div className="space-y-1">
                <p
                  className={`text-sm font-semibold ${
                    isDark ? "text-purple-200" : "text-purple-800"
                  }`}
                >
                  {getPokemonName(note.pokemonId)} - {note.title}
                </p>
                <p
                  className={`text-sm ${
                    isDark ? "text-slate-200" : "text-slate-700"
                  }`}
                >
                  {note.text}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleEdit(note)}
                  className={secondaryBtnClass}
                >
                  Edit
                </button>

                {confirmDeleteId === note.id ? (
                  <>
                    <button
                      type="button"
                      onClick={() => handleDelete(note.id)}
                      className="rounded-xl bg-rose-600 px-3 py-2 text-xs font-semibold text-white hover:bg-rose-500"
                    >
                      Delete note
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className={secondaryBtnClass}
                    >
                      Keep note
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(note.id)}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
                      isDark
                        ? "border-rose-500/40 bg-rose-950/60 text-rose-200 hover:bg-rose-900/70"
                        : "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
                    }`}
                  >
                    Delete
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
