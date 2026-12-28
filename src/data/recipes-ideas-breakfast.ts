import { buildRecipe, g, ml, oil, t, u } from "@/data/build-recipe";
import type { MealType, Recipe } from "@/types/recipe";

// Desayunos y meriendas para los aparatos de Carlota: máquina de mini muffins, plancha de
// mini tortitas y air fryer de 8 litros. Todo con harina de avena, que es la que hay en casa,
// y sin claras de bote.
const lastUpdated = "2026-12-28";
const origin = "idea";
const flavorType = "dulce";
const mealTypes: MealType[] = ["desayuno", "merienda"];
const batch = { amount: 1, unit: "tandas", unitSingular: "tanda", scalable: true, min: 1, max: 4 };

const egg = u(1, "huevo", "huevos", "", ["huevo"]);
const vanilla = t("un chorrito", "de esencia de vainilla");
const cinnamon = t("un poco", "de canela de Ceilán");
const soda = t("1/4 de cucharadita", "de bicarbonato");
const pinchSoda = t("una pizca", "de bicarbonato");
const sweetener = t("al gusto", "de lo que uses para endulzar", undefined, { optional: true });
const oats = (quantity: number) => g(quantity, "de harina de avena", ["avena"]);
const freshCheese = (quantity: number, extra = "") => u(quantity, "cucharada", "cucharadas", `de queso fresco batido${extra}`, ["queso-fresco"]);
const peanutButter = (quantity: number, extra = "") => u(quantity, "cucharadita", "cucharaditas", `de crema de cacahuete${extra}`, ["cacahuetes"]);
const ripeBanana = u(1, "plátano maduro", "plátanos maduros", "", ["platano"]);
const greaseDrop = t("unas gotas", "de aceite para la plancha", ["aceite"]);

const muffinTools = ["Máquina de mini muffins", "Bol", "Varilla", "Cápsulas de papel o de silicona (opcional)"];
const muffinStep = {
  title: "A la máquina", text: "Con la máquina ya caliente, llena cada hueco hasta tres cuartos y cierra la tapa. No la abras en los primeros 5 minutos.",
  minutes: 7, done: "Están dorados y, al pinchar el centro, el palillo sale limpio.", warning: "Las placas queman. Sácalos con algo de silicona o madera, para no rayarlas.",
};
const muffinNotes = [
  "Salen unos 7 a 9, según el tamaño de los huecos. Cada máquina va a su ritmo: apunta el tiempo de la primera tanda.",
  "¿Sin la máquina? En moldes de silicona, en la air fryer a 160 °C, unos 10 minutos.",
];
const freezeNote = "Se congelan bien. Para desayunar, unos minutos en la air fryer a 150 °C.";

const pancakeTools = ["Plancha de mini tortitas", "Bol", "Varilla"];
const pancakeStep = {
  title: "A la plancha", text: "Con la plancha caliente y unas gotas de aceite, pon una cucharada de masa en cada hueco. Dales la vuelta cuando salgan burbujas.",
  minutes: 4, done: "Se despegan solas y no queda masa cruda dentro.", warning: "La plancha quema. Usa una espátula de silicona para no rayarla.",
};
const pancakeNotes = ["Repite hasta terminar la masa. Si se espesa mientras esperas, aligérala con un chorrito de leche."];

export const breakfastIdeas: Recipe[] = [
  // Máquina de mini muffins
  buildRecipe({
    slug: "mini-muffins-platano-arandanos",
    name: "Mini muffins de plátano y arándanos",
    summary: "Los de cabecera: el plátano endulza y los arándanos revientan por dentro.",
    image: "/images/recipes/mini-muffins-platano-arandanos.webp",
    imageAlt: "Mini muffins dorados con arándanos, uno partido con la miga a la vista",
    origin, lastUpdated, flavorType, mealTypes, servings: batch, tags: ["mini muffins", "rápida", "con fruta", "preparar con antelación"], keywords: ["magdalenas", "cupcakes"],
    minutes: { prep: 7, cook: 7 }, difficulty: "muy-facil", tools: muffinTools,
    ingredients: [ripeBanana, egg, oats(50), freshCheese(1), soda, vanilla, t("un puñado", "de arándanos congelados", ["arandanos"])],
    steps: [
      { title: "Haz la masa", text: "Aplasta el plátano y bátelo con el huevo, el queso y la vainilla. Añade la avena y el bicarbonato." },
      { title: "Añade los arándanos", text: "Sin descongelar y con pocas vueltas, para que no tiñan toda la masa." },
      muffinStep,
    ],
    notes: [...muffinNotes, freezeNote],
  }),
  buildRecipe({
    slug: "mini-muffins-corazon-cacahuete",
    name: "Mini muffins de cacao con corazón de cacahuete",
    summary: "Chocolate por fuera y crema de cacahuete escondida en el centro.",
    image: "/images/recipes/mini-muffins-corazon-cacahuete.webp",
    imageAlt: "Mini muffins de chocolate, uno partido con crema de cacahuete en el centro",
    origin, lastUpdated, flavorType, mealTypes: ["desayuno", "merienda", "postre"], servings: batch, tags: ["mini muffins", "rápida"], keywords: ["chocolate", "magdalenas", "relleno"],
    minutes: { prep: 8, cook: 7 }, tools: muffinTools,
    ingredients: [ripeBanana, egg, oats(40), u(1, "cucharada", "cucharadas", "de cacao puro desgrasado", ["chocolate"]), freshCheese(1), soda, peanutButter(3, ", bien fría")],
    steps: [
      { title: "Haz la masa", text: "Aplasta el plátano y bátelo con el huevo y el queso. Añade la avena, el cacao y el bicarbonato." },
      { title: "Esconde el corazón", text: "Pon un poco de masa en cada hueco, media cucharadita escasa de crema de cacahuete y tapa con más masa." },
      { ...muffinStep, done: "Están firmes al tocarlos. Pincha por un lado: el centro lleva crema y sale manchado." },
    ],
    notes: muffinNotes,
  }),
  buildRecipe({
    slug: "mini-muffins-manzana-canela",
    name: "Mini muffins de manzana y canela",
    summary: "Con daditos de manzana dentro y olor a tarta por toda la cocina.",
    image: "/images/recipes/mini-muffins-manzana-canela.webp",
    imageAlt: "Mini muffins con daditos de manzana, canela y pistachos troceados",
    origin, lastUpdated, flavorType, mealTypes, servings: batch, tags: ["mini muffins", "con fruta", "preparar con antelación"], keywords: ["magdalenas", "apple"],
    minutes: { prep: 10, cook: 8 }, tools: [...muffinTools, "Rallador"],
    ingredients: [u(0.5, "manzana", "manzanas", "mitad rallada y mitad en daditos", ["manzana"]), egg, oats(55), freshCheese(2), soda, cinnamon, vanilla, sweetener, t("unos pocos", "pistachos troceados", ["frutos-secos"], { optional: true })],
    steps: [
      { title: "Prepara la manzana", text: "Ralla una mitad, que da jugo, y corta la otra en daditos muy pequeños, que se notan al morder." },
      { title: "Haz la masa", text: "Bate el huevo con el queso, la vainilla y la canela. Añade la avena, el bicarbonato y la manzana." },
      { ...muffinStep, minutes: 8 },
    ],
    notes: [...muffinNotes, freezeNote],
  }),
  buildRecipe({
    slug: "mini-muffins-boniato-chocolate",
    name: "Mini muffins de boniato y chocolate",
    summary: "El boniato que sobró de ayer los deja húmedos y casi como un brownie.",
    image: "/images/recipes/mini-muffins-boniato-chocolate.webp",
    imageAlt: "Mini muffins de chocolate y boniato, uno partido con el interior húmedo",
    origin, lastUpdated, flavorType, mealTypes: ["desayuno", "merienda", "postre"], servings: batch, tags: ["mini muffins", "aprovechamiento"], keywords: ["brownie", "batata", "magdalenas"],
    minutes: { prep: 8, cook: 8 }, tools: muffinTools,
    ingredients: [g(100, "de boniato asado o cocido, en puré", ["boniato"]), egg, oats(35), u(1, "cucharada", "cucharadas", "de cacao puro desgrasado", ["chocolate"]), freshCheese(1), soda, u(1, "onza", "onzas", "de chocolate 100 % picado", ["chocolate"]), sweetener],
    steps: [
      { title: "Haz la masa", text: "Bate el puré frío con el huevo y el queso. Añade la avena, el cacao y el bicarbonato, y por último el chocolate picado." },
      { ...muffinStep, minutes: 8, done: "Están firmes por fuera. Por dentro quedan jugosos, pero no líquidos." },
    ],
    notes: muffinNotes,
  }),
  buildRecipe({
    slug: "mini-muffins-calabacin-cottage",
    name: "Mini muffins salados de calabacín y cottage",
    summary: "De dos bocados, para cuando apetece desayunar o merendar salado.",
    image: "/images/recipes/mini-muffins-calabacin-cottage.webp",
    imageAlt: "Mini muffins salados y dorados con hebras de calabacín y orégano",
    origin, lastUpdated, mealTypes, servings: batch, tags: ["mini muffins", "con verduras", "vegetariana", "preparar con antelación"], keywords: ["magdalenas saladas", "picoteo"],
    minutes: { prep: 12, cook: 8 }, tools: [...muffinTools, "Rallador"],
    ingredients: [u(0.5, "calabacín", "calabacines", "rallado", ["calabacin"]), egg, oats(45), u(2, "cucharada", "cucharadas", "de queso cottage", ["cottage"]), g(20, "de mozzarella", ["mozzarella"]), pinchSoda, t("un poco", "de orégano y sal"), oil],
    steps: [
      { title: "Escurre el calabacín", text: "Sálalo, espera 5 minutos y apriétalo con fuerza.", minutes: 5, done: "Ya casi no suelta agua." },
      { title: "Haz la masa", text: "Bate el huevo con el cottage y un chorrito de aceite. Añade lo demás y mezcla." },
      { ...muffinStep, minutes: 8 },
    ],
    notes: [...muffinNotes, freezeNote],
  }),
  buildRecipe({
    slug: "bocaditos-huevo-espinaca",
    name: "Bocaditos de huevo, espinaca y mozzarella",
    summary: "Minitortillas esponjosas en la máquina de muffins, con pan de centeno al lado.",
    image: "/images/recipes/bocaditos-huevo-espinaca.webp",
    imageAlt: "Bocaditos de huevo con espinaca y mozzarella junto a una rebanada de pan de centeno",
    origin, lastUpdated, mealTypes: ["desayuno", "merienda"], tags: ["mini muffins", "rápida", "con verduras", "vegetariana"], keywords: ["egg bites", "tortilla"],
    minutes: { prep: 6, cook: 7 }, difficulty: "muy-facil", tools: ["Máquina de mini muffins", "Bol", "Varilla"],
    ingredients: [u(2, "huevo", "huevos", "", ["huevo"]), freshCheese(1), u(1, "puñado", "puñados", "de espinaca fresca, picada", ["espinaca"]), g(25, "de mozzarella", ["mozzarella"]), u(1, "rebanada", "rebanadas", "de pan de centeno", ["pan-centeno"]), t("un poco", "de sal y topping casero de verduras"), t("unas gotas", "de aceite para la máquina", ["aceite"])],
    steps: [
      { title: "Bate", text: "Mezcla los huevos con el queso fresco batido hasta que quede liso. Añade espinaca, mozzarella y sal." },
      { ...muffinStep, text: "Engrasa los huecos, llénalos hasta la mitad y cierra la tapa: el huevo sube mucho.", done: "El centro está cuajado, sin huevo líquido. Al sacarlos bajan un poco; es normal." },
      { title: "Sirve", text: "Con el topping por encima y el pan tostado." },
    ],
  }),

  // Plancha de mini tortitas
  buildRecipe({
    slug: "mini-tortitas-queso-fresco-arandanos",
    name: "Mini tortitas de queso fresco y arándanos",
    summary: "Muy tiernas por el queso fresco batido, con los arándanos dentro.",
    image: "/images/recipes/mini-tortitas-queso-fresco-arandanos.webp",
    imageAlt: "Mini tortitas con arándanos en la masa y salsa de arándanos por encima",
    origin, lastUpdated, flavorType, mealTypes, tags: ["mini tortitas", "rápida", "con fruta"], keywords: ["pancakes"],
    minutes: { prep: 5, cook: 10 }, difficulty: "muy-facil", tools: pancakeTools,
    ingredients: [egg, freshCheese(3), oats(40), pinchSoda, vanilla, sweetener, t("un puñado", "de arándanos congelados", ["arandanos"]), greaseDrop],
    steps: [
      { title: "Haz la masa", text: "Bate el huevo con el queso y la vainilla. Añade la avena y el bicarbonato, y espera 3 minutos a que espese.", minutes: 3 },
      { ...pancakeStep, text: "Con la plancha caliente y unas gotas de aceite, pon una cucharada de masa en cada hueco y dos o tres arándanos encima. Dales la vuelta cuando salgan burbujas." },
      { title: "Sirve", text: "Con más arándanos calentados un momento, que sueltan su propia salsa." },
    ],
    notes: pancakeNotes,
  }),
  buildRecipe({
    slug: "mini-tortitas-cacao-fresas",
    name: "Mini tortitas de cacao con fresas",
    summary: "Tortitas de chocolate, fresas templadas y una cucharada de queso fresco.",
    image: "/images/recipes/mini-tortitas-cacao-fresas.webp",
    imageAlt: "Mini tortitas de cacao con fresas templadas y queso fresco batido",
    origin, lastUpdated, flavorType, mealTypes, tags: ["mini tortitas", "rápida", "con fruta"], keywords: ["pancakes", "chocolate"],
    minutes: { prep: 6, cook: 10 }, difficulty: "muy-facil", tools: pancakeTools,
    ingredients: [u(0.5, "plátano maduro", "plátanos maduros", "", ["platano"]), egg, oats(30), u(2, "cucharadita", "cucharaditas", "de cacao puro desgrasado", ["chocolate"]), pinchSoda, greaseDrop, freshCheese(2, " para servir"), t("un puñado", "de fresas congeladas", ["fresas"], { notes: "O arándanos, si no hay fresas." })],
    steps: [
      { title: "Haz la masa", text: "Aplasta el plátano y bátelo con el huevo. Añade la avena, el cacao y el bicarbonato." },
      pancakeStep,
      { title: "Sirve", text: "Calienta las fresas un minuto en el microondas y ponlas encima con el queso." },
    ],
    notes: pancakeNotes,
  }),
  buildRecipe({
    slug: "mini-tortitas-manzana-chai",
    name: "Mini tortitas de manzana y chai",
    summary: "Manzana rallada en la masa y el té de tus mañanas en polvo.",
    image: "/images/recipes/mini-tortitas-manzana-chai.webp",
    imageAlt: "Mini tortitas de manzana con canela y un hilo de crema de cacahuete",
    origin, lastUpdated, flavorType, mealTypes, tags: ["mini tortitas", "con fruta"], keywords: ["pancakes", "té", "especiado"],
    minutes: { prep: 8, cook: 10 }, tools: [...pancakeTools, "Rallador"],
    ingredients: [u(0.5, "manzana", "manzanas", "rallada", ["manzana"]), egg, oats(40), freshCheese(2), t("1/2 cucharadita", "de té chai de bolsita, sin usar", undefined, { notes: "Molido muy fino." }), cinnamon, pinchSoda, greaseDrop, peanutButter(1, " para servir")],
    steps: [
      { title: "Haz la masa", text: "Mezcla la manzana con el huevo y el queso. Añade la avena, el té, la canela y el bicarbonato." },
      { ...pancakeStep, minutes: 5 },
      { title: "Sirve", text: "Con la crema de cacahuete aligerada con unas gotas de agua caliente." },
    ],
    notes: pancakeNotes,
  }),
  buildRecipe({
    slug: "mini-tortitas-boniato",
    name: "Mini tortitas de boniato y canela",
    summary: "Naranjas, suaves y dulces por sí solas, con pistacho por encima.",
    image: "/images/recipes/mini-tortitas-boniato.webp",
    imageAlt: "Mini tortitas naranjas de boniato con queso fresco batido, pistachos y canela",
    origin, lastUpdated, flavorType, mealTypes, tags: ["mini tortitas", "aprovechamiento"], keywords: ["pancakes", "batata"],
    minutes: { prep: 6, cook: 10 }, tools: pancakeTools,
    ingredients: [g(90, "de boniato asado o cocido, en puré", ["boniato"]), egg, oats(30), pinchSoda, cinnamon, vanilla, greaseDrop, freshCheese(2, " para servir"), t("unos pocos", "pistachos troceados", ["frutos-secos"])],
    steps: [
      { title: "Haz la masa", text: "Bate el puré frío con el huevo y la vainilla. Añade la avena, la canela y el bicarbonato." },
      { ...pancakeStep, text: "Con la plancha caliente y unas gotas de aceite, pon una cucharada de masa en cada hueco. Son delicadas: espera a que el borde esté firme para darles la vuelta.", minutes: 5 },
      { title: "Sirve", text: "Con el queso fresco batido, los pistachos y más canela." },
    ],
    notes: pancakeNotes,
  }),
  buildRecipe({
    slug: "mini-blinis-maiz-aguacate",
    name: "Mini blinis de maíz con aguacate y huevo",
    summary: "Tortitas saladas con granos de maíz dulce, aguacate y huevo cocido.",
    image: "/images/recipes/mini-blinis-maiz-aguacate.webp",
    imageAlt: "Mini blinis de maíz con aguacate chafado, huevo cocido y tomate",
    origin, lastUpdated, mealTypes, tags: ["mini tortitas", "vegetariana"], keywords: ["pancakes salados", "desayuno salado"],
    minutes: { prep: 8, cook: 12 }, tools: [...pancakeTools, "Cazo"],
    ingredients: [u(2, "huevo", "huevos", "uno para la masa y otro cocido", ["huevo"]), g(60, "de maíz dulce escurrido", ["maiz"]), g(35, "de harina de garbanzo", ["harina-garbanzo"]), freshCheese(2), pinchSoda, t("al gusto", "de sal"), greaseDrop, u(0.5, "aguacate", "aguacates", "", ["aguacate"]), t("unas rodajas", "de tomate", ["tomate"], { optional: true })],
    steps: [
      { title: "Cuece un huevo", text: "En agua hirviendo, y enfríalo enseguida.", minutes: 10 },
      { title: "Haz la masa", text: "Bate el otro huevo con el queso y la harina de garbanzo hasta que no haya grumos. Añade sal, bicarbonato y el maíz." },
      { ...pancakeStep, done: "Están dorados y no saben a harina cruda." },
      { title: "Monta", text: "Aguacate chafado, huevo en rodajas y tomate encima." },
    ],
    notes: pancakeNotes,
  }),

  // Air fryer de 8 litros
  buildRecipe({
    slug: "avena-horneada-platano-chocolate",
    name: "Avena horneada de plátano y chocolate",
    summary: "Entre bizcocho y pudin, con el chocolate fundido. Se come con cuchara.",
    image: "/images/recipes/avena-horneada-platano-chocolate.webp",
    imageAlt: "Avena horneada en un molde con el centro de chocolate fundido y crema de cacahuete",
    origin, lastUpdated, flavorType, mealTypes, tags: ["air fryer", "con fruta"], keywords: ["baked oats", "bizcocho"],
    minutes: { prep: 5, cook: 18 }, difficulty: "muy-facil", tools: ["Molde pequeño apto para horno", "Batidora o varilla", "Air fryer"],
    ingredients: [ripeBanana, egg, oats(40), ml(40, "de leche"), pinchSoda, vanilla, u(1, "onza", "onzas", "de chocolate 100 %", ["chocolate"]), peanutButter(1, " para servir")],
    steps: [
      { title: "Mezcla", text: "Bate todo menos el chocolate y la crema de cacahuete, y viértelo en el molde engrasado." },
      { title: "Hornea", text: "Hunde el chocolate en el centro y cocina a 160 °C.", minutes: 18, done: "Ha subido y el borde está firme; al pinchar fuera del chocolate, el palillo sale limpio.", warning: "Si se dora demasiado pronto, tápalo con papel de aluminio bien sujeto al molde." },
      { title: "Sirve", text: "Espera 5 minutos y añade la crema de cacahuete en hilo." },
    ],
  }),
  buildRecipe({
    slug: "manzana-crumble-avena",
    name: "Manzana con crujiente de avena y pistacho",
    summary: "Un crumble individual: manzana blandita debajo y migas doradas encima.",
    image: "/images/recipes/manzana-crumble-avena.webp",
    imageAlt: "Crumble de manzana con migas de avena y pistacho y queso fresco batido encima",
    origin, lastUpdated, flavorType, mealTypes: ["desayuno", "merienda", "postre"], tags: ["air fryer", "con fruta"], keywords: ["crumble", "tarta de manzana"],
    minutes: { prep: 8, cook: 20 }, tools: ["Molde pequeño apto para horno", "Air fryer"],
    ingredients: [u(1, "manzana", "manzanas", "en dados pequeños", ["manzana"]), cinnamon, oats(25), g(10, "de mantequilla fría"), g(10, "de pistachos troceados", ["frutos-secos"]), sweetener, freshCheese(2, " para servir")],
    steps: [
      { title: "Prepara la base", text: "Mezcla la manzana con canela y una cucharada de agua en el molde, tápalo con papel de aluminio y cocina a 180 °C.", minutes: 10, warning: "Sujeta bien el papel: el aire de la air fryer lo levanta." },
      { title: "Haz las migas", text: "Pellizca la avena con la mantequilla y los pistachos hasta que parezca arena gruesa." },
      { title: "Dora", text: "Destapa, reparte las migas apretándolas un poco y sigue a 170 °C.", minutes: 9, done: "La manzana burbujea y las migas están doradas." },
      { title: "Sirve", text: "Templado, con el queso fresco batido frío." },
    ],
  }),
  buildRecipe({
    slug: "platano-asado-cacao",
    name: "Plátano asado con chocolate y cacahuete",
    summary: "Se abre, se rellena y sale casi como un postre de cuchara.",
    image: "/images/recipes/platano-asado-cacao.webp",
    imageAlt: "Plátano asado abierto con chocolate fundido, queso fresco batido y cacahuetes picados",
    origin, lastUpdated, flavorType, mealTypes: ["desayuno", "merienda", "postre"], tags: ["air fryer", "rápida", "con fruta"], keywords: ["banana split"],
    minutes: { prep: 3, cook: 10 }, difficulty: "muy-facil", tools: ["Air fryer"],
    ingredients: [u(1, "plátano", "plátanos", "", ["platano"]), u(1, "onza", "onzas", "de chocolate 100 % picado", ["chocolate"]), t("unos pocos", "cacahuetes tostados picados", ["cacahuetes"]), freshCheese(3), cinnamon],
    steps: [
      { title: "Rellena", text: "Haz un corte a lo largo sin llegar abajo, con la piel puesta, y mete el chocolate." },
      { title: "Asa", text: "A 180 °C, con el corte hacia arriba.", minutes: 10, done: "La piel está negra, el plátano muy blando y el chocolate fundido." },
      { title: "Sirve", text: "Con el queso fresco batido, los cacahuetes y la canela.", warning: "Sale muy caliente por dentro." },
    ],
  }),
  buildRecipe({
    slug: "boniato-asado-desayuno",
    name: "Boniato asado dulce con queso fresco y cacahuete",
    summary: "Tu boniato, versión desayuno: abierto, con canela, arándanos y crema de cacahuete.",
    image: "/images/recipes/boniato-asado-desayuno.webp",
    imageAlt: "Boniato asado abierto con queso fresco batido, arándanos y crema de cacahuete",
    origin, lastUpdated, flavorType, mealTypes, tags: ["air fryer", "con fruta", "preparar con antelación"], keywords: ["batata", "sweet potato"],
    minutes: { prep: 3, cook: 40 }, difficulty: "muy-facil", tools: ["Air fryer"],
    ingredients: [u(1, "boniato pequeño", "boniatos pequeños", "", ["boniato"]), freshCheese(3), peanutButter(1), t("un puñado", "de arándanos", ["arandanos"]), cinnamon],
    steps: [
      { title: "Asa", text: "Lávalo, pínchalo varias veces y ásalo entero a 190 °C. Dale la vuelta a la mitad.", minutes: 40, done: "Cede al apretarlo y empieza a soltar caramelo." },
      { title: "Rellena", text: "Ábrelo, ahueca la carne con un tenedor y pon queso, arándanos, cacahuete y canela." },
    ],
    notes: ["En 8 litros caben varios: asa de más, guárdalos en la nevera hasta 3 días y recalienta. También sirven para los mini muffins y las mini tortitas de boniato."],
  }),
  buildRecipe({
    slug: "torrija-centeno-air-fryer",
    name: "Tostada francesa de centeno con manzana",
    summary: "Pan de centeno empapado en huevo y canela, dorado sin freír.",
    image: "/images/recipes/torrija-centeno-air-fryer.webp",
    imageAlt: "Dos tostadas francesas de centeno con queso fresco batido, manzana asada y canela",
    origin, lastUpdated, flavorType, mealTypes, tags: ["air fryer", "rápida", "con fruta", "aprovechamiento"], keywords: ["torrija", "french toast"],
    minutes: { prep: 6, cook: 9 }, tools: ["Plato hondo", "Air fryer", "Papel de horno perforado"],
    ingredients: [u(2, "rebanada", "rebanadas", "de pan de centeno", ["pan-centeno"]), egg, ml(60, "de leche"), vanilla, cinnamon, u(0.5, "manzana", "manzanas", "en láminas finas", ["manzana"]), freshCheese(2)],
    steps: [
      { title: "Empapa", text: "Bate el huevo con la leche, la vainilla y la canela. Deja el pan dentro, dándole la vuelta: el centeno tarda en absorber.", minutes: 4 },
      { title: "Dora", text: "Escurre, pon el pan sobre el papel con la manzana al lado y cocina a 180 °C. Da la vuelta a la mitad.", minutes: 9, done: "Está dorado y el huevo ha cuajado por dentro.", warning: "No precalientes con el papel suelto: vuela y puede quemarse." },
      { title: "Sirve", text: "Con la manzana, el queso fresco batido y más canela." },
    ],
  }),
  buildRecipe({
    slug: "galletas-platano-avena",
    name: "Galletas blandas de plátano, avena y cacahuete",
    summary: "Se mezclan con un tenedor y son perfectas para llevar.",
    image: "/images/recipes/galletas-platano-avena.webp",
    imageAlt: "Galletas blandas de avena con trocitos de chocolate negro, una partida",
    origin, lastUpdated, flavorType, mealTypes, servings: batch, tags: ["air fryer", "con fruta", "preparar con antelación"], keywords: ["cookies", "para llevar"],
    minutes: { prep: 8, cook: 11 }, difficulty: "muy-facil", tools: ["Bol", "Papel de horno perforado", "Air fryer"],
    ingredients: [ripeBanana, oats(70), u(1, "cucharada", "cucharadas", "de crema de cacahuete", ["cacahuetes"]), cinnamon, u(1, "onza", "onzas", "de chocolate 100 % picado", ["chocolate"])],
    steps: [
      { title: "Mezcla", text: "Aplasta el plátano, añade el resto y amasa con un tenedor. Si está muy pegajosa, pon un poco más de avena." },
      { title: "Forma", text: "Haz 6 u 8 montoncitos sobre el papel y aplástalos: no crecen al hornearse." },
      { title: "Hornea", text: "A 170 °C, dejando hueco entre ellas.", minutes: 11, done: "Los bordes están dorados. Salen blandas y se afirman al enfriarse." },
    ],
    notes: ["Son blandas, no crujientes. Aguantan un par de días en la nevera, o congeladas."],
  }),
  buildRecipe({
    slug: "bolitas-boniato-mozzarella",
    name: "Bolitas de boniato rellenas de mozzarella",
    summary: "Merienda salada: crujientes por fuera y con queso fundido dentro.",
    image: "/images/recipes/bolitas-boniato-mozzarella.webp",
    imageAlt: "Bolitas de boniato rebozadas en sésamo, una abierta con la mozzarella fundida",
    origin, lastUpdated, mealTypes: ["merienda", "cena"], tags: ["air fryer", "vegetariana", "aprovechamiento", "con salsa"], keywords: ["croquetas", "picoteo"],
    minutes: { prep: 12, cook: 14 }, tools: ["Bol", "Air fryer", "Papel de horno perforado"],
    ingredients: [g(150, "de boniato asado, en puré frío", ["boniato"]), oats(35), g(30, "de mozzarella en daditos", ["mozzarella"]), t("un poco", "de sésamo", ["sesamo"]), t("una pizca", "de sal y orégano"), oil, freshCheese(2, " con eneldo, para mojar")],
    steps: [
      { title: "Haz la masa", text: "Mezcla el boniato con la avena, la sal y el orégano, y deja que repose para que se pueda moldear.", minutes: 5 },
      { title: "Rellena", text: "Con las manos húmedas, forma 6 bolitas con un dado de mozzarella dentro. Ciérralas bien y rebózalas en sésamo." },
      { title: "Dora", text: "Con unas gotas de aceite, a 190 °C.", minutes: 14, done: "Están doradas y firmes. Si asoma el queso, ya están.", warning: "El queso de dentro quema." },
    ],
  }),

  // Sin aparatos
  buildRecipe({
    slug: "bolitas-cacao-cacahuete",
    name: "Bolitas de cacao y cacahuete",
    summary: "Para tener en la nevera y coger una o dos con el té.",
    image: "/images/recipes/bolitas-cacao-cacahuete.webp",
    imageAlt: "Bolitas de cacao rebozadas en pistacho picado, una partida por la mitad",
    origin, lastUpdated, flavorType, mealTypes: ["merienda", "postre"], servings: batch, tags: ["sin cocinar", "rápida", "preparar con antelación"], keywords: ["energy balls", "trufas"],
    minutes: { prep: 12, cook: 3, wait: 30 }, difficulty: "muy-facil", tools: ["Sartén", "Bol"],
    ingredients: [oats(50), u(2, "cucharada", "cucharadas", "de crema de cacahuete", ["cacahuetes"]), u(0.5, "plátano maduro", "plátanos maduros", "", ["platano"]), u(1, "cucharada", "cucharadas", "de cacao puro desgrasado", ["chocolate"]), u(1, "cucharadita", "cucharaditas", "de semillas de chía", ["chia"]), t("unos pocos", "pistachos muy picados, para rebozar", ["frutos-secos"])],
    steps: [
      { title: "Tuesta la harina", text: "En una sartén seca, sin dejar de remover. Le quita el sabor a crudo.", minutes: 3, done: "Huele a galleta." },
      { title: "Mezcla", text: "Aplasta el plátano y amasa con todo menos los pistachos, con la harina ya fría." },
      { title: "Forma", text: "Haz unas 8 bolitas, rebózalas en pistacho y enfríalas al menos media hora." },
    ],
    notes: ["Llevan plátano fresco: guárdalas en la nevera y cómelas en 2 o 3 días."],
  }),
  buildRecipe({
    slug: "tostada-centeno-cacahuete-platano",
    name: "Tostada de centeno con cacahuete y fruta",
    summary: "Cinco minutos y a correr. La versión dulce de tu tostada de cottage.",
    image: "/images/recipes/tostada-centeno-cacahuete-platano.webp",
    imageAlt: "Tostada de centeno con crema de cacahuete, rodajas de plátano, chía y canela",
    origin, lastUpdated, flavorType, mealTypes, tags: ["rápida", "con fruta", "personalizable"], keywords: ["pan", "toast"],
    minutes: { prep: 3, cook: 2 }, difficulty: "muy-facil", tools: ["Tostadora"],
    ingredients: [u(1, "rebanada", "rebanadas", "de pan de centeno", ["pan-centeno"]), t("una pizca", "de semillas de chía", ["chia"]), cinnamon],
    choices: [
      { title: "Escoge la base", instruction: "Una de las dos.", pick: "one", options: [u(1, "cucharada", "cucharadas", "de crema de cacahuete", ["cacahuetes"]), u(2, "cucharada", "cucharadas", "de queso cottage", ["cottage"])] },
      { title: "Escoge la fruta", instruction: "La que haya.", pick: "one", options: [u(0.5, "plátano", "plátanos", "en rodajas", ["platano"]), t("unas láminas", "de manzana", ["manzana"]), t("unas láminas", "de mango", ["mango"]), t("un puñado", "de uvas sin semilla, partidas", ["uvas"])] },
    ],
    steps: [
      { title: "Tuesta", text: "Que el pan quede firme para aguantar lo de encima." },
      { title: "Monta", text: "Extiende la base, coloca la fruta y termina con la chía y la canela." },
    ],
  }),
];
