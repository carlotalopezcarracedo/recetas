import { FOOD_GROUPS, FOODS, HOME_FOODS, PAUSED_FOODS, type FoodId } from "@/data/foods";
import type { Recipe, RecipeIngredient } from "@/types/recipe";

export function getRecipeFoods(recipe: Recipe): Set<FoodId> {
  return new Set(recipe.ingredients.flatMap((ingredient) => ingredient.foods ?? []));
}

const isAtHome = (ingredient: RecipeIngredient) => ingredient.atHome || (ingredient.foods ?? []).every((food) => HOME_FOODS.has(food));

/** Se puede hacer con lo que suele haber en casa, eligiendo bien entre las alternativas. */
export function isHomeRecipe(recipe: Recipe): boolean {
  const required = recipe.ingredients.filter((ingredient) => !ingredient.optional);
  return (
    required.filter((ingredient) => !ingredient.groupId).every(isAtHome) &&
    (recipe.ingredientGroups ?? []).every(({ id }) => {
      const options = required.filter((ingredient) => ingredient.groupId === id);
      return options.length === 0 || options.some(isAtHome);
    })
  );
}

/** Necesita algo que ahora mismo no apetece, sin alternativa posible. */
export function requiresPausedFood(recipe: Recipe): boolean {
  return recipe.ingredients.some((ingredient) => !ingredient.optional && !ingredient.groupId && ingredient.foods?.some((food) => PAUSED_FOODS.has(food)));
}

/** Entre grupos se exige todo; dentro de un grupo basta con que la receta admita uno. */
export function recipeMatchesFoods(recipe: Recipe, selected: readonly FoodId[]): boolean {
  if (selected.length === 0) return true;
  const foods = getRecipeFoods(recipe);
  return FOOD_GROUPS.every(({ id }) => {
    const wanted = selected.filter((food) => FOODS[food].group === id);
    return wanted.length === 0 || wanted.some((food) => foods.has(food));
  });
}

export function getMatchedFoods(recipe: Recipe, selected: readonly FoodId[]): FoodId[] {
  const foods = getRecipeFoods(recipe);
  return selected.filter((food) => foods.has(food));
}

/** Separa las recetas que admiten todo lo marcado de las que admiten solo una parte. */
export function splitByFoodMatch(recipes: Recipe[], selected: readonly FoodId[]): { full: Recipe[]; partial: Recipe[] } {
  const scored = recipes.map((recipe) => ({ recipe, score: getMatchedFoods(recipe, selected).length }));
  return {
    full: scored.filter(({ score }) => score === selected.length).map(({ recipe }) => recipe),
    partial: scored
      .filter(({ score }) => score < selected.length)
      .sort((a, b) => b.score - a.score)
      .map(({ recipe }) => recipe),
  };
}

/** Lo que quedaría disponible al marcar cada alimento, sin contar lo ya marcado en su mismo grupo. */
export function getAvailableFoods(recipes: Recipe[], selected: readonly FoodId[]): Set<FoodId> {
  const available = new Set<FoodId>();
  for (const { id } of FOOD_GROUPS) {
    const otherGroups = selected.filter((food) => FOODS[food].group !== id);
    for (const recipe of recipes) {
      if (!recipeMatchesFoods(recipe, otherGroups)) continue;
      for (const food of getRecipeFoods(recipe)) if (FOODS[food].group === id) available.add(food);
    }
  }
  return available;
}

function shuffle<T>(items: readonly T[], random: () => number): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1));
    [result[index], result[target]] = [result[target], result[index]];
  }
  return result;
}

/**
 * Propone una versión concreta de una receta flexible. Manda lo que se haya marcado; después,
 * lo preferido para ese momento del día, y después lo que suele haber en casa y apetece.
 */
export function pickCombination(recipe: Recipe, selected: readonly FoodId[], preferred: readonly FoodId[] = [], random: () => number = Math.random): FoodId[] {
  const rank = (ingredient: RecipeIngredient) => {
    const foods = ingredient.foods ?? [];
    if (foods.some((food) => preferred.includes(food))) return 0;
    return isAtHome(ingredient) && !foods.some((food) => PAUSED_FOODS.has(food)) ? 1 : 2;
  };
  const isWanted = (ingredient: RecipeIngredient) => ingredient.foods?.some((food) => selected.includes(food)) ?? false;
  const chosen = recipe.ingredients.filter((ingredient) => !ingredient.groupId && (!ingredient.optional || isWanted(ingredient)));

  for (const group of recipe.ingredientGroups ?? []) {
    const options = shuffle(recipe.ingredients.filter((ingredient) => ingredient.groupId === group.id && ingredient.foods?.length), random)
      .sort((a, b) => rank(a) - rank(b));
    const wanted = options.filter(isWanted);
    if (group.selection === "one") {
      const option = wanted[0] ?? options[0];
      if (option) chosen.push(option);
    } else {
      const rest = options.filter((option) => !wanted.includes(option));
      chosen.push(...wanted, ...rest.slice(0, Math.max(0, 2 - wanted.length)));
    }
  }

  const foods = new Set(chosen.flatMap((ingredient) => ingredient.foods ?? []));
  // El aceite está en casi todo: solo merece mención si se ha pedido.
  if (!selected.includes("aceite")) foods.delete("aceite");
  return [...foods].sort((a, b) => FOOD_GROUPS.findIndex(({ id }) => id === FOODS[a].group) - FOOD_GROUPS.findIndex(({ id }) => id === FOODS[b].group));
}

export function formatFoodList(foods: readonly FoodId[]): string {
  return new Intl.ListFormat("es", { type: "conjunction" }).format(foods.map((food) => FOODS[food].label.toLocaleLowerCase("es")));
}
