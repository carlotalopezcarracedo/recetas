import { buildRecipe, g, ml, t, u } from "@/data/build-recipe";
import type { Recipe } from "@/types/recipe";

// Lo que Carlota deja hecho para tirar de ello entre semana, y su chai de las mañanas.
const lastUpdated = "2026-12-22";
const origin = "carlota";
const batch = { amount: 1, unit: "tandas", unitSingular: "tanda", scalable: true, min: 1, max: 4 };

export const basicRecipes: Recipe[] = [
  buildRecipe({
    slug: "carne-desmenuzada",
    name: "Pollo o cerdo desmenuzado para tener hecho",
    summary: "Hervido, desmenuzado y guardado. Cualquier comida de este recetario se acorta un buen rato.",
    image: "/images/recipes/carne-desmenuzada.webp",
    imageAlt: "Fuente de pollo cocido y desmenuzado, con dos tenedores y un tarro lleno al fondo",
    origin, lastUpdated, recipeKind: "preparacion-base", servings: batch,
    tags: ["preparación base", "preparar con antelación"], keywords: ["mechado", "batch cooking", "pechuga", "lomo"],
    minutes: { prep: 10, cook: 20 }, difficulty: "muy-facil", tools: ["Olla", "Dos tenedores", "Recipientes con tapa"],
    ingredients: [t("la necesaria", "de agua para cubrir"), t("al gusto", "de sal y hierbas")],
    choices: [{ title: "Escoge la carne", instruction: "Una por olla.", pick: "one", options: [g(500, "de pechuga de pollo", ["pollo"]), g(500, "de lomo de cerdo en trozos grandes", ["cerdo"])] }],
    steps: [
      { title: "Hierve", text: "Cubre la carne con agua y sal, lleva a ebullición y baja a fuego suave.", minutes: 20, done: "Al cortar la pieza más gruesa, no queda rosa por dentro." },
      { title: "Desmenuza", text: "Deja que se temple y deshiláchala con dos tenedores. Guarda un poco del caldo para que no se seque." },
      { title: "Guarda", text: "Reparte en recipientes pequeños y mételos pronto en la nevera o el congelador.", warning: "En la nevera, consúmela en 2 o 3 días. Lo demás, al congelador." },
    ],
  }),
  buildRecipe({
    slug: "caldo-concentrado-cubitos",
    name: "Caldo concentrado en cubitos",
    summary: "Caldo de pollo o de huesos, reducido al máximo y congelado en cubitera. El truco para dar sabor a la soja texturizada.",
    image: "/images/recipes/caldo-concentrado-cubitos.webp",
    imageAlt: "Cubitos de caldo concentrado congelado en un cuenco, junto a la cubitera",
    origin, lastUpdated, recipeKind: "preparacion-base", servings: batch,
    tags: ["preparación base", "preparar con antelación"], keywords: ["caldo de huesos", "caldo de pollo", "congelador"],
    minutes: { prep: 10, cook: 210 }, tools: ["Olla grande", "Colador", "Cubitera"],
    ingredients: [g(1000, "de huesos o carcasas de pollo"), t("la necesaria", "de agua para cubrir"), u(1, "zanahoria", "zanahorias", "", undefined, { optional: true }), u(1, "puerro", "puerros", "", undefined, { optional: true })],
    steps: [
      { title: "Cuece", text: "Cubre los huesos y la verdura con agua y cuece a fuego suave. Los huesos de ternera agradecen más tiempo.", minutes: 150 },
      { title: "Cuela y reduce", text: "Cuela el caldo y hiérvelo destapado hasta que quede muy concentrado. Vigílalo al final.", minutes: 60, done: "Queda poco líquido, oscuro y con cuerpo." },
      { title: "Congela", text: "Enfría rápido, por ejemplo con la olla en agua con hielo, y llena la cubitera.", warning: "No lo dejes horas a temperatura ambiente." },
      { title: "Úsalo", text: "Un cubito en el agua de hidratar la soja, en el arroz, en un salteado o como base de sopa." },
    ],
    notes: ["Al reducir se concentra el sabor: mejor salar al final, en el plato."],
  }),
  buildRecipe({
    slug: "topping-casero-verduras",
    name: "Topping casero de verduras y tomate seco",
    summary: "Tu versión del topping de bote: sopa juliana deshidratada y tomate seco, todo molido.",
    image: "/images/recipes/topping-casero-verduras.webp",
    imageAlt: "Tarro de topping de verduras deshidratadas y tomate seco, con una cucharita de madera",
    origin, lastUpdated, recipeKind: "preparacion-base", servings: batch,
    tags: ["preparación base", "rápida", "sin cocinar"], keywords: ["sazonador", "trevijano", "condimento", "mercadona"],
    minutes: { prep: 10, cook: 0 }, difficulty: "muy-facil", tools: ["Molinillo o picadora", "Tarro con tapa"],
    ingredients: [g(50, "de sopa juliana deshidratada", ["zanahoria", "puerro", "cebolla"], { atHome: true, notes: "Retira la patata y la chirivía." }), g(20, "de tomate seco", ["tomate"]), t("un poco", "de sésamo", ["sesamo"], { optional: true })],
    steps: [
      { title: "Separa", text: "Quita de la mezcla los trozos de patata y chirivía." },
      { title: "Muele", text: "Tritura la verdura con el tomate seco a golpes cortos, hasta el tamaño que te guste.", done: "Queda suelto, sin apelmazarse." },
      { title: "Guarda", text: "Pásalo a un tarro bien seco y cerrado. Usa siempre una cuchara seca." },
    ],
    notes: ["Va bien sobre huevos, patata, ñoquis, tostadas y cremas. Échalo con algo de humedad o deja que repose para que se ablande."],
  }),
  buildRecipe({
    slug: "chai-latte-mananas",
    name: "Chai latte de las mañanas",
    summary: "Té chai bien cargado con un poquito de leche.",
    image: "/images/recipes/chai-latte-mananas.webp",
    imageAlt: "Taza de chai latte con espuma y canela por encima",
    origin, lastUpdated, recipeKind: "bebida", flavorType: "dulce", mealTypes: ["desayuno", "merienda"],
    tags: ["rápida"], keywords: ["té", "especiado", "infusión"],
    minutes: { prep: 1, cook: 5 }, difficulty: "muy-facil", tools: ["Taza", "Hervidor"],
    ingredients: [u(1, "bolsita", "bolsitas", "de té chai"), ml(150, "de agua caliente"), t("un poquito", "de leche"), t("una pizca", "de canela de Ceilán", undefined, { optional: true })],
    steps: [
      { title: "Infusiona", text: "Cubre la bolsita con el agua caliente y tapa la taza.", minutes: 4 },
      { title: "Añade la leche", text: "Caliéntala, bátela si quieres espuma, y viértela sobre el té. Termina con la canela." },
    ],
  }),
];
