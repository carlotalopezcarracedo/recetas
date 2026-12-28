import { buildRecipe, g, ml, t, u } from "@/data/build-recipe";
import type { Recipe } from "@/types/recipe";

// Desayunos, meriendas y postres con la fruta y la despensa de Carlota.
// Las claras de bote se quedan fuera a propósito: las tiene aborrecidas.
const lastUpdated = "2026-12-22";
const origin = "idea";
const flavorType = "dulce";

const cinnamon = t("un poco", "de canela de Ceilán");
const freshCheese = u(3, "cucharada", "cucharadas", "de queso fresco batido", ["queso-fresco"]);
// El método de su bizcocho de siempre: tapado, sin la potencia máxima y sin interrumpir.
const microwaveStep = {
  title: "Al microondas", text: "Limpia los bordes, tapa el bol con un plato y cocina 4 minutos a la penúltima potencia, sin abrir ni parar.",
  minutes: 4, done: "Al pinchar en el centro, el palillo sale limpio.", warning: "El plato y el bol queman. En otro microondas, haz antes una prueba.",
};
const pistachios = t("unos pocos", "pistachos troceados", ["frutos-secos"]);

export const sweetIdeas: Recipe[] = [
  buildRecipe({
    slug: "bizcocho-zanahoria-microondas",
    name: "Bizcocho de zanahoria y canela al microondas",
    summary: "El primo de tu bizcocho de siempre, jugoso y con cobertura de queso fresco batido.",
    image: "/images/recipes/bizcocho-zanahoria-microondas.webp",
    imageAlt: "Bizcocho de zanahoria en un bol, con queso fresco batido, canela y pistachos",
    origin, lastUpdated, flavorType, mealTypes: ["desayuno", "merienda", "postre"], tags: ["microondas", "rápida"], keywords: ["carrot cake", "mug cake"],
    minutes: { prep: 7, cook: 4 }, tools: ["Bol de paredes rectas apto para microondas", "Plato que tape el bol", "Varilla", "Rallador fino"],
    ingredients: [u(1, "huevo", "huevos", "", ["huevo"]), g(30, "de harina de avena", ["avena"]), g(40, "de zanahoria rallada muy fina", ["zanahoria"]), t("1 cucharadita", "de proteína en polvo sin sabor", undefined, { optional: true, notes: "Mejora la estructura." }), t("una pizca", "de bicarbonato"), t("un chorrito", "de esencia de vainilla"), cinnamon, t("al gusto", "de lo que uses para endulzar", undefined, { optional: true }), u(2, "cucharada", "cucharadas", "de queso fresco batido para cubrir", ["queso-fresco"]), pistachios],
    steps: [
      { title: "Bate", text: "Huevo, vainilla y canela con energía, hasta que espume." },
      { title: "Mezcla lo seco", text: "Añade la harina, la proteína y la zanahoria. El bicarbonato, justo al final." },
      microwaveStep,
      { title: "Cubre", text: "Deja que se temple y pon el queso fresco batido y los pistachos." },
    ],
    notes: ["La zanahoria aporta agua: si tras los 4 minutos el centro sigue húmedo, la próxima vez pon un poco menos."],
  }),
  buildRecipe({
    slug: "bizcocho-chai-microondas",
    name: "Bizcocho de chai al microondas",
    summary: "Tu bizcocho de siempre con el sabor de tu té de las mañanas, plátano y crema de cacahuete.",
    image: "/images/recipes/bizcocho-chai-microondas.webp",
    imageAlt: "Bizcocho de chai en un bol blanco, con rodajas de plátano, canela y crema de cacahuete",
    origin, lastUpdated: "2026-12-23", flavorType, mealTypes: ["desayuno", "merienda", "postre"], tags: ["microondas", "rápida", "con fruta"], keywords: ["té", "especiado", "mug cake"],
    minutes: { prep: 6, cook: 4 }, difficulty: "muy-facil", tools: ["Bol de paredes rectas apto para microondas", "Plato que tape el bol", "Varilla"],
    ingredients: [
      u(1, "huevo", "huevos", "", ["huevo"]), t("un chorro", "de esencia de vainilla"), t("una pizca", "de sal"),
      t("1 cucharadita pequeña", "de proteína en polvo sin sabor"), u(3, "cucharadita pequeña", "cucharaditas pequeñas", "de harina de avena", ["avena"]), t("1/4 de cucharadita", "de bicarbonato"),
      t("1/2 cucharadita", "de té chai de bolsita, sin usar", undefined, { notes: "Molido muy fino, para que no queden trocitos." }),
      t("1/2 cucharadita", "de canela de Ceilán"), t("una pizca", "de jengibre molido"), t("una puntita", "de nuez moscada"),
      u(0.5, "plátano", "plátanos", "en rodajas, para servir", ["platano"]), t("una cucharadita", "de crema de cacahuete, para servir", ["cacahuetes"], { optional: true }),
    ],
    steps: [
      { title: "Bate", text: "Huevo, vainilla, sal y proteína, con mucha energía, hasta que quede homogéneo." },
      { title: "Añade lo seco", text: "Incorpora la avena, el té molido, las especias y el bicarbonato. Mezcla hasta que no haya grumos." },
      microwaveStep,
      { title: "Sirve", text: "Pon por encima el plátano, un poco más de canela y la crema de cacahuete en hilo." },
    ],
    notes: ["El té va en seco: con tan poca harina, un chorro de infusión puede dejar la masa húmeda.", "¿Más sabor? Moja el bizcocho ya hecho con una cucharada de chai bien cargado."],
  }),
  buildRecipe({
    slug: "tortitas-platano-avena",
    name: "Tortitas de plátano y avena",
    summary: "Plátano, huevo y harina de avena. Se bate, se cocina y se llenan de fruta.",
    image: "/images/recipes/tortitas-platano-avena.webp",
    imageAlt: "Pila de tortitas de avena con plátano, arándanos, queso fresco y crema de cacahuete",
    origin, lastUpdated, flavorType, mealTypes: ["desayuno", "merienda"], tags: ["sartén", "rápida", "con fruta"], keywords: ["pancakes"],
    minutes: { prep: 5, cook: 9 }, difficulty: "muy-facil", tools: ["Bol o batidora", "Sartén antiadherente"],
    ingredients: [u(1, "plátano maduro", "plátanos maduros", "", ["platano"]), u(1, "huevo", "huevos", "", ["huevo"]), g(35, "de harina de avena", ["avena"]), cinnamon, t("una pizca", "de bicarbonato"), t("una gota", "de aceite para la sartén", ["aceite"])],
    choices: [{ title: "Por encima", instruction: "Una o varias cosas.", pick: "any", options: [t("un puñado", "de arándanos congelados", ["arandanos"]), t("una cucharada", "de queso fresco batido", ["queso-fresco"]), t("una cucharadita", "de crema de cacahuete", ["cacahuetes"]), t("una onza", "de chocolate 100 % fundido", ["chocolate"])] }],
    steps: [
      { title: "Bate la masa", text: "Aplasta el plátano y mézclalo con lo demás. Deja reposar 2 minutos para que espese.", minutes: 2 },
      { title: "Cocina", text: "Tortitas pequeñas a fuego medio-bajo, en tandas, unos 2 minutos por lado.", minutes: 4, done: "Se despegan solas y no queda masa cruda dentro." },
      { title: "Sirve", text: "Apílalas y pon por encima lo que te apetezca." },
    ],
  }),
  buildRecipe({
    slug: "manzana-canela-microondas",
    name: "Manzana asada exprés con canela",
    summary: "Sabe a horno y a invierno, pero está en cinco minutos.",
    image: "/images/recipes/manzana-canela-microondas.webp",
    imageAlt: "Manzana con canela sobre queso fresco batido, con pistachos troceados",
    origin, lastUpdated, flavorType, mealTypes: ["desayuno", "merienda", "postre"], tags: ["microondas", "rápida", "con fruta"], keywords: ["compota", "tarta de manzana"],
    minutes: { prep: 4, cook: 4 }, difficulty: "muy-facil", tools: ["Bol apto para microondas con tapa o plato"],
    ingredients: [u(1, "manzana", "manzanas", "en dados", ["manzana"]), cinnamon, t("una pizca", "de vainilla molida"), t("una cucharadita", "de mantequilla", undefined, { optional: true }), freshCheese, pistachios],
    steps: [
      { title: "Cocina la manzana", text: "Con la canela, la vainilla, la mantequilla y una cucharada de agua, tapada.", minutes: 4, done: "Está blanda y ha soltado un poco de jarabe." },
      { title: "Sirve", text: "Pon la manzana templada sobre el queso fresco batido frío y termina con pistachos." },
    ],
  }),
  buildRecipe({
    slug: "bol-queso-fresco-fruta-cacahuete",
    name: "Bol de queso fresco batido con fruta y cacahuete",
    summary: "Sin cocinar: fruta de temporada, algo crujiente y un hilo de crema de cacahuete.",
    image: "/images/recipes/bol-queso-fresco-fruta-cacahuete.webp",
    imageAlt: "Bol de queso fresco batido con mango, arándanos, pistachos y crema de cacahuete",
    origin, lastUpdated, flavorType, mealTypes: ["desayuno", "merienda", "postre"], tags: ["rápida", "sin cocinar", "con fruta", "personalizable"], keywords: ["yogur", "bowl"],
    minutes: { prep: 5, cook: 0 }, difficulty: "muy-facil", tools: ["Bol"],
    ingredients: [g(150, "de queso fresco batido", ["queso-fresco"]), u(1, "cucharadita", "cucharaditas", "de crema de cacahuete", ["cacahuetes"]), t("un poco", "de canela de Ceilán o vainilla molida")],
    choices: [
      { title: "Escoge la fruta", instruction: "Una o dos.", pick: "any", options: [t("un puñado", "de mango en dados", ["mango"]), u(0.5, "plátano", "plátanos", "", ["platano"]), u(0.5, "manzana", "manzanas", "", ["manzana"]), t("un puñado", "de arándanos", ["arandanos"]), t("un puñado", "de uvas sin semilla", ["uvas"])] },
      { title: "Algo crujiente", instruction: "Lo que apetezca.", pick: "one", options: [t("unos pocos", "pistachos", ["frutos-secos"]), t("unos pocos", "cacahuetes tostados", ["cacahuetes"]), t("una onza", "de chocolate 100 % picado", ["chocolate"])] },
    ],
    steps: [
      { title: "Prepara la crema", text: "Remueve la crema de cacahuete con unas gotas de agua caliente para que fluya." },
      { title: "Monta", text: "Queso de base, fruta encima, el crujiente y la crema de cacahuete en hilo." },
    ],
  }),
  buildRecipe({
    slug: "pudin-chia-cacao",
    name: "Pudin de chía y cacao con fruta",
    summary: "Se deja hecho por la noche y por la mañana solo hay que ponerle la fruta.",
    image: "/images/recipes/pudin-chia-cacao.webp",
    imageAlt: "Pudin de chía y cacao en un tarro de cristal, cubierto de arándanos",
    origin, lastUpdated, flavorType, mealTypes: ["desayuno", "merienda", "postre"], tags: ["sin cocinar", "con fruta", "preparar con antelación"], keywords: ["chia pudding"],
    minutes: { prep: 5, cook: 0, wait: 180 }, difficulty: "muy-facil", tools: ["Tarro con tapa"],
    ingredients: [u(2, "cucharada", "cucharadas", "de semillas de chía", ["chia"]), ml(160, "de leche"), u(1, "cucharadita", "cucharaditas", "de cacao puro desgrasado", ["chocolate"]), t("un chorrito", "de esencia de vainilla")],
    choices: [{ title: "Escoge la fruta", instruction: "Una; el plátano endulza más.", pick: "one", options: [t("un puñado", "de arándanos", ["arandanos"]), u(0.5, "plátano", "plátanos", "", ["platano"]), t("un puñado", "de mango", ["mango"]), t("un puñado", "de fresas", ["fresas"])] }],
    steps: [
      { title: "Mezcla", text: "Deshaz el cacao en un poco de leche y añade el resto con la chía y la vainilla." },
      { title: "Remueve otra vez", text: "Espera 10 minutos y vuelve a remover para que no se apelmace.", minutes: 10 },
      { title: "Enfría", text: "Déjalo en la nevera al menos 3 horas, o toda la noche.", done: "Tiene textura de natillas." },
      { title: "Sirve", text: "Añade la fruta justo antes de comer." },
    ],
  }),
  buildRecipe({
    slug: "crema-avena-chai",
    name: "Crema de avena al chai con plátano",
    summary: "Tu té de las mañanas convertido en un desayuno caliente de cuchara.",
    image: "/images/recipes/crema-avena-chai.webp",
    imageAlt: "Crema de avena con rodajas de plátano, canela y crema de cacahuete",
    origin, lastUpdated, flavorType, mealTypes: ["desayuno"], tags: ["rápida", "de cuchara", "con fruta"], keywords: ["porridge", "gachas", "té"],
    minutes: { prep: 6, cook: 5 }, difficulty: "muy-facil", tools: ["Cazo", "Varilla"],
    ingredients: [u(1, "bolsita", "bolsitas", "de té chai"), ml(120, "de agua caliente"), ml(120, "de leche"), g(35, "de harina de avena", ["avena"]), u(0.5, "plátano", "plátanos", "en rodajas", ["platano"]), cinnamon, u(1, "cucharadita", "cucharaditas", "de crema de cacahuete", ["cacahuetes"], { optional: true })],
    steps: [
      { title: "Haz el té", text: "Infusiónalo bien cargado.", minutes: 5 },
      { title: "Disuelve la avena", text: "Mezcla la harina con la leche fría, para que no haga grumos, y añade el té." },
      { title: "Espesa", text: "A fuego medio, sin dejar de remover con la varilla.", minutes: 4, done: "Napa la cuchara. Al enfriarse espesa más." },
      { title: "Sirve", text: "Con el plátano, la canela y la crema de cacahuete." },
    ],
  }),
  buildRecipe({
    slug: "helado-platano-cacahuete",
    name: "Helado cremoso de plátano y cacahuete",
    summary: "Plátano congelado y batido: queda como un helado, y salva los plátanos muy maduros.",
    image: "/images/recipes/helado-platano-cacahuete.webp",
    imageAlt: "Dos bolas de helado de plátano con chocolate negro picado",
    origin, lastUpdated, flavorType, mealTypes: ["merienda", "postre"], tags: ["rápida", "sin cocinar", "con fruta"], keywords: ["nice cream", "verano"],
    minutes: { prep: 8, cook: 0, wait: 480 }, difficulty: "muy-facil", tools: ["Batidora potente o picadora"],
    ingredients: [u(1, "plátano maduro", "plátanos maduros", "en rodajas y congelado", ["platano"], { notes: "Congélalo la noche anterior." }), u(1, "cucharada", "cucharadas", "de cacahuete en polvo", ["cacahuetes"]), u(1, "cucharada", "cucharadas", "de queso fresco batido", ["queso-fresco"]), t("una cucharadita", "de cacao puro", ["chocolate"], { optional: true }), t("una onza", "de chocolate 100 % picado", ["chocolate"], { optional: true })],
    steps: [
      { title: "Templa", text: "Saca el plátano del congelador unos minutos antes.", minutes: 3 },
      { title: "Bate", text: "Tritura con el resto, parando para bajar lo de las paredes.", done: "Pasa de migas a crema lisa." },
      { title: "Sirve enseguida", text: "Pon el chocolate picado por encima." },
    ],
  }),
];
