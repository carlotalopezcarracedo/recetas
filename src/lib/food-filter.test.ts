import { describe, expect, it } from "vitest";
import { FOODS, FOOD_IDS, PAUSED_FOODS } from "@/data/foods";
import { recipes } from "@/data/recipes";
import { getAvailableFoods, getRecipeFoods, isHomeRecipe, pickCombination, requiresPausedFood, recipeMatchesFoods, splitByFoodMatch } from "@/lib/food-filter";

const bySlug = (slug: string) => {
  const recipe = recipes.find((item) => item.slug === slug);
  if (!recipe) throw new Error(`Falta la receta ${slug}`);
  return recipe;
};

describe("filtro por alimentos", () => {
  it("exige todos los grupos, pero dentro de cada uno basta con un alimento", () => {
    const gnocchi = bySlug("noquis-salteados-proteina-verduras");
    expect(recipeMatchesFoods(gnocchi, ["noquis", "pollo", "puerro"])).toBe(true);
    expect(recipeMatchesFoods(gnocchi, ["noquis", "pollo", "salmon"])).toBe(true);
    expect(recipeMatchesFoods(gnocchi, ["arroz", "pollo"])).toBe(false);
  });

  it("pone aparte las recetas que admiten todo lo marcado", () => {
    const selected = ["pollo", "noquis", "calabacin", "tomate"] as const;
    const matching = recipes.filter((recipe) => recipeMatchesFoods(recipe, selected));
    const { full, partial } = splitByFoodMatch(matching, selected);
    expect(full).toContain(bySlug("noquis-salteados-proteina-verduras"));
    expect(full.length + partial.length).toBe(matching.length);
    for (const recipe of full) for (const food of selected) expect(getRecipeFoods(recipe).has(food)).toBe(true);
  });

  it("marcar un alimento disponible siempre deja resultados", () => {
    for (const first of FOOD_IDS) {
      for (const second of getAvailableFoods(recipes, [first])) {
        expect(recipes.some((recipe) => recipeMatchesFoods(recipe, [first, second])), `${first} + ${second}`).toBe(true);
      }
    }
  });

  it("todos los alimentos del catálogo tienen alguna receta", () => {
    const used = new Set(recipes.flatMap((recipe) => [...getRecipeFoods(recipe)]));
    expect(FOOD_IDS.filter((food) => !used.has(food))).toEqual([]);
  });

  it("no mezcla arroz con soja texturizada", () => {
    const offenders = recipes.filter((recipe) => recipeMatchesFoods(recipe, ["arroz", "soja-texturizada"]));
    expect(offenders.map((recipe) => recipe.slug)).toEqual([]);
  });

  it("propone una combinación concreta que respeta lo marcado", () => {
    const recipe = bySlug("noquis-salteados-proteina-verduras");
    for (let run = 0; run < 50; run += 1) {
      const foods = pickCombination(recipe, ["cerdo", "zanahoria"]);
      expect(foods.filter((food) => FOODS[food].group === "proteina" && food !== "cottage")).toEqual(["cerdo"]);
      expect(foods).toContain("zanahoria");
      expect(foods).toContain("noquis");
      expect(foods).not.toContain("aceite");
    }
  });

  it("respeta lo que no sienta bien: ni garbanzos ni alubias enteros", () => {
    const text = recipes.map((recipe) => [recipe.slug, ...recipe.ingredients.map((ingredient) => ingredient.name)].join(" "));
    expect(text.filter((value) => /garbanzos|alubias|guacamole/i.test(value))).toEqual([]);
  });

  it("distingue lo que se puede hacer con lo que suele haber en casa", () => {
    expect(isHomeRecipe(bySlug("noquis-bolonesa-soja"))).toBe(true);
    expect(isHomeRecipe(bySlug("sopa-juliana"))).toBe(true);
    expect(isHomeRecipe(bySlug("curry-coco-arroz"))).toBe(false);
    expect(isHomeRecipe(bySlug("salteado-col-cerdo-fideos"))).toBe(false);
  });

  it("prefiere soja para cenar y no propone lo que está en pausa", () => {
    for (let run = 0; run < 50; run += 1) {
      expect(pickCombination(bySlug("noquis-salteados-proteina-verduras"), [], ["soja-texturizada"])).toContain("soja-texturizada");
      expect(pickCombination(bySlug("noquis-salteados-proteina-verduras"), ["cerdo"], ["soja-texturizada"])).toContain("cerdo");
      expect(pickCombination(bySlug("boniato-relleno"), []).some((food) => PAUSED_FOODS.has(food))).toBe(false);
    }
    expect(requiresPausedFood(bySlug("bandeja-salmon-boniato-brocoli"))).toBe(true);
    expect(requiresPausedFood(bySlug("boniato-relleno"))).toBe(false);
  });
});
