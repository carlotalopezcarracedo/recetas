import type { FoodId } from "@/data/foods";
import type { IngredientGroup, MealType, Recipe, RecipeIngredient, RecipeStep } from "@/types/recipe";

// Formato corto para recetas del día a día. Genera los IDs y rellena lo común,
// así que añadir una receta consiste en escribir ingredientes, elecciones y pasos.

type IngredientInput = Omit<RecipeIngredient, "id" | "groupId" | "sectionId">;
type Extra = Pick<IngredientInput, "notes" | "optional" | "atHome">;
type ChoiceInput = { title: string; instruction: string; pick: IngredientGroup["selection"]; options: IngredientInput[] };
type StepInput = { title: string; text: string; minutes?: number; done?: string; warning?: string };

export type QuickRecipeInput = {
  slug: string;
  name: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  origin: NonNullable<Recipe["origin"]>;
  tags: string[];
  keywords?: string[];
  /** `wait`: reposo o enfriado sin hacer nada; también suma en el total. */
  minutes: { prep: number; cook: number; wait?: number };
  difficulty?: Recipe["difficulty"];
  mealTypes?: MealType[];
  flavorType?: Recipe["flavorType"];
  recipeKind?: Recipe["recipeKind"];
  servings?: Recipe["servings"];
  tools: string[];
  ingredients: IngredientInput[];
  choices?: ChoiceInput[];
  steps: StepInput[];
  notes?: string[];
  warnings?: string[];
  variations?: Recipe["variations"];
  lastUpdated: string;
};

/** Gramos por ración: `g(130, "de pechuga de pollo", ["pollo"])`. */
export const g = (quantity: number, name: string, foods?: FoodId[], extra?: Extra): IngredientInput => ({ quantity, unit: "g", name, foods, ...extra });
export const ml = (quantity: number, name: string, foods?: FoodId[], extra?: Extra): IngredientInput => ({ quantity, unit: "ml", name, foods, ...extra });
/** Unidades con plural: `u(0.5, "calabacín", "calabacines", "en tiras", ["calabacin"])`. */
export const u = (quantity: number, unit: string, unitPlural: string, name: string, foods?: FoodId[], extra?: Extra): IngredientInput => ({ quantity, unit, unitPlural, name, foods, ...extra });
/** Medida a ojo, que no se multiplica: `t("un chorrito", "de salsa de soja")`. */
export const t = (displayQuantity: string, name: string, foods?: FoodId[], extra?: Extra): IngredientInput => ({ displayQuantity, scalable: false, name, foods, ...extra });

export function buildRecipe(input: QuickRecipeInput): Recipe {
  const { slug, choices = [], minutes } = input;
  const groupId = (index: number) => `${slug}-eleccion-${index + 1}`;
  const steps: RecipeStep[] = input.steps.map((step, index) => ({
    id: `${slug}-paso-${index + 1}`,
    title: step.title,
    instruction: step.text,
    ...(step.minutes ? { durationSeconds: step.minutes * 60, timerLabel: `${step.minutes} minutos`, timerIncrementSeconds: 60 } : {}),
    ...(step.done ? { completionCondition: step.done } : {}),
    ...(step.warning ? { warning: step.warning } : {}),
  }));

  return {
    id: `recipe-${slug}`,
    slug,
    name: input.name,
    shortDescription: input.summary,
    image: input.image,
    imageAlt: input.imageAlt,
    origin: input.origin,
    approximate: true,
    mealTypes: input.mealTypes ?? ["comida", "cena"],
    flavorType: input.flavorType ?? "salado",
    recipeKind: input.recipeKind,
    tags: input.tags,
    keywords: input.keywords,
    prepTimeMinutes: minutes.prep,
    cookTimeMinutes: minutes.cook,
    waitTimeMinutes: minutes.wait,
    totalTimeMinutes: minutes.prep + minutes.cook + (minutes.wait ?? 0),
    difficulty: input.difficulty ?? "facil",
    servings: input.servings ?? { amount: 1, unit: "raciones", unitSingular: "ración", scalable: true, min: 1, max: 6 },
    tools: input.tools,
    ingredients: [
      ...input.ingredients.map((ingredient, index) => ({ ...ingredient, id: `${slug}-ingrediente-${index + 1}` })),
      ...choices.flatMap((choice, choiceIndex) =>
        choice.options.map((option, index) => ({ ...option, id: `${groupId(choiceIndex)}-${index + 1}`, groupId: groupId(choiceIndex) })),
      ),
    ],
    ingredientGroups: choices.map((choice, index) => ({ id: groupId(index), title: choice.title, instruction: choice.instruction, selection: choice.pick })),
    steps,
    notes: input.notes,
    warnings: input.warnings,
    variations: input.variations,
    version: "0.1",
    lastUpdated: input.lastUpdated,
  };
}

// Opciones que se repiten en muchas recetas, con su cantidad orientativa por ración.
const proteins = {
  pollo: g(130, "de pechuga o contramuslo de pollo en trozos", ["pollo"], { notes: "Si ya está hervido y desmenuzado, usa unos 90 g y añádelo al final, solo para calentarlo." }),
  cerdo: g(130, "de lomo o solomillo de cerdo en tiras", ["cerdo"], { notes: "Si ya está hervido y desmenuzado, usa unos 90 g y añádelo al final, solo para calentarlo." }),
  ternera: g(130, "de ternera en tiras o picada", ["ternera"]),
  soja: g(30, "de soja texturizada (peso en seco)", ["soja-texturizada"], { notes: "La gruesa es la habitual; la fina, para boloñesas. Hidrátala 10 minutos en agua caliente con un cubito de caldo y escúrrela." }),
  langostinos: g(120, "de langostinos cocidos y pelados", ["langostinos"], { notes: "Ya vienen cocidos: añádelos al final, solo para calentarlos." }),
  huevo: u(2, "huevo", "huevos", "", ["huevo"]),
  atun: u(1, "lata", "latas", "de atún escurrido", ["atun"]),
};

const vegetables = {
  calabacin: u(0.5, "calabacín", "calabacines", "", ["calabacin"]),
  zanahoria: u(1, "zanahoria", "zanahorias", "", ["zanahoria"]),
  puerro: u(0.5, "puerro", "puerros", "", ["puerro"]),
  tomate: u(1, "tomate", "tomates", "", ["tomate"], { notes: "Suelta jugo y hace un poco de salsa." }),
  espinaca: u(1, "puñado", "puñados", "de espinaca fresca", ["espinaca"], { notes: "Al final: se reduce en un minuto." }),
  pimiento: g(60, "de pimiento rojo y verde troceado", ["pimiento"], { notes: "Puede ir congelado, directo a la sartén." }),
  brocoli: g(100, "de brócoli en ramilletes pequeños", ["brocoli"], { notes: "Puede ir congelado." }),
  cebolla: g(40, "de cebolla picada", ["cebolla"], { notes: "Puede ir congelada." }),
  champinones: g(80, "de champiñones laminados", ["champinones"]),
};

export function chooseProtein(...options: Array<keyof typeof proteins>): ChoiceInput {
  return { title: "Escoge la proteína", instruction: "Una sola, la que más apetezca.", pick: "one", options: options.map((key) => proteins[key]) };
}

export function chooseVegetables(...options: Array<keyof typeof vegetables>): ChoiceInput {
  return { title: "Escoge las verduras", instruction: "Combina dos o tres, según lo que haya en casa.", pick: "any", options: options.map((key) => vegetables[key]) };
}

export const oil = t("un chorrito", "de aceite de oliva virgen extra", ["aceite"]);
export const salt = t("al gusto", "de sal y especias");
