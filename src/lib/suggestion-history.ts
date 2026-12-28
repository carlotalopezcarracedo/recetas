import type { Recipe } from "@/types/recipe";

const STORAGE_KEY = "recetas:sugeridas";

/** Elige entre las que aún no han salido; si ya han salido todas, entre las menos recientes. */
export function pickFresh(candidates: readonly Recipe[], history: readonly string[], random: () => number = Math.random): Recipe | undefined {
  const lastSeen = (recipe: Recipe) => history.lastIndexOf(recipe.id);
  const unseen = candidates.filter((recipe) => lastSeen(recipe) === -1);
  const pool = unseen.length > 0 ? unseen : [...candidates].sort((a, b) => lastSeen(a) - lastSeen(b)).slice(0, Math.ceil(candidates.length / 2));
  return pool[Math.floor(random() * pool.length)];
}

/** Se guarda en el navegador para que tampoco se repita de un día para otro. */
export function readSuggestionHistory(): string[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(stored) ? stored.filter((id): id is string => typeof id === "string") : [];
  } catch {
    return [];
  }
}

export function rememberSuggestion(id: string): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...readSuggestionHistory().filter((item) => item !== id), id]));
  } catch {
    // Sin almacenamiento disponible, solo se pierde la memoria de lo ya sugerido.
  }
}
