import { buildRecipe, chooseVegetables, g, ml, oil, t, u } from "@/data/build-recipe";
import type { MealType, Recipe } from "@/types/recipe";

// Claras de bote, que Carlota ha vuelto a comprar. Las tuvo aborrecidas, así que aquí dan
// textura y van con sabores potentes: nada de tortilla de claras a secas. Tampoco hay que
// montarlas, porque las pasteurizadas suelen montar mal.
const lastUpdated = "2026-12-30";
const origin = "idea";
const sweet = "dulce";
const treat: MealType[] = ["desayuno", "merienda", "postre"];
const batch = { amount: 1, unit: "tandas", unitSingular: "tanda", scalable: true, min: 1, max: 3 };

const whites = (quantity: number) => ml(quantity, "de claras de huevo", ["claras"]);
const oats = (quantity: number) => g(quantity, "de harina de avena", ["avena"]);
const freshCheese = (quantity: number, extra = "") => u(quantity, "cucharada", "cucharadas", `de queso fresco batido${extra}`, ["queso-fresco"]);
const leek = u(0.5, "puerro", "puerros", "en rodajas finas", ["puerro"]);
const spinach = u(1, "puñado", "puñados", "de espinaca fresca", ["espinaca"]);
const vanilla = t("un chorrito", "de esencia de vainilla");
const cinnamon = t("un poco", "de canela de Ceilán");
const pinchSoda = t("una pizca", "de bicarbonato");
const sweetener = t("al gusto", "de lo que uses para endulzar", undefined, { optional: true });
const salt = t("al gusto", "de sal");
const noRaw = "No queda clara transparente ni líquida.";
const complete = (text: string) => `Para completarlo: ${text}`;

const muffinTools = ["Máquina de mini muffins", "Bol", "Varilla"];
const muffinStep = (minutes: number) => ({
  title: "A la máquina", text: "Engrasa los huecos, llénalos hasta tres cuartos con la máquina ya caliente y cierra la tapa. No la abras en los primeros 5 minutos.",
  minutes, done: "Están dorados y, al pinchar el centro, el palillo sale limpio.", warning: "Las placas queman. Sácalos con algo de silicona o madera, para no rayarlas.",
});

export const eggWhiteIdeas: Recipe[] = [
  // Comidas y cenas
  buildRecipe({
    slug: "canelones-claras-bolonesa-soja",
    name: "Canelones de claras con boloñesa de soja",
    summary: "Crepes finas de claras y avena en lugar de pasta, rellenas de boloñesa y gratinadas.",
    image: "/images/recipes/canelones-claras-bolonesa-soja.webp",
    imageAlt: "Canelones de claras gratinados con mozzarella, uno abierto con la boloñesa de soja a la vista",
    origin, lastUpdated, mealTypes: ["cena"], tags: ["sartén", "horno", "air fryer", "soja texturizada", "con verduras", "con salsa"], keywords: ["cannelloni", "pasta"],
    minutes: { prep: 18, cook: 27 }, difficulty: "media", tools: ["Sartén antiadherente", "Sartén honda", "Fuente apta para horno"],
    ingredients: [whites(120), oats(35), g(30, "de soja texturizada fina (peso en seco)", ["soja-texturizada"]), u(1, "cubito", "cubitos", "de caldo concentrado"), g(150, "de tomate triturado", ["tomate"]), leek, u(1, "zanahoria", "zanahorias", "muy picada", ["zanahoria"]), g(30, "de mozzarella", ["mozzarella"]), t("un poco", "de orégano y albahaca"), oil, salt],
    steps: [
      { title: "Hidrata la soja", text: "Con agua caliente y el cubito de caldo. Escúrrela bien.", minutes: 10 },
      { title: "Haz la boloñesa", text: "Pocha el puerro y la zanahoria, dora la soja y añade casi todo el tomate y las hierbas.", minutes: 14, done: "Está espesa: si lleva agua, los canelones se deshacen." },
      { title: "Haz las crepes", text: "Bate las claras con la avena y la sal. Cuaja tres crepes finas con unas gotas de aceite.", minutes: 6, done: noRaw },
      { title: "Rellena y gratina", text: "Enrolla las crepes con la boloñesa, cubre con el resto del tomate y la mozzarella, y gratina a 200 °C.", minutes: 7 },
    ],
  }),
  buildRecipe({
    slug: "pizza-base-claras-avena",
    name: "Pizza rápida con base de claras y avena",
    summary: "Base de sartén en cinco minutos, sin amasar ni esperar, con lo que haya encima.",
    image: "/images/recipes/pizza-base-claras-avena.webp",
    imageAlt: "Pizza de base fina de avena con pollo, calabacín, pimiento y mozzarella, con una porción cortada",
    origin, lastUpdated, tags: ["sartén", "rápida", "con verduras", "personalizable"], keywords: ["pizza exprés"],
    minutes: { prep: 6, cook: 14 }, tools: ["Sartén antiadherente con tapa"],
    ingredients: [whites(120), oats(50), pinchSoda, g(60, "de tomate triturado", ["tomate"]), g(50, "de mozzarella", ["mozzarella"]), t("un poco", "de orégano"), oil, salt],
    choices: [
      { title: "Escoge la proteína", instruction: "La que tengas ya hecha.", pick: "one", options: [g(80, "de pollo cocido y desmenuzado", ["pollo"]), g(80, "de cerdo cocido y desmenuzado", ["cerdo"]), g(25, "de soja texturizada (peso en seco)", ["soja-texturizada"], { notes: "Ya hidratada y dorada." })] },
      chooseVegetables("puerro", "calabacin", "pimiento", "espinaca"),
    ],
    steps: [
      { title: "Saltea lo de encima", text: "La verdura en trozos finos, hasta que pierda el agua. Resérvala.", minutes: 6 },
      { title: "Haz la base", text: "Bate claras, avena, bicarbonato y sal. Cuájala a fuego medio-bajo y dale la vuelta.", minutes: 5, done: `Está firme y dorada por los dos lados. ${noRaw}` },
      { title: "Monta y tapa", text: "Tomate, verdura, proteína, mozzarella y orégano. Tapa hasta que se funda.", minutes: 3 },
    ],
  }),
  buildRecipe({
    slug: "wrap-verde-claras-pollo",
    name: "Wrap verde de claras y espinaca con pollo",
    summary: "La espinaca se bate con las claras: sale un wrap verde y flexible que no sabe a clara.",
    image: "/images/recipes/wrap-verde-claras-pollo.webp",
    imageAlt: "Wrap verde de espinaca partido en dos, con pollo, aguacate, zanahoria y queso fresco",
    origin, lastUpdated, mealTypes: ["comida", "cena"], tags: ["sartén", "rápida", "con verduras"], keywords: ["burrito", "crepe", "tupper"],
    minutes: { prep: 8, cook: 6 }, tools: ["Batidora", "Sartén antiadherente grande"],
    ingredients: [whites(120), oats(40), spinach, g(90, "de pollo cocido y desmenuzado", ["pollo"]), u(0.5, "aguacate", "aguacates", "", ["aguacate"]), u(0.5, "zanahoria", "zanahorias", "rallada", ["zanahoria"]), freshCheese(2, " con cilantro o eneldo"), oil, salt],
    steps: [
      { title: "Bate la masa", text: "Claras, avena, espinaca y sal, hasta que quede lisa y verde." },
      { title: "Cuaja el wrap", text: "En capa fina, con unas gotas de aceite. Dale la vuelta cuando se despegue.", minutes: 5, done: noRaw },
      { title: "Rellena", text: "Unta el queso, añade pollo, aguacate y zanahoria, y enrolla apretando." },
    ],
    notes: ["Se puede llevar en un tupper. En ese caso, guárdalo en la nevera."],
  }),
  buildRecipe({
    slug: "pollo-crujiente-claras-maiz",
    name: "Tiras de pollo crujientes con patata",
    summary: "La clara pega el rebozado de maíz y sésamo mejor que el huevo entero. Todo en la air fryer.",
    image: "/images/recipes/pollo-crujiente-claras-maiz.webp",
    imageAlt: "Tiras de pollo crujientes con gajos de patata, bastones de zanahoria y salsa de eneldo",
    origin, lastUpdated, mealTypes: ["comida", "cena"], tags: ["air fryer", "con verduras", "con salsa"], keywords: ["nuggets", "fingers", "rebozado"],
    minutes: { prep: 15, cook: 26 }, tools: ["Air fryer", "Dos platos hondos"],
    ingredients: [g(140, "de pechuga de pollo cruda en tiras", ["pollo"]), whites(50), g(35, "de harina de maíz precocida", ["tortitas-maiz"]), t("una cucharada", "de sésamo", ["sesamo"]), t("un poco", "de pimentón dulce y orégano"), g(200, "de patata en gajos", ["patata"]), u(1, "zanahoria", "zanahorias", "en bastones", ["zanahoria"]), freshCheese(2, " con eneldo, para mojar"), oil, salt],
    steps: [
      { title: "Empieza por la patata", text: "Con la zanahoria, aceite y sal, a 190 °C.", minutes: 14 },
      { title: "Reboza", text: "Pasa el pollo por la clara y luego por la harina con el sésamo y las especias, apretando.", warning: "Lávate las manos y lava lo que haya tocado el pollo crudo." },
      { title: "Cocina el pollo", text: "Aparta la patata a un lado, pon las tiras sin amontonar y unas gotas de aceite encima. Dales la vuelta a la mitad.", minutes: 12, done: "Está dorado y, al cortar la tira más gruesa, no queda rosa." },
      { title: "Sirve", text: "Con la salsa de queso fresco y eneldo." },
    ],
  }),
  buildRecipe({
    slug: "pastel-boniato-soja-claras",
    name: "Pastel salado de boniato, puerro y soja",
    summary: "Las claras cuajan el pastel sin notarse: manda el boniato y el puerro.",
    image: "/images/recipes/pastel-boniato-soja-claras.webp",
    imageAlt: "Porción de pastel de boniato con capas de soja, puerro y espinaca, gratinada por encima",
    origin, lastUpdated, mealTypes: ["cena"], tags: ["air fryer", "horno", "soja texturizada", "con verduras", "preparar con antelación"], keywords: ["budín", "frittata"],
    minutes: { prep: 15, cook: 34, wait: 5 }, tools: ["Molde pequeño apto para horno", "Microondas", "Sartén", "Air fryer u horno"],
    ingredients: [g(180, "de boniato en láminas finas", ["boniato"]), g(25, "de soja texturizada gruesa (peso en seco)", ["soja-texturizada"]), u(1, "cubito", "cubitos", "de caldo concentrado"), leek, spinach, whites(150), freshCheese(2), g(30, "de mozzarella", ["mozzarella"]), t("una pizca", "de nuez moscada y tomillo"), oil, salt],
    steps: [
      { title: "Adelanta el boniato", text: "En el microondas, tapado y con una cucharada de agua, mientras se hidrata la soja con el caldo.", minutes: 6, done: "Está casi tierno." },
      { title: "Saltea", text: "Dora la soja escurrida con el puerro y añade la espinaca hasta que no quede agua.", minutes: 8 },
      { title: "Monta", text: "Alterna boniato y salteado en el molde engrasado. Cubre con las claras batidas con el queso y las especias, y la mozzarella por encima." },
      { title: "Hornea", text: "A 170 °C.", minutes: 20, done: "El centro está firme y no suelta líquido al pincharlo." },
      { title: "Reposa", text: "Cinco minutos antes de cortar." },
    ],
  }),
  buildRecipe({
    slug: "sopa-hilos-clara-pollo",
    name: "Sopa de fideos de arroz con hilos de clara",
    summary: "Caldo con jengibre, pollo y las claras en hebras, como la sopa china de huevo.",
    image: "/images/recipes/sopa-hilos-clara-pollo.webp",
    imageAlt: "Sopa de fideos de arroz con hebras de clara, pollo, zanahoria, puerro y espinaca",
    origin, lastUpdated, mealTypes: ["comida", "cena"], tags: ["de cuchara", "con verduras", "un solo recipiente"], keywords: ["egg drop soup", "sopa china"],
    minutes: { prep: 7, cook: 13 }, tools: ["Cazo"],
    ingredients: [g(55, "de fideos de arroz", ["fideos-arroz"]), g(80, "de pollo cocido y desmenuzado", ["pollo"]), whites(80), leek, u(1, "zanahoria", "zanahorias", "en tiras finas", ["zanahoria"]), spinach, u(2, "cubito", "cubitos", "de caldo concentrado"), ml(500, "de agua"), t("una pizca", "de jengibre molido"), t("un chorrito", "de salsa de soja sin gluten"), t("un poco", "de sésamo", ["sesamo"]), oil],
    steps: [
      { title: "Haz el caldo", text: "Pocha el puerro y la zanahoria con un poco de aceite, y añade el agua, los cubitos y el jengibre.", minutes: 8 },
      { title: "Cuece los fideos", text: "Añádelos con el pollo y la espinaca.", minutes: 4 },
      { title: "Haz los hilos", text: "Con el caldo hirviendo suave, remueve en círculo y vierte las claras en un chorro muy fino.", minutes: 1, done: "Las hebras están blancas y el caldo, limpio." },
      { title: "Sirve", text: "Con la soja y el sésamo." },
    ],
  }),

  // Desayunos y meriendas saladas
  buildRecipe({
    slug: "revuelto-cremoso-claras-cottage",
    name: "Revuelto cremoso con cottage y tomate",
    summary: "Un huevo entero para el sabor y claras para que cunda. El cottage lo deja jugoso.",
    image: "/images/recipes/revuelto-cremoso-claras-cottage.webp",
    imageAlt: "Revuelto cremoso con cottage y tomate sobre una tostada de centeno",
    origin, lastUpdated, mealTypes: ["desayuno", "merienda"], tags: ["sartén", "rápida", "con verduras", "vegetariana"], keywords: ["huevos revueltos", "desayuno salado"],
    minutes: { prep: 3, cook: 6 }, difficulty: "muy-facil", tools: ["Sartén antiadherente", "Tostadora"],
    ingredients: [u(1, "huevo", "huevos", "", ["huevo"]), whites(80), u(2, "cucharada", "cucharadas", "de queso cottage", ["cottage"]), u(0.5, "tomate", "tomates", "en dados", ["tomate"]), t("un poco", "de orégano y topping casero de verduras"), oil, salt, u(1, "rebanada", "rebanadas", "de pan de centeno", ["pan-centeno"])],
    steps: [
      { title: "Saltea el tomate", text: "Un par de minutos, hasta que pierda el agua.", minutes: 2 },
      { title: "Cuaja", text: "Bate el huevo con las claras y viértelo a fuego suave, removiendo despacio. Añade el cottage al final.", minutes: 3, done: `Está cremoso. ${noRaw}` },
      { title: "Sirve", text: "Sobre el pan tostado, con el topping." },
    ],
  }),
  buildRecipe({
    slug: "mini-quiches-brocoli-claras",
    name: "Mini quiches de brócoli y mozzarella",
    summary: "Sin masa, en la máquina de mini muffins. Frías también están ricas.",
    image: "/images/recipes/mini-quiches-brocoli-claras.webp",
    imageAlt: "Mini quiches doradas con brócoli y mozzarella",
    origin, lastUpdated, mealTypes: ["desayuno", "merienda"], servings: batch, tags: ["mini muffins", "con verduras", "vegetariana", "preparar con antelación"], keywords: ["egg bites", "bocaditos"],
    minutes: { prep: 9, cook: 9 }, tools: muffinTools,
    ingredients: [whites(120), freshCheese(2), oats(15), g(70, "de brócoli cocido, muy picado", ["brocoli"]), g(35, "de mozzarella", ["mozzarella"]), t("una pizca", "de nuez moscada"), salt, oil],
    steps: [
      { title: "Mezcla", text: "Bate las claras con el queso, la avena y las especias. Añade el brócoli bien escurrido y la mozzarella." },
      { ...muffinStep(9), text: "Engrasa bien los huecos, llénalos hasta la mitad con la máquina caliente y cierra la tapa.", done: `El centro está firme. ${noRaw} Al enfriarse bajan un poco.` },
    ],
    notes: [complete("una tostada de centeno con tomate."), "En la nevera aguantan un par de días."],
  }),

  // Dulces
  buildRecipe({
    slug: "financiers-pistacho",
    name: "Financiers de pistacho",
    summary: "El bizcochito francés que se inventó para gastar claras: borde crujiente y centro tierno.",
    image: "/images/recipes/financiers-pistacho.webp",
    imageAlt: "Financiers de pistacho, uno partido con el interior verde a la vista",
    origin, lastUpdated, flavorType: sweet, mealTypes: treat, servings: batch, tags: ["mini muffins", "air fryer", "preparar con antelación"], keywords: ["friands", "bizcochitos", "té"],
    minutes: { prep: 10, cook: 10 }, tools: [...muffinTools, "Picadora", "Cazo pequeño"],
    ingredients: [g(50, "de pistachos molidos", ["frutos-secos"], { notes: "Si son salados, quítales la sal con un paño." }), oats(25), g(30, "de mantequilla"), whites(75), vanilla, sweetener],
    steps: [
      { title: "Tuesta la mantequilla", text: "Fúndela a fuego suave hasta que huela a avellana, y deja que se temple.", minutes: 3, warning: "Pasa de tostada a quemada en segundos." },
      { title: "Haz la masa", text: "Mezcla el pistacho con la avena, añade las claras sin montar y la vainilla, y por último la mantequilla." },
      muffinStep(7),
    ],
    notes: ["¿Sin la máquina? En moldes de silicona, en la air fryer a 165 °C, unos 10 minutos.", complete("fruta y un chai latte.")],
  }),
  buildRecipe({
    slug: "tarta-queso-ligera-claras",
    name: "Tarta de queso cremosa con claras",
    summary: "Solo se bate y se hornea. Muy fría, con mango por encima.",
    image: "/images/recipes/tarta-queso-ligera-claras.webp",
    imageAlt: "Porción de tarta de queso blanca con dados de mango por encima",
    origin, lastUpdated, flavorType: sweet, mealTypes: treat, servings: { amount: 4, unit: "porciones", unitSingular: "porción", scalable: false }, tags: ["air fryer", "horno", "con fruta", "preparar con antelación"], keywords: ["cheesecake"],
    minutes: { prep: 8, cook: 30, wait: 180 }, difficulty: "muy-facil", tools: ["Molde de unos 15 cm", "Varilla", "Air fryer u horno"],
    ingredients: [g(400, "de queso fresco batido", ["queso-fresco"]), whites(150), oats(30), t("1 cucharadita", "de vainilla molida"), sweetener, g(120, "de mango en dados", ["mango"], { notes: "O arándanos, según la temporada." })],
    steps: [
      { title: "Bate", text: "Todo menos el mango, sin meter mucho aire, y viértelo en el molde forrado con papel." },
      { title: "Hornea", text: "A 150 °C en la air fryer, o a 160 °C en el horno.", minutes: 30, done: "El borde está firme y el centro tiembla un poco, sin líquido.", warning: "Recorta el papel que sobresalga: el aire lo levanta." },
      { title: "Enfría", text: "Deja que se temple y pásala a la nevera al menos 3 horas." },
      { title: "Sirve", text: "Con el mango por encima." },
    ],
  }),
  buildRecipe({
    slug: "bizcocho-cacao-claras-microondas",
    name: "Bizcocho de cacao y fresas con claras",
    summary: "Tu bizcocho de micro cuando no apetece abrir un huevo: más ligero, con mucho cacao.",
    image: "/images/recipes/bizcocho-cacao-claras-microondas.webp",
    imageAlt: "Bizcocho de cacao en un bol blanco con fresas calientes y su jugo",
    origin, lastUpdated, flavorType: sweet, mealTypes: treat, tags: ["microondas", "rápida", "con fruta"], keywords: ["mug cake", "chocolate"],
    minutes: { prep: 5, cook: 4 }, difficulty: "muy-facil", tools: ["Bol de paredes rectas apto para microondas", "Plato que tape el bol", "Varilla"],
    ingredients: [whites(80), oats(30), u(1, "cucharada", "cucharadas", "de cacao puro desgrasado", ["chocolate"]), freshCheese(1), u(1, "cucharadita", "cucharaditas", "de crema de cacahuete", ["cacahuetes"], { notes: "La grasa evita que quede gomoso." }), pinchSoda, vanilla, sweetener, t("un puñado", "de fresas congeladas, para servir", ["fresas"])],
    steps: [
      { title: "Mezcla", text: "Bate las claras con el queso, la crema de cacahuete y la vainilla. Añade la avena, el cacao y el bicarbonato." },
      { title: "Al microondas", text: "Limpia los bordes, tapa el bol con un plato y cocina 4 minutos a la penúltima potencia, sin abrir ni parar.", minutes: 4, done: "Al pinchar en el centro, el palillo sale limpio.", warning: "El plato y el bol queman. Si te queda seco, la próxima vez prueba con 3 minutos." },
      { title: "Sirve", text: "Con las fresas calentadas un minuto, que hacen salsa." },
    ],
  }),
  buildRecipe({
    slug: "crema-avena-esponjosa-claras",
    name: "Crema de avena esponjosa con manzana",
    summary: "Las claras se baten dentro de la crema y la dejan como unas natillas con aire.",
    image: "/images/recipes/crema-avena-esponjosa-claras.webp",
    imageAlt: "Crema de avena con dados de manzana con canela y crema de cacahuete",
    origin, lastUpdated, flavorType: sweet, mealTypes: ["desayuno", "merienda"], tags: ["rápida", "de cuchara", "con fruta"], keywords: ["porridge", "gachas"],
    minutes: { prep: 4, cook: 10 }, difficulty: "muy-facil", tools: ["Cazo", "Varilla"],
    ingredients: [oats(35), ml(200, "de leche"), whites(80), u(0.5, "manzana", "manzanas", "en daditos", ["manzana"]), cinnamon, vanilla, u(1, "cucharadita", "cucharaditas", "de crema de cacahuete", ["cacahuetes"])],
    steps: [
      { title: "Ablanda la manzana", text: "En el cazo, con canela y una cucharada de agua. Resérvala.", minutes: 4 },
      { title: "Haz la crema", text: "Disuelve la avena en la leche fría y caliéntala sin dejar de remover.", minutes: 3, done: "Empieza a espesar." },
      { title: "Añade las claras", text: "Baja el fuego al mínimo y viértelas en hilo, batiendo con fuerza todo el tiempo.", minutes: 3, done: `Ha ganado volumen y está lisa. ${noRaw}`, warning: "Si paras de batir o sube el fuego, salen grumos de tortilla." },
      { title: "Sirve", text: "Con la manzana y la crema de cacahuete." },
    ],
  }),
  buildRecipe({
    slug: "crepes-claras-mango",
    name: "Crepes finas de claras con mango y queso",
    summary: "Muy finas y flexibles, con relleno frío y un toque de azahar.",
    image: "/images/recipes/crepes-claras-mango.webp",
    imageAlt: "Tres crepes finas rellenas de queso fresco, con mango y pistachos",
    origin, lastUpdated, flavorType: sweet, mealTypes: treat, tags: ["sartén", "rápida", "con fruta"], keywords: ["crêpe", "filloa"],
    minutes: { prep: 6, cook: 7 }, difficulty: "muy-facil", tools: ["Sartén antiadherente", "Varilla"],
    ingredients: [whites(120), oats(30), ml(30, "de leche"), vanilla, t("unas gotas", "de aceite para la sartén", ["aceite"]), freshCheese(4), t("unas gotas", "de agua de azahar", undefined, { optional: true }), g(80, "de mango en dados", ["mango"]), t("unos pocos", "pistachos troceados", ["frutos-secos"])],
    steps: [
      { title: "Haz la masa", text: "Bate claras, avena, leche y vainilla hasta que no haya grumos." },
      { title: "Cuaja", text: "Tres crepes finas a fuego medio, un minuto por lado.", minutes: 6, done: noRaw },
      { title: "Rellena", text: "Con el queso aromatizado, el mango y los pistachos." },
    ],
  }),
  buildRecipe({
    slug: "mini-tortitas-claras-uvas",
    name: "Mini tortitas de claras con uvas calientes",
    summary: "Las uvas se asan en la sartén y sueltan un jarabe que lo cambia todo.",
    image: "/images/recipes/mini-tortitas-claras-uvas.webp",
    imageAlt: "Pila de mini tortitas con uvas asadas y crema de cacahuete",
    origin, lastUpdated, flavorType: sweet, mealTypes: ["desayuno", "merienda"], tags: ["mini tortitas", "rápida", "con fruta"], keywords: ["pancakes"],
    minutes: { prep: 5, cook: 10 }, difficulty: "muy-facil", tools: ["Plancha de mini tortitas", "Sartén pequeña", "Bol", "Varilla"],
    ingredients: [whites(90), oats(40), freshCheese(2), pinchSoda, vanilla, t("unas gotas", "de aceite para la plancha", ["aceite"]), t("un puñado", "de uvas sin semilla, partidas", ["uvas"]), cinnamon, u(1, "cucharadita", "cucharaditas", "de crema de cacahuete", ["cacahuetes"])],
    steps: [
      { title: "Haz la masa", text: "Bate las claras con el queso y la vainilla. Añade la avena y el bicarbonato, y espera un par de minutos.", minutes: 2 },
      { title: "A la plancha", text: "Una cucharada de masa en cada hueco. Dales la vuelta cuando salgan burbujas y repite hasta terminar.", minutes: 4, done: "Se despegan solas y no queda masa cruda dentro.", warning: "La plancha quema. Usa una espátula de silicona." },
      { title: "Asa las uvas", text: "En la sartén, con canela y una cucharada de agua, mientras se hacen las tortitas.", minutes: 5, done: "Están arrugadas y brillantes." },
      { title: "Sirve", text: "Con las uvas, su jugo y la crema de cacahuete." },
    ],
  }),
  buildRecipe({
    slug: "frutos-secos-crujientes-clara",
    name: "Frutos secos crujientes con cacao y canela",
    summary: "La clara hace una capa fina que cruje. Para picar o echar por encima de un bol.",
    image: "/images/recipes/frutos-secos-crujientes-clara.webp",
    imageAlt: "Cuenco de pistachos y cacahuetes crujientes con cacao y canela",
    origin, lastUpdated, flavorType: sweet, mealTypes: ["merienda"], servings: batch, tags: ["air fryer", "horno", "preparar con antelación"], keywords: ["granola", "snack", "topping"],
    minutes: { prep: 5, cook: 14, wait: 15 }, difficulty: "muy-facil", tools: ["Bol", "Papel de horno perforado", "Air fryer u horno"],
    ingredients: [g(60, "de pistachos", ["frutos-secos"]), g(60, "de cacahuetes", ["cacahuetes"], { notes: "Como ya vienen tostados, vigila que no se quemen." }), whites(20), oats(15), u(1, "cucharadita", "cucharaditas", "de cacao puro desgrasado", ["chocolate"]), cinnamon, sweetener],
    steps: [
      { title: "Mezcla", text: "Bate las claras con el cacao, la canela y la avena, y empapa bien los frutos secos." },
      { title: "Hornea", text: "A 140 °C, en una capa. Remueve a la mitad para que no se peguen.", minutes: 14, done: "Están secos al tacto." },
      { title: "Enfría", text: "Crujen al enfriarse. Guárdalos en un bote cerrado." },
    ],
    notes: [complete("queso fresco batido con fruta.")],
  }),
];
