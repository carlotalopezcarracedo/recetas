import { describe, expect, it } from "vitest";
import { recipes } from "@/data/recipes";
import { EMPTY_FILTERS, filterRecipes, formatMinutes, normalizeText } from "@/lib/recipe-utils";

describe("normalizeText", () => {
  it("ignora tildes, mayúsculas y signos", () => {
    expect(normalizeText("  SARTÉN, Rápida  ")).toBe("sarten rapida");
  });
});

describe("filterRecipes", () => {
  it.each([
    "avena",
    "vainilla",
    "claras",
    "chocolate",
    "crepe",
    "queso",
    "maicena",
    "air fryer",
    "horno",
    "Camembert",
    "postre",
    "tortilla",
    "patata",
    "soja",
    "brocoli",
    "espinaca",
    "calabacin",
    "cena",
    "maiz",
    "arandanos",
    "frutos secos",
    "bolitas",
    "falafel",
    "mazorca",
    "aguacate",
    "curcuma",
    "noquis",
    "copos de patata",
    "harina de arroz",
    "maicena",
    "acompanamiento",
    "ensalada",
    "bowl",
    "preparacion base",
    "balanza",
    "gramos",
  ])(
    "encuentra resultados para %s",
    (query) => {
      expect(filterRecipes(recipes, query, EMPTY_FILTERS).length).toBeGreaterThan(0);
    },
  );

  it("encuentra las recetas nuevas con texto normalizado", () => {
    expect(filterRecipes(recipes, "maiz", EMPTY_FILTERS).map((recipe) => recipe.slug)).toContain("tarta-queso-pequena");
    expect(filterRecipes(recipes, "brocoli", EMPTY_FILTERS).map((recipe) => recipe.slug)).toContain("tortilla-patata-soja-texturizada");
    expect(filterRecipes(recipes, "arandanos", EMPTY_FILTERS).map((recipe) => recipe.slug)).toContain("bol-avena-fruta-frutos-secos");
    expect(filterRecipes(recipes, "curcuma", EMPTY_FILTERS).map((recipe) => recipe.slug)).toContain("bolitas-soja-texturizada-verdura");
    expect(filterRecipes(recipes, "falafel", EMPTY_FILTERS).map((recipe) => recipe.slug)).toContain("bolitas-soja-texturizada-verdura");
    expect(filterRecipes(recipes, "maiz", EMPTY_FILTERS).map((recipe) => recipe.slug)).toContain("bolitas-soja-texturizada-verdura");
  });

  it("encuentra los ñoquis por nombre, uso, ingrediente y requisitos de precisión", () => {
    for (const query of ["noquis", "copos patata", "harina arroz", "ensalada", "preparacion base", "balanza"]) {
      expect(filterRecipes(recipes, query, EMPTY_FILTERS).map((recipe) => recipe.slug)).toContain("noquis-caseros-patata");
    }
  });

  it("combina categoría, tipo y etiqueta", () => {
    const result = filterRecipes(recipes, "", {
      ...EMPTY_FILTERS,
      mealTypes: ["desayuno"],
      flavorTypes: ["dulce"],
      tags: ["microondas"],
    });
    expect(result.map((recipe) => recipe.slug)).toEqual(expect.arrayContaining(["bizcocho-microondas", "banana-bread-microondas", "manzana-canela-microondas"]));
    expect(result.every((recipe) => recipe.mealTypes.includes("desayuno") && recipe.flavorType === "dulce" && recipe.tags.includes("microondas"))).toBe(true);
    expect(result.map((recipe) => recipe.slug)).not.toContain("pan-expres-microondas");
  });

  it("filtra favoritas usando el conjunto proporcionado", () => {
    const result = filterRecipes(
      recipes,
      "",
      { ...EMPTY_FILTERS, favoritesOnly: true },
      new Set(["recipe-crepes-caseras"]),
    );
    expect(result.map((recipe) => recipe.slug)).toEqual(["crepes-caseras"]);
  });

  it("«Listo en 15 minutos» cuenta también los reposos", () => {
    const slugs = filterRecipes(recipes, "", { ...EMPTY_FILTERS, quick: true }).map((recipe) => recipe.slug);
    expect(slugs).toEqual(expect.arrayContaining(["banana-bread-microondas", "tostada-pate-edamame"]));
    for (const slow of ["banana-bread-horno", "pudin-chia-cacao", "helado-platano-cacahuete"]) expect(slugs).not.toContain(slow);
  });

  it("escribe las horas de forma legible", () => {
    expect([45, 60, 87].map(formatMinutes)).toEqual(["45 min", "1 h", "1 h 27 min"]);
  });
});
