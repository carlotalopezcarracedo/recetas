"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { FilterChips } from "@/components/filter-chips";
import { FoodPicker } from "@/components/food-picker";
import { RecipeGrid } from "@/components/recipe-grid";
import { SearchBar } from "@/components/search-bar";
import { SuggestionCard, type Suggestion } from "@/components/suggestion-card";
import { useFavorites } from "@/hooks/use-favorites";
import type { FoodId } from "@/data/foods";
import { getAvailableFoods, isHomeRecipe, pickCombination, requiresPausedFood, splitByFoodMatch } from "@/lib/food-filter";
import { EMPTY_FILTERS, filterRecipes, type RecipeFilters } from "@/lib/recipe-utils";
import { pickFresh, readSuggestionHistory, rememberSuggestion } from "@/lib/suggestion-history";
import type { MealType, Recipe } from "@/types/recipe";

type RecipeExplorerProps = { recipes: Recipe[]; favoritesOnly?: boolean };
// En casa de Carlota: carne a mediodía y soja texturizada por la noche.
const PREFERRED_PROTEIN: Partial<Record<MealType, FoodId[]>> = { comida: ["pollo", "cerdo"], cena: ["soja-texturizada"] };

type ExplorerState = { query: string; filters: RecipeFilters };

// Conserva la selección al abrir una receta y volver. Se pierde al recargar, a propósito.
const remembered = new Map<string, ExplorerState>();

function toggleValue<T>(values: T[], value: T): T[] {
  return values.includes(value) ? values.filter((item) => item !== value) : [...values, value];
}

export function RecipeExplorer({ recipes, favoritesOnly = false }: RecipeExplorerProps) {
  const memoryKey = favoritesOnly ? "favoritas" : "inicio";
  const [{ query, filters }, setState] = useState<ExplorerState>(
    () => remembered.get(memoryKey) ?? { query: "", filters: { ...EMPTY_FILTERS, favoritesOnly } },
  );
  const [suggestion, setSuggestion] = useState<Suggestion | null>(null);
  const suggestionRef = useRef<HTMLDivElement>(null);
  const { favorites } = useFavorites();
  const favoriteSet = useMemo(() => new Set(favorites), [favorites]);

  useEffect(() => {
    remembered.set(memoryKey, { query, filters });
  }, [memoryKey, query, filters]);

  useEffect(() => {
    if (suggestion) suggestionRef.current?.scrollIntoView({ block: "center" });
  }, [suggestion]);

  const filteredRecipes = useMemo(
    () => filterRecipes(recipes, query, filters, favoriteSet),
    [recipes, query, filters, favoriteSet],
  );
  const { full, partial } = useMemo(() => splitByFoodMatch(filteredRecipes, filters.foods), [filteredRecipes, filters.foods]);
  const availableFoods = useMemo(
    () => getAvailableFoods(filterRecipes(recipes, query, { ...filters, foods: [] }, favoriteSet), filters.foods),
    [recipes, query, filters, favoriteSet],
  );
  const hasFilters = query.length > 0 || filters.atHome || filters.quick || filters.mealTypes.length + filters.flavorTypes.length + filters.tags.length + filters.origins.length + filters.foods.length > 0;

  function update(next: Partial<ExplorerState>) {
    setSuggestion(null);
    setState((current) => ({ ...current, ...next }));
  }

  function updateFilters(next: Partial<RecipeFilters>) {
    update({ filters: { ...filters, ...next } });
  }

  function surprise() {
    // Si se han marcado alimentos, primero las que los admiten todos. Si no, fuera las
    // preparaciones sueltas y lo que ahora no apetece. Y sin más filtros, la pregunta
    // es qué comer: algo salado y con lo que haya en casa.
    let candidates = full.length > 0 ? full : partial;
    if (filters.foods.length === 0) {
      const appealing = candidates.filter((recipe) => recipe.recipeKind !== "preparacion-base" && !requiresPausedFood(recipe));
      if (appealing.length > 0) candidates = appealing;
    }
    const onlyHomeFilter = query.length + filters.foods.length + filters.mealTypes.length + filters.flavorTypes.length + filters.tags.length + filters.origins.length === 0;
    if (onlyHomeFilter && !favoritesOnly) candidates = candidates.filter((recipe) => recipe.flavorType === "salado" && recipe.mealTypes.some((meal) => meal === "comida" || meal === "cena") && isHomeRecipe(recipe));
    const recipe = pickFresh(candidates, readSuggestionHistory());
    if (!recipe) return;
    rememberSuggestion(recipe.id);
    setSuggestion({ recipe, foods: pickCombination(recipe, filters.foods, filters.mealTypes.length === 1 ? PREFERRED_PROTEIN[filters.mealTypes[0]] : []) });
  }

  const resultsTitle = favoritesOnly ? "Tus favoritas" : filters.foods.length > 1 && full.length > 0 ? "Con todo lo que has marcado" : "Recetas";

  return (
    <section className="explorer" aria-labelledby="recipe-results-title">
      {!favoritesOnly && (
        <FoodPicker
          selected={filters.foods}
          available={availableFoods}
          resultCount={filteredRecipes.length}
          atHome={filters.atHome}
          onAtHomeToggle={() => updateFilters({ atHome: !filters.atHome })}
          quick={filters.quick}
          onQuickToggle={() => updateFilters({ quick: !filters.quick })}
          onToggle={(food) => updateFilters({ foods: toggleValue(filters.foods, food) })}
          onClear={() => updateFilters({ foods: [] })}
          onSurprise={surprise}
        />
      )}
      {suggestion && <div ref={suggestionRef}><SuggestionCard suggestion={suggestion} onAnother={surprise} /></div>}
      <SearchBar value={query} onChange={(value) => update({ query: value })} />
      <FilterChips
        filters={filters}
        onMealToggle={(value) => updateFilters({ mealTypes: toggleValue(filters.mealTypes, value) })}
        onOriginToggle={(value) => updateFilters({ origins: toggleValue(filters.origins, value) })}
        onFlavorToggle={(value) => updateFilters({ flavorTypes: toggleValue(filters.flavorTypes, value) })}
        onTagToggle={(value) => updateFilters({ tags: toggleValue(filters.tags, value) })}
        onReset={() => update({ query: "", filters: { ...EMPTY_FILTERS, favoritesOnly } })}
        hasFilters={hasFilters}
      />
      <div className="results-heading" id="resultados">
        <h2 id="recipe-results-title">{resultsTitle}</h2>
        <p aria-live="polite">{filteredRecipes.length} {filteredRecipes.length === 1 ? "receta encontrada" : "recetas encontradas"}</p>
      </div>
      {full.length > 0 && <RecipeGrid recipes={full} selectedFoods={filters.foods} />}
      {full.length > 0 && partial.length > 0 && <div className="results-heading"><h2>Con una parte</h2><p>Lo más parecido, primero</p></div>}
      {partial.length > 0 && <RecipeGrid recipes={partial} selectedFoods={filters.foods} />}
      {filteredRecipes.length === 0 && <RecipeGrid recipes={[]} favoritesOnly={favoritesOnly && favorites.length === 0 && !hasFilters} />}
    </section>
  );
}
