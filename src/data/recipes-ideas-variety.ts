import { buildRecipe, g, ml, oil, t, u } from "@/data/build-recipe";
import type { MealType, Recipe } from "@/types/recipe";

// Desayunos y meriendas para no repetir: clásicos en versión microondas y horno, y muchas
// cosas de 10-15 minutos. No todo lleva de todo: cuando falta algo, la nota «Para
// completarlo» dice con qué acompañarlo. `minutes.wait` es el reposo o enfriado.
const lastUpdated = "2026-12-28";
const origin = "idea";
const sweet = "dulce";
const both: MealType[] = ["desayuno", "merienda"];
const treat: MealType[] = ["desayuno", "merienda", "postre"];
const slices = (amount: number) => ({ amount, unit: "porciones", unitSingular: "porción", scalable: false });
const batch = { amount: 1, unit: "tandas", unitSingular: "tanda", scalable: true, min: 1, max: 3 };

const eggs = (quantity: number, extra = "") => u(quantity, "huevo", "huevos", extra, ["huevo"]);
const oats = (quantity: number) => g(quantity, "de harina de avena", ["avena"]);
const freshCheese = (quantity: number, extra = "") => u(quantity, "cucharada", "cucharadas", `de queso fresco batido${extra}`, ["queso-fresco"]);
const cottage = (quantity: number, extra = "") => u(quantity, "cucharada", "cucharadas", `de queso cottage${extra}`, ["cottage"]);
const cocoa = (quantity: number) => u(quantity, "cucharada", "cucharadas", "de cacao puro desgrasado", ["chocolate"]);
const darkChocolate = (quantity: number) => u(quantity, "onza", "onzas", "de chocolate 100 % picado", ["chocolate"]);
const rye = (quantity: number) => u(quantity, "rebanada", "rebanadas", "de pan de centeno", ["pan-centeno"]);
const vanilla = t("un chorrito", "de esencia de vainilla");
const cinnamon = t("un poco", "de canela de Ceilán");
const pinchSoda = t("una pizca", "de bicarbonato");
const sweetener = t("al gusto", "de lo que uses para endulzar", undefined, { optional: true });
const pistachios = t("unos pocos", "pistachos troceados", ["frutos-secos"]);
const blueberries = t("un puñado", "de arándanos congelados", ["arandanos"]);
const topping = t("un poco", "de topping casero de verduras");
const salt = t("al gusto", "de sal");

const mugTools = ["Bol de paredes rectas apto para microondas", "Plato que tape el bol", "Varilla"];
const mugStep = (minutes: number, done: string) => ({
  title: "Al microondas", text: `Limpia los bordes, tapa el bol con un plato y cocina ${minutes} minutos a la penúltima potencia, sin abrir ni parar.`,
  minutes, done, warning: "El plato y el bol queman. Si tu microondas va distinto, apunta el tiempo que le va bien.",
});
const cleanStick = "Al pinchar en el centro, el palillo sale limpio.";
const complete = (text: string) => `Para completarlo: ${text}`;

export const varietyIdeas: Recipe[] = [
  // Dulces de microondas, en 10 minutos
  buildRecipe({
    slug: "banana-bread-microondas",
    name: "Banana bread al microondas",
    summary: "El sabor del bizcocho de plátano de toda la vida, para una persona y sin encender el horno.",
    image: "/images/recipes/banana-bread-microondas.webp",
    imageAlt: "Banana bread individual cortado en rebanadas, con pistachos y queso fresco batido",
    origin, lastUpdated, flavorType: sweet, mealTypes: treat, tags: ["microondas", "rápida", "con fruta"], keywords: ["pan de plátano", "mug cake"],
    minutes: { prep: 5, cook: 4 }, difficulty: "muy-facil", tools: mugTools,
    ingredients: [u(0.5, "plátano muy maduro", "plátanos muy maduros", "", ["platano"]), eggs(1), oats(30), pinchSoda, cinnamon, vanilla, pistachios],
    steps: [
      { title: "Mezcla", text: "Aplasta el plátano y bátelo con el huevo y la vainilla. Añade la avena, la canela y el bicarbonato, y reparte los pistachos." },
      mugStep(4, cleanStick),
      { title: "Termina", text: "Desmóldalo y córtalo en rebanadas. Si quieres costra, dóralas un minuto por lado en la sartén." },
    ],
    notes: [complete("un poco de queso fresco batido o cottage por encima.")],
  }),
  buildRecipe({
    slug: "brownie-cacahuete-microondas",
    name: "Brownie de cacahuete al microondas",
    summary: "Denso, oscuro y sin plátano. Tres minutos y a la cuchara.",
    image: "/images/recipes/brownie-cacahuete-microondas.webp",
    imageAlt: "Brownie de chocolate en un bol blanco, con una cucharada ya sacada",
    origin, lastUpdated, flavorType: sweet, mealTypes: treat, tags: ["microondas", "rápida"], keywords: ["chocolate", "mug cake"],
    minutes: { prep: 4, cook: 3 }, difficulty: "muy-facil", tools: mugTools,
    ingredients: [eggs(1), freshCheese(2), cocoa(1), u(2, "cucharada", "cucharadas", "de cacahuete en polvo", ["cacahuetes"]), oats(10), pinchSoda, sweetener, darkChocolate(1)],
    steps: [
      { title: "Mezcla", text: "Bate el huevo con el queso. Añade el cacao, el cacahuete en polvo, la avena y el bicarbonato, y por último el chocolate." },
      mugStep(3, "El borde está firme y el centro, jugoso pero sin huevo líquido."),
    ],
    notes: ["Al 100 % de cacao queda bastante amargo: endulza a tu gusto o sírvelo con fruta.", complete("fruta, por ejemplo fresas o mango.")],
  }),
  buildRecipe({
    slug: "cheesecake-arandanos-microondas",
    name: "Tarta de queso exprés con arándanos",
    summary: "Una tarta de queso individual al microondas. Templada es crema; fría, tarta.",
    image: "/images/recipes/cheesecake-arandanos-microondas.webp",
    imageAlt: "Tarta de queso individual en un bol, con arándanos reventados por encima",
    origin, lastUpdated, flavorType: sweet, mealTypes: treat, tags: ["microondas", "rápida", "con fruta"], keywords: ["cheesecake"],
    minutes: { prep: 5, cook: 4 }, difficulty: "muy-facil", tools: ["Bol pequeño apto para microondas", "Varilla"],
    ingredients: [g(150, "de queso fresco batido", ["queso-fresco"]), eggs(1), oats(10), vanilla, sweetener, blueberries],
    steps: [
      { title: "Bate", text: "Todo menos los arándanos, hasta que no queden grumos. Reparte los arándanos por encima." },
      { title: "Cuaja", text: "A potencia media, sin tapar y vigilando que no suba y se derrame.", minutes: 4, done: "El borde está cuajado y el centro tiembla, pero no está líquido." },
      { title: "Sirve", text: "Templada, o después de un par de horas en la nevera." },
    ],
    notes: [complete("una galleta de cacahuete o media tostada de centeno.")],
  }),
  buildRecipe({
    slug: "bizcocho-azahar-microondas",
    name: "Bizcochito de azahar con sabor a roscón",
    summary: "Tu bizcocho de micro con agua de azahar: desayuno de Reyes cualquier día.",
    image: "/images/recipes/bizcocho-azahar-microondas.webp",
    imageAlt: "Bizcochito dorado relleno de queso fresco batido y cubierto de pistachos",
    origin, lastUpdated, flavorType: sweet, mealTypes: treat, tags: ["microondas", "rápida"], keywords: ["roscón de reyes", "mug cake", "navidad"],
    minutes: { prep: 5, cook: 4 }, difficulty: "muy-facil", tools: mugTools,
    ingredients: [eggs(1), oats(25), freshCheese(1), t("1 cucharadita", "de agua de azahar", undefined, { notes: "Si la tuya es esencia concentrada, con unas gotas basta." }), t("una pizca", "de vainilla molida"), pinchSoda, sweetener, freshCheese(2, " para rellenar"), pistachios],
    steps: [
      { title: "Bate", text: "El huevo con el azahar y la vainilla, con energía. Añade el queso, la avena y el bicarbonato." },
      mugStep(4, cleanStick),
      { title: "Rellena", text: "Deja que se temple, ábrelo por la mitad y rellénalo con el queso. Termina con los pistachos." },
    ],
  }),
  buildRecipe({
    slug: "tiramisu-chai",
    name: "Tiramisú rápido de chai",
    summary: "Capas de bizcocho mojado en tu té, crema de queso fresco y cacao. Parece mucho más trabajo del que es.",
    image: "/images/recipes/tiramisu-chai.webp",
    imageAlt: "Vaso de tiramisú con capas de bizcocho y queso, y cacao espolvoreado",
    origin, lastUpdated, flavorType: sweet, mealTypes: ["merienda", "postre"], tags: ["microondas", "rápida"], keywords: ["té", "vasito"],
    minutes: { prep: 11, cook: 4 }, tools: [...mugTools, "Vaso ancho"],
    ingredients: [eggs(1), oats(25), pinchSoda, vanilla, u(1, "bolsita", "bolsitas", "de té chai"), ml(80, "de agua caliente"), g(120, "de queso fresco batido", ["queso-fresco"]), sweetener, t("1 cucharadita", "de cacao puro para espolvorear", ["chocolate"])],
    steps: [
      { title: "Haz un té cargado", text: "Infusiona la bolsita en muy poca agua mientras preparas lo demás." },
      { title: "Haz la masa", text: "Bate el huevo con la vainilla y añade la avena y el bicarbonato." },
      mugStep(4, cleanStick),
      { title: "Monta", text: "Corta el bizcocho en láminas, mójalas con el té y alterna en el vaso con el queso. Termina con cacao." },
    ],
    notes: ["Está bueno al momento y mejor tras una noche en la nevera."],
  }),
  buildRecipe({
    slug: "arroz-con-leche-expres",
    name: "Arroz con leche exprés",
    summary: "Con el arroz cocido que sobró, canela y vainilla. Cremoso en diez minutos.",
    image: "/images/recipes/arroz-con-leche-expres.webp",
    imageAlt: "Bol de arroz con leche cremoso con canela por encima",
    origin, lastUpdated, flavorType: sweet, mealTypes: treat, tags: ["rápida", "de cuchara", "aprovechamiento"], keywords: ["postre de abuela"],
    minutes: { prep: 1, cook: 11 }, difficulty: "muy-facil", tools: ["Cazo"],
    ingredients: [g(120, "de arroz ya cocido", ["arroz"], { notes: "Enfriado pronto y guardado en la nevera como mucho un día." }), ml(200, "de leche"), cinnamon, t("una pizca", "de vainilla molida"), sweetener, { ...freshCheese(1, " para servir"), optional: true }],
    steps: [
      { title: "Cuece", text: "El arroz con la leche, la canela y la vainilla, a fuego medio-bajo y removiendo a menudo.", minutes: 10, done: "La leche ha espesado y el arroz está muy tierno." },
      { title: "Sirve", text: "Más canela por encima. Al enfriarse espesa: aligéralo con leche si hace falta." },
    ],
    notes: [complete("fruta y unos pistachos. Para más proteína, mezcla el queso fresco batido fuera del fuego.")],
  }),
  buildRecipe({
    slug: "gachas-quinoa-cacao",
    name: "Bol caliente de quinoa y cacao",
    summary: "La quinoa que sobró del poke, en versión desayuno de chocolate.",
    image: "/images/recipes/gachas-quinoa-cacao.webp",
    imageAlt: "Bol de quinoa con cacao, rodajas de plátano y cacahuetes tostados",
    origin, lastUpdated, flavorType: sweet, mealTypes: both, tags: ["rápida", "de cuchara", "con fruta", "aprovechamiento"], keywords: ["porridge", "gachas"],
    minutes: { prep: 3, cook: 7 }, difficulty: "muy-facil", tools: ["Cazo"],
    ingredients: [g(120, "de quinoa ya cocida", ["quinoa"]), ml(120, "de leche"), u(2, "cucharadita", "cucharaditas", "de cacao puro desgrasado", ["chocolate"]), vanilla, u(0.5, "plátano", "plátanos", "en rodajas", ["platano"]), t("unos pocos", "cacahuetes tostados", ["cacahuetes"])],
    steps: [
      { title: "Calienta", text: "La quinoa con la leche, el cacao y la vainilla, removiendo.", minutes: 7, done: "Está cremosa y ya casi no hay líquido." },
      { title: "Sirve", text: "Con el plátano y los cacahuetes." },
    ],
  }),

  // Dulces rápidos sin horno
  buildRecipe({
    slug: "mousse-chocolate-queso-fresco",
    name: "Mousse rápida de chocolate",
    summary: "Queso fresco batido y chocolate fundido. Dos ingredientes y una varilla.",
    image: "/images/recipes/mousse-chocolate-queso-fresco.webp",
    imageAlt: "Vaso de mousse de chocolate con fresas troceadas",
    origin, lastUpdated, flavorType: sweet, mealTypes: ["merienda", "postre"], tags: ["rápida", "microondas"], keywords: ["crema de chocolate"],
    minutes: { prep: 5, cook: 1 }, difficulty: "muy-facil", tools: ["Bol", "Varilla", "Microondas"],
    ingredients: [g(150, "de queso fresco batido", ["queso-fresco"], { notes: "A temperatura ambiente: si está helado, el chocolate hace grumos." }), darkChocolate(2), vanilla, sweetener, t("un puñado", "de fresas o uvas", ["fresas", "uvas"])],
    steps: [
      { title: "Funde", text: "El chocolate en el microondas, de 20 en 20 segundos y removiendo cada vez.", minutes: 1 },
      { title: "Mezcla", text: "Añade dos cucharadas de queso al chocolate, bate rápido y luego incorpora el resto." },
      { title: "Sirve", text: "Con la fruta. En la nevera queda más firme." },
    ],
  }),
  buildRecipe({
    slug: "batido-mango-azahar",
    name: "Batido cremoso de mango",
    summary: "Mango, queso fresco y un toque de azahar. Como un lassi.",
    image: "/images/recipes/batido-mango-azahar.webp",
    imageAlt: "Vaso de batido de mango con dados de mango al lado",
    origin, lastUpdated, flavorType: sweet, recipeKind: "bebida", mealTypes: both, tags: ["rápida", "sin cocinar", "con fruta"], keywords: ["lassi", "smoothie"],
    minutes: { prep: 5, cook: 0 }, difficulty: "muy-facil", tools: ["Batidora"],
    ingredients: [g(130, "de mango en dados", ["mango"]), g(120, "de queso fresco batido", ["queso-fresco"]), ml(80, "de leche"), t("unas gotas", "de agua de azahar", undefined, { optional: true })],
    steps: [{ title: "Bate", text: "Todo junto y bien frío hasta que quede fino. Si está muy espeso, añade un poco más de leche." }],
    notes: [complete("una tostada de centeno o un puñado de pistachos.")],
  }),
  buildRecipe({
    slug: "bol-smoothie-arandanos",
    name: "Bol helado de arándanos",
    summary: "Morado, espeso y muy frío, con cosas crujientes por encima.",
    image: "/images/recipes/bol-smoothie-arandanos.webp",
    imageAlt: "Bol helado morado de arándanos con chía, pistachos y arándanos enteros",
    origin, lastUpdated, flavorType: sweet, mealTypes: both, tags: ["rápida", "sin cocinar", "con fruta"], keywords: ["smoothie bowl", "açaí"],
    minutes: { prep: 6, cook: 0 }, difficulty: "muy-facil", tools: ["Batidora potente"],
    ingredients: [g(120, "de arándanos congelados", ["arandanos"]), u(0.5, "plátano", "plátanos", "", ["platano"]), g(100, "de queso fresco batido", ["queso-fresco"]), u(1, "cucharadita", "cucharaditas", "de semillas de chía", ["chia"]), t("unos pocos", "pistachos o cacahuetes", ["frutos-secos", "cacahuetes"])],
    steps: [
      { title: "Bate", text: "Los arándanos sin descongelar con el plátano y el queso, a golpes cortos para que no se derrita.", done: "Se come con cuchara, no se bebe." },
      { title: "Sirve", text: "Con la chía y los frutos secos." },
    ],
  }),
  buildRecipe({
    slug: "manzana-dip-cacahuete",
    name: "Manzana con crema dulce de cacahuete",
    summary: "Gajos fríos para mojar en una crema que se hace en un minuto.",
    image: "/images/recipes/manzana-dip-cacahuete.webp",
    imageAlt: "Gajos de manzana alrededor de un cuenco de crema de cacahuete con canela",
    origin, lastUpdated, flavorType: sweet, mealTypes: ["merienda"], tags: ["rápida", "sin cocinar", "con fruta"], keywords: ["dip", "snack"],
    minutes: { prep: 5, cook: 0 }, difficulty: "muy-facil", tools: ["Cuenco"],
    ingredients: [u(1, "manzana", "manzanas", "en gajos", ["manzana"]), freshCheese(4), u(1, "cucharada", "cucharadas", "de cacahuete en polvo", ["cacahuetes"], { notes: "O una cucharadita de crema de cacahuete." }), cinnamon],
    steps: [{ title: "Mezcla y moja", text: "Bate el queso con el cacahuete y la canela, y sírvelo con los gajos de manzana." }],
  }),
  buildRecipe({
    slug: "crepe-avena-manzana-queso",
    name: "Crepe de avena con manzana caramelizada",
    summary: "Fina, enrollada y rellena de manzana dorada y queso fresco.",
    image: "/images/recipes/crepe-avena-manzana-queso.webp",
    imageAlt: "Dos crepes enrolladas, rellenas de queso fresco y manzana caramelizada",
    origin, lastUpdated, flavorType: sweet, mealTypes: treat, tags: ["sartén", "rápida", "con fruta"], keywords: ["crêpe", "filloa"],
    minutes: { prep: 5, cook: 10 }, tools: ["Sartén antiadherente", "Bol", "Varilla"],
    ingredients: [eggs(1), oats(25), ml(60, "de leche"), u(0.5, "manzana", "manzanas", "en láminas", ["manzana"]), t("una cucharadita", "de mantequilla"), cinnamon, freshCheese(3)],
    steps: [
      { title: "Haz la masa", text: "Bate el huevo con la avena y la leche hasta que quede líquida, y déjala descansar mientras haces la manzana." },
      { title: "Dora la manzana", text: "Con la mantequilla y la canela, sin mover mucho.", minutes: 5 },
      { title: "Haz las crepes", text: "Dos crepes finas, girando la sartén para extender la masa.", minutes: 4, done: "El borde se levanta solo." },
      { title: "Rellena", text: "Con el queso y la manzana, y enrolla." },
    ],
  }),
  buildRecipe({
    slug: "churros-chocolate-air-fryer",
    name: "Churros con chocolate espeso",
    summary: "Para dar salida a los churros del congelador un domingo. Sin freír.",
    image: "/images/recipes/churros-chocolate-air-fryer.webp",
    imageAlt: "Churros dorados con una taza de chocolate espeso",
    origin, lastUpdated, flavorType: sweet, mealTypes: both, tags: ["air fryer", "rápida"], keywords: ["chocolate a la taza", "domingo"],
    minutes: { prep: 3, cook: 10 }, difficulty: "muy-facil", tools: ["Air fryer", "Cazo", "Varilla"],
    ingredients: [t("una ración", "de churros congelados"), ml(150, "de leche"), cocoa(1), darkChocolate(1), u(1, "cucharadita", "cucharaditas", "de harina de avena, para espesar", ["avena"]), sweetener],
    steps: [
      { title: "Haz los churros", text: "Directos del congelador, a 200 °C y sin amontonar.", minutes: 10, done: "Están dorados y crujientes. Si el paquete da tiempos para air fryer, manda el paquete." },
      { title: "Haz el chocolate", text: "Deshaz la avena y el cacao en un poco de leche fría. Añade el resto y el chocolate, y remueve a fuego medio hasta que espese.", minutes: 5 },
    ],
    notes: [complete("un bol pequeño de queso fresco batido con fruta.")],
  }),
  buildRecipe({
    slug: "corteza-helada-arandanos",
    name: "Corteza helada de queso fresco y arándanos",
    summary: "Se extiende, se congela y se parte a trozos. Siempre hay algo rico en el congelador.",
    image: "/images/recipes/corteza-helada-arandanos.webp",
    imageAlt: "Trozos de corteza helada de queso fresco con arándanos, pistachos y chocolate negro",
    origin, lastUpdated, flavorType: sweet, mealTypes: ["merienda", "postre"], servings: batch, tags: ["sin cocinar", "con fruta", "preparar con antelación"], keywords: ["yogurt bark", "helado"],
    minutes: { prep: 8, cook: 0, wait: 180 }, difficulty: "muy-facil", tools: ["Bandeja", "Papel de horno"],
    ingredients: [g(300, "de queso fresco batido", ["queso-fresco"]), vanilla, sweetener, blueberries, g(20, "de pistachos troceados", ["frutos-secos"]), darkChocolate(1)],
    steps: [
      { title: "Extiende", text: "Mezcla el queso con la vainilla y extiéndelo sobre el papel, con un dedo de grosor. Reparte lo demás." },
      { title: "Congela", text: "Al menos 3 horas, y pártelo con las manos." },
    ],
    notes: ["Se derrite rápido: saca solo lo que vayas a comer."],
  }),

  // Dulces de horno
  buildRecipe({
    slug: "banana-bread-horno",
    name: "Banana bread al horno",
    summary: "El de fin de semana: huele a casa y deja desayunos para varios días.",
    image: "/images/recipes/banana-bread-horno.webp",
    imageAlt: "Banana bread sobre una tabla, con dos rebanadas cortadas con chocolate y pistachos",
    origin, lastUpdated, flavorType: sweet, mealTypes: treat, servings: slices(8), tags: ["horno", "con fruta", "preparar con antelación"], keywords: ["pan de plátano", "bizcocho"],
    minutes: { prep: 12, cook: 45, wait: 30 }, tools: ["Molde alargado de unos 20 cm", "Bol", "Varilla", "Horno"],
    ingredients: [u(3, "plátano muy maduro", "plátanos muy maduros", "", ["platano"]), eggs(2), oats(180), freshCheese(3), u(2, "cucharada", "cucharadas", "de aceite suave", ["aceite"]), t("1 cucharadita", "de bicarbonato"), t("1 cucharadita", "de canela de Ceilán"), vanilla, g(40, "de pistachos troceados", ["frutos-secos"]), darkChocolate(2)],
    steps: [
      { title: "Prepara", text: "Calienta el horno a 170 °C y forra el molde con papel." },
      { title: "Haz la masa", text: "Aplasta los plátanos y bátelos con los huevos, el queso, el aceite y la vainilla. Añade lo seco y, al final, pistachos y chocolate." },
      { title: "Hornea", text: "En la parte central. Si se dora demasiado, tápalo con papel de aluminio.", minutes: 45, done: "El palillo sale limpio o con alguna miga húmeda, sin masa." },
      { title: "Enfría", text: "Espera al menos media hora antes de cortarlo, o se desmigará." },
    ],
    notes: ["En la nevera aguanta unos 3 días. En rebanadas, congelado, y directo a la tostadora.", complete("cottage o queso fresco batido sobre la rebanada tostada.")],
  }),
  buildRecipe({
    slug: "carrot-cake-horno",
    name: "Carrot cake con crema de queso",
    summary: "Zanahoria, canela y jengibre, con cobertura de cottage batido.",
    image: "/images/recipes/carrot-cake-horno.webp",
    imageAlt: "Carrot cake con cobertura de queso y pistachos, al que le falta una porción",
    origin, lastUpdated, flavorType: sweet, mealTypes: treat, servings: slices(8), tags: ["horno", "preparar con antelación"], keywords: ["tarta de zanahoria", "bizcocho"],
    minutes: { prep: 20, cook: 35, wait: 45 }, difficulty: "media", tools: ["Molde redondo de unos 18 cm", "Rallador", "Batidora", "Horno"],
    ingredients: [g(220, "de zanahoria rallada fina", ["zanahoria"]), eggs(3), oats(160), ml(50, "de aceite suave", ["aceite"]), t("1 cucharadita", "de bicarbonato"), freshCheese(2), t("2 cucharaditas", "de canela de Ceilán"), t("una pizca", "de jengibre y nuez moscada"), u(1, "manzana", "manzanas", "rallada", ["manzana"], { notes: "Endulza y da jugo." }), sweetener, g(200, "de queso cottage para la cobertura", ["cottage"]), g(30, "de pistachos", ["frutos-secos"])],
    steps: [
      { title: "Haz la masa", text: "Calienta el horno a 175 °C. Bate los huevos con el aceite y el queso, añade zanahoria y manzana, y después todo lo seco." },
      { title: "Hornea", text: "En el molde forrado.", minutes: 35, done: "Está firme en el centro y el palillo sale sin masa." },
      { title: "Enfría", text: "Del todo, o la cobertura se derretirá." },
      { title: "Cubre", text: "Tritura el cottage con vainilla hasta que quede liso, extiéndelo y termina con los pistachos." },
    ],
    notes: ["Con la cobertura puesta, siempre en la nevera, unos 3 días.", "¿Con prisa? Tienes la versión de microondas."],
  }),
  buildRecipe({
    slug: "brownie-lentejas",
    name: "Brownie de lentejas y chocolate",
    summary: "Con tu bote de lentejas. No se notan: solo queda húmedo e intenso.",
    image: "/images/recipes/brownie-lentejas.webp",
    imageAlt: "Cuadrados de brownie de chocolate apilados en un plato",
    origin, lastUpdated, flavorType: sweet, mealTypes: treat, servings: slices(9), tags: ["horno", "preparar con antelación"], keywords: ["legumbre", "chocolate"],
    minutes: { prep: 12, cook: 24, wait: 30 }, tools: ["Batidora", "Molde cuadrado de unos 18 cm", "Horno"],
    ingredients: [g(240, "de lentejas cocidas, muy bien enjuagadas y escurridas", ["lentejas"]), eggs(2), u(1, "plátano maduro", "plátanos maduros", "", ["platano"]), cocoa(3), u(2, "cucharada", "cucharadas", "de crema de cacahuete", ["cacahuetes"]), oats(30), t("1/2 cucharadita", "de bicarbonato"), vanilla, darkChocolate(3), sweetener],
    steps: [
      { title: "Tritura", text: "Calienta el horno a 175 °C. Tritura todo menos el chocolate hasta que quede muy fino, y añádelo picado." },
      { title: "Hornea", text: "En el molde forrado.", minutes: 24, done: "El borde está firme y el centro, blando pero cuajado." },
      { title: "Enfría", text: "Media hora como mínimo: al enfriarse coge textura de brownie." },
    ],
  }),
  buildRecipe({
    slug: "scones-avena-arandanos",
    name: "Scones de avena y arándanos",
    summary: "Panecillos ingleses, rústicos y con forma de triángulo. Piden té al lado.",
    image: "/images/recipes/scones-avena-arandanos.webp",
    imageAlt: "Scones triangulares con arándanos, uno abierto y untado con cottage",
    origin, lastUpdated, flavorType: sweet, mealTypes: both, servings: batch, tags: ["horno", "air fryer", "con fruta"], keywords: ["bollitos", "té"],
    minutes: { prep: 12, cook: 18, wait: 10 }, tools: ["Bol", "Bandeja o papel de horno", "Horno o air fryer"],
    ingredients: [oats(150), g(30, "de mantequilla fría en dados"), g(80, "de queso fresco batido", ["queso-fresco"]), eggs(1), t("1/2 cucharadita", "de bicarbonato"), blueberries, sweetener],
    steps: [
      { title: "Haz la masa", text: "Pellizca la avena con el bicarbonato y la mantequilla hasta tener arena. Añade el huevo y el queso, y al final los arándanos." },
      { title: "Forma", text: "Con las manos húmedas, haz un disco grueso y córtalo en 6 triángulos. Si está pegajosa, déjala reposar 5 minutos." },
      { title: "Hornea", text: "A 190 °C en el horno, o a 170 °C en la air fryer, donde tardan menos.", minutes: 18, done: "Están dorados y firmes por debajo." },
    ],
    notes: [complete("queso cottage o queso fresco batido, abiertos por la mitad.")],
  }),
  buildRecipe({
    slug: "galletas-cacahuete-tres-ingredientes",
    name: "Galletas de cacahuete de tres ingredientes",
    summary: "Crema de cacahuete, huevo y avena. De bol a boca en un cuarto de hora.",
    image: "/images/recipes/galletas-cacahuete-tres-ingredientes.webp",
    imageAlt: "Galletas de cacahuete con la marca de un tenedor, una partida",
    origin, lastUpdated, flavorType: sweet, mealTypes: ["merienda", "postre"], servings: batch, tags: ["horno", "air fryer", "rápida", "preparar con antelación"], keywords: ["cookies", "peanut butter"],
    minutes: { prep: 5, cook: 10 }, difficulty: "muy-facil", tools: ["Bol", "Papel de horno", "Horno o air fryer"],
    ingredients: [g(100, "de crema de cacahuete", ["cacahuetes"]), eggs(1), oats(30), sweetener, t("una pizca", "de sal")],
    steps: [
      { title: "Mezcla", text: "Todo junto hasta formar una bola. Haz 8 bolitas y aplástalas con un tenedor." },
      { title: "Hornea", text: "A 180 °C en el horno ya caliente, o a 165 °C en la air fryer.", minutes: 10, done: "Los bordes están dorados. Se endurecen al enfriarse." },
    ],
    notes: [complete("una pieza de fruta y un chai latte.")],
  }),
  buildRecipe({
    slug: "tarta-rustica-manzana",
    name: "Tarta rústica de manzana",
    summary: "Sin molde y sin que tenga que quedar bonita: se doblan los bordes y al horno.",
    image: "/images/recipes/tarta-rustica-manzana.webp",
    imageAlt: "Tarta rústica de manzana con los bordes doblados y pistachos, con una porción cortada",
    origin, lastUpdated, flavorType: sweet, mealTypes: ["merienda", "postre"], servings: slices(6), tags: ["horno", "con fruta"], keywords: ["galette", "apple pie"],
    minutes: { prep: 20, cook: 35, wait: 15 }, difficulty: "media", tools: ["Bol", "Rodillo o botella", "Papel de horno", "Horno"],
    ingredients: [oats(150), g(50, "de mantequilla fría en dados"), eggs(1), u(2, "manzana", "manzanas", "en láminas finas", ["manzana"]), t("1 cucharadita", "de canela de Ceilán"), t("una pizca", "de vainilla molida"), sweetener, pistachios],
    steps: [
      { title: "Haz la masa", text: "Pellizca la avena con la mantequilla, añade el huevo y amasa lo justo. Si se desmiga, una cucharadita de agua fría." },
      { title: "Estira", text: "Entre dos papeles de horno: la avena no liga como el trigo y se rompe con facilidad. Si pasa, parchea con los dedos." },
      { title: "Monta", text: "Pon la manzana con canela en el centro y dobla los bordes ayudándote con el papel." },
      { title: "Hornea", text: "A 180 °C, y deja que se temple antes de cortar.", minutes: 35, done: "El borde está dorado y la manzana, tierna." },
    ],
    notes: [complete("queso fresco batido con vainilla.")],
  }),

  // Salados rápidos
  buildRecipe({
    slug: "pan-expres-microondas",
    name: "Panecillo exprés de avena",
    summary: "Pan en el microondas en tres minutos, y a la sartén para que cruja.",
    image: "/images/recipes/pan-expres-microondas.webp",
    imageAlt: "Panecillo de avena abierto con queso cottage y rodajas de tomate",
    origin, lastUpdated, mealTypes: both, tags: ["microondas", "rápida", "vegetariana", "personalizable"], keywords: ["pan rápido", "bocadillo"],
    minutes: { prep: 6, cook: 5 }, difficulty: "muy-facil", tools: [...mugTools, "Sartén o tostadora"],
    ingredients: [eggs(1), oats(35), freshCheese(2), pinchSoda, salt, cottage(2), t("unas rodajas", "de tomate", ["tomate"]), oil],
    steps: [
      { title: "Mezcla", text: "Bate el huevo con el queso fresco. Añade la avena, la sal y el bicarbonato." },
      mugStep(3, "Está firme y se despega de las paredes."),
      { title: "Tuesta", text: "Ábrelo por la mitad y dóralo en la sartén.", minutes: 2 },
      { title: "Rellena", text: "Con el cottage, el tomate y un hilo de aceite, o con lo que haya." },
    ],
  }),
  buildRecipe({
    slug: "huevos-tomate-espinaca-desayuno",
    name: "Huevos en salsa de tomate y espinaca",
    summary: "Una shakshuka suave, sin picante, para mojar pan.",
    image: "/images/recipes/huevos-tomate-espinaca-desayuno.webp",
    imageAlt: "Dos huevos en salsa de tomate con espinaca en una sartén, con pan de centeno",
    origin, lastUpdated, mealTypes: ["desayuno", "merienda", "cena"], tags: ["sartén", "rápida", "con verduras", "vegetariana", "un solo recipiente"], keywords: ["shakshuka", "brunch"],
    minutes: { prep: 3, cook: 12 }, tools: ["Sartén pequeña con tapa"],
    ingredients: [eggs(2), g(150, "de tomate triturado", ["tomate"]), u(1, "puñado", "puñados", "de espinaca fresca", ["espinaca"]), t("una pizca", "de comino y pimentón dulce"), oil, salt, rye(1)],
    steps: [
      { title: "Haz la salsa", text: "Cuece el tomate con las especias y un poco de aceite, y añade la espinaca.", minutes: 7 },
      { title: "Cuaja los huevos", text: "Haz dos huecos, casca los huevos dentro y tapa.", minutes: 5, done: "La clara está blanca y la yema, a tu gusto." },
      { title: "Sirve", text: "En la misma sartén, con el pan tostado." },
    ],
  }),
  buildRecipe({
    slug: "sandwich-centeno-pollo-manzana",
    name: "Sándwich caliente de pollo, manzana y mozzarella",
    summary: "Con el pollo que ya tienes desmenuzado. Crujiente, fundido y un punto dulce.",
    image: "/images/recipes/sandwich-centeno-pollo-manzana.webp",
    imageAlt: "Sándwich de centeno partido, con pollo, mozzarella fundida, manzana y espinaca",
    origin, lastUpdated, mealTypes: both, tags: ["sartén", "rápida", "con fruta"], keywords: ["bikini", "mixto", "tostado"],
    minutes: { prep: 4, cook: 6 }, difficulty: "muy-facil", tools: ["Sartén"],
    ingredients: [rye(2), g(50, "de pollo cocido y desmenuzado", ["pollo"]), g(30, "de mozzarella", ["mozzarella"]), t("unas láminas finas", "de manzana", ["manzana"]), t("unas hojas", "de espinaca", ["espinaca"]), oil],
    steps: [
      { title: "Monta", text: "Mozzarella en las dos caras, para que haga de pegamento, y en medio pollo, manzana y espinaca." },
      { title: "Dora", text: "A fuego medio, aplastándolo con una espátula y dándole la vuelta.", minutes: 6, done: "El pan cruje y el queso se ha fundido." },
    ],
  }),
  buildRecipe({
    slug: "tostada-pate-edamame",
    name: "Tostada con crema de edamame",
    summary: "Una crema verde tipo hummus, sin garbanzos ni ajo.",
    image: "/images/recipes/tostada-pate-edamame.webp",
    imageAlt: "Tostada de centeno con crema verde de edamame, sésamo y aceite",
    origin, lastUpdated, mealTypes: both, tags: ["rápida", "con salsa", "vegetariana"], keywords: ["hummus", "dip", "paté vegetal"],
    minutes: { prep: 6, cook: 5 }, tools: ["Batidora", "Cazo", "Tostadora"],
    ingredients: [g(100, "de edamame desgranado", ["edamame"]), freshCheese(1), u(1, "cucharada", "cucharadas", "de aceite de oliva virgen extra", ["aceite"]), t("un poco", "de comino y cilantro"), salt, u(1, "cucharadita", "cucharaditas", "de sésamo", ["sesamo"]), rye(1)],
    steps: [
      { title: "Cuece el edamame", text: "En agua hirviendo, y escúrrelo guardando un poco del agua.", minutes: 5 },
      { title: "Tritura", text: "Con el queso, el aceite, las especias y un chorrito de agua, hasta que quede cremoso." },
      { title: "Unta", text: "Sobre el pan tostado, con el sésamo por encima." },
    ],
    notes: ["También sirve para mojar palitos de zanahoria. En la nevera, un par de días."],
  }),
  buildRecipe({
    slug: "edamame-salteado-sesamo",
    name: "Edamame salteado con sésamo",
    summary: "El picoteo de japonés, en cinco minutos y directo del congelador.",
    image: "/images/recipes/edamame-salteado-sesamo.webp",
    imageAlt: "Cuenco de edamame salteado con semillas de sésamo",
    origin, lastUpdated, mealTypes: ["merienda"], tags: ["sartén", "rápida", "vegetariana"], keywords: ["snack", "aperitivo"],
    minutes: { prep: 1, cook: 7 }, difficulty: "muy-facil", tools: ["Sartén"],
    ingredients: [g(150, "de edamame", ["edamame"]), t("un chorrito", "de salsa de soja sin gluten"), u(1, "cucharadita", "cucharaditas", "de sésamo", ["sesamo"]), t("una pizca", "de jengibre molido"), oil],
    steps: [
      { title: "Saltea", text: "El edamame con un poco de aceite y una cucharada de agua, a fuego fuerte.", minutes: 6, done: "Está tierno y con algún punto tostado." },
      { title: "Aliña", text: "Con la soja, el jengibre y el sésamo, medio minuto más." },
    ],
    notes: [complete("una pieza de fruta o media tostada.")],
  }),
  buildRecipe({
    slug: "tortilla-enrollada-puerro",
    name: "Rollito de tortilla con puerro y mozzarella",
    summary: "Tortilla fina, rellena y enrollada. También se come fría.",
    image: "/images/recipes/tortilla-enrollada-puerro.webp",
    imageAlt: "Rollito de tortilla cortado en dos, con puerro y mozzarella fundida",
    origin, lastUpdated, mealTypes: ["desayuno", "merienda", "cena"], tags: ["sartén", "rápida", "con verduras", "vegetariana"], keywords: ["omelette", "wrap de huevo"],
    minutes: { prep: 4, cook: 10 }, tools: ["Sartén antiadherente"],
    ingredients: [eggs(2), u(0.5, "puerro", "puerros", "en rodajas finas", ["puerro"]), g(30, "de mozzarella", ["mozzarella"]), t("un poco", "de perejil"), oil, salt],
    steps: [
      { title: "Pocha el puerro", text: "Con una cucharada de agua y tapado va más rápido. Resérvalo.", minutes: 6 },
      { title: "Cuaja la tortilla", text: "Extiende el huevo en capa fina y pon encima el puerro y la mozzarella.", minutes: 3, done: "El huevo está cuajado por arriba." },
      { title: "Enrolla", text: "Fuera del fuego, y corta en dos." },
    ],
    notes: [complete("una rebanada de pan de centeno.")],
  }),
  buildRecipe({
    slug: "patata-microondas-cottage",
    name: "Patata al micro con cottage y topping",
    summary: "Caliente, saciante y hecha sola mientras preparas el té.",
    image: "/images/recipes/patata-microondas-cottage.webp",
    imageAlt: "Patata abierta rellena de queso cottage, con eneldo y topping de tomate seco",
    origin, lastUpdated, mealTypes: ["merienda", "cena"], tags: ["microondas", "rápida", "vegetariana"], keywords: ["jacket potato", "patata rellena"],
    minutes: { prep: 3, cook: 9 }, difficulty: "muy-facil", tools: ["Microondas", "Plato"],
    ingredients: [u(1, "patata mediana", "patatas medianas", "", ["patata"]), cottage(3), t("un poco", "de eneldo o perejil"), topping, oil, salt],
    steps: [
      { title: "Cocina la patata", text: "Lávala, pínchala varias veces y cocínala a potencia alta. Dale la vuelta a la mitad.", minutes: 9, done: "El cuchillo entra sin resistencia.", warning: "Pínchala siempre: si no, puede reventar." },
      { title: "Rellena", text: "Ábrela, chafa el interior con aceite y sal, y pon el cottage, las hierbas y el topping." },
    ],
  }),
  buildRecipe({
    slug: "rollitos-calabacin-cottage",
    name: "Rollitos de calabacín con cottage y pollo",
    summary: "Láminas a la plancha enrolladas con un relleno fresco.",
    image: "/images/recipes/rollitos-calabacin-cottage.webp",
    imageAlt: "Rollitos de calabacín a la plancha rellenos de cottage y pollo",
    origin, lastUpdated, mealTypes: ["merienda", "cena"], tags: ["sartén", "rápida", "con verduras"], keywords: ["involtini", "picoteo"],
    minutes: { prep: 8, cook: 6 }, tools: ["Pelador", "Sartén o plancha"],
    ingredients: [u(0.5, "calabacín", "calabacines", "en láminas largas", ["calabacin"]), cottage(3), g(40, "de pollo cocido y desmenuzado", ["pollo"]), t("un poco", "de eneldo o albahaca"), t("unos pocos", "pistachos picados", ["frutos-secos"]), oil, salt],
    steps: [
      { title: "Marca el calabacín", text: "Un minuto por lado, en tandas, con la sartén bien caliente.", minutes: 6, done: "Está flexible, sin deshacerse." },
      { title: "Rellena", text: "Mezcla el cottage con el pollo, las hierbas y los pistachos, y enrolla." },
    ],
    notes: [complete("una tostada de centeno o unas crackers de sésamo.")],
  }),
  buildRecipe({
    slug: "arepitas-huevo-revuelto",
    name: "Arepitas de desayuno con huevo revuelto",
    summary: "Pequeñas y finas para que se hagan rápido, con huevo cremoso y queso.",
    image: "/images/recipes/arepitas-huevo-revuelto.webp",
    imageAlt: "Tres arepitas con huevo revuelto y mozzarella, con rodajas de tomate",
    origin, lastUpdated, mealTypes: both, tags: ["sartén", "vegetariana"], keywords: ["maíz", "desayuno colombiano", "desayuno venezolano"],
    minutes: { prep: 7, cook: 12 }, tools: ["Bol", "Sartén antiadherente"],
    ingredients: [g(45, "de harina de maíz precocida", ["tortitas-maiz"]), ml(60, "de agua templada", undefined, { notes: "Añade un poco más si la masa se agrieta." }), salt, eggs(2), g(25, "de mozzarella", ["mozzarella"]), t("unas rodajas", "de tomate o aguacate", ["tomate", "aguacate"], { optional: true }), oil],
    steps: [
      { title: "Haz la masa", text: "Mezcla la harina con el agua y la sal, espera 3 minutos y forma tres discos finos.", minutes: 3 },
      { title: "Dora", text: "Con unas gotas de aceite y a fuego medio.", minutes: 9, done: "Tienen costra por los dos lados y suenan a hueco." },
      { title: "Haz el revuelto", text: "A fuego suave, con la mozzarella al final, y ponlo sobre las arepitas.", minutes: 3, done: "Está cremoso, sin huevo líquido." },
    ],
  }),

  // Salados de horno
  buildRecipe({
    slug: "crackers-avena-sesamo",
    name: "Crackers de avena y sésamo",
    summary: "Finas y crujientes, para mojar en cottage o en crema de edamame.",
    image: "/images/recipes/crackers-avena-sesamo.webp",
    imageAlt: "Crackers de avena con sésamo y chía junto a un cuenco de queso cottage",
    origin, lastUpdated, mealTypes: ["merienda"], servings: batch, tags: ["horno", "vegetariana", "preparar con antelación"], keywords: ["galletas saladas", "picoteo"],
    minutes: { prep: 10, cook: 16, wait: 10 }, tools: ["Bol", "Rodillo o botella", "Papel de horno", "Horno"],
    ingredients: [oats(100), u(2, "cucharada", "cucharadas", "de sésamo", ["sesamo"]), u(1, "cucharada", "cucharadas", "de semillas de chía", ["chia"]), u(2, "cucharada", "cucharadas", "de aceite de oliva virgen extra", ["aceite"]), ml(50, "de agua"), t("un poco", "de orégano y sal")],
    steps: [
      { title: "Amasa", text: "Mezcla todo y espera 5 minutos: la chía hace de pegamento.", minutes: 5 },
      { title: "Estira y corta", text: "Muy fino, entre dos papeles de horno, y marca los cuadrados con un cuchillo." },
      { title: "Hornea", text: "A 180 °C. Los de los bordes se hacen antes: ve sacándolos.", minutes: 16, done: "Están dorados. Crujen al enfriarse." },
    ],
    notes: ["Guárdalas en un bote bien cerrado.", complete("cottage, crema de edamame o un huevo cocido.")],
  }),
  buildRecipe({
    slug: "bizcocho-salado-puerro-zanahoria",
    name: "Bizcocho salado de puerro y zanahoria",
    summary: "Un pastel de verduras en rebanadas, para tener desayunos salados resueltos.",
    image: "/images/recipes/bizcocho-salado-puerro-zanahoria.webp",
    imageAlt: "Bizcocho salado con zanahoria, puerro y mozzarella, con dos rebanadas cortadas",
    origin, lastUpdated, mealTypes: ["desayuno", "merienda", "cena"], servings: slices(8), tags: ["horno", "con verduras", "vegetariana", "preparar con antelación"], keywords: ["plum cake salado", "cake salé"],
    minutes: { prep: 18, cook: 42, wait: 20 }, difficulty: "media", tools: ["Molde alargado de unos 20 cm", "Sartén", "Rallador", "Horno"],
    ingredients: [u(1, "puerro", "puerros", "en rodajas finas", ["puerro"]), u(2, "zanahoria", "zanahorias", "ralladas", ["zanahoria"]), eggs(3), oats(130), g(40, "de harina de garbanzo", ["harina-garbanzo"]), g(125, "de queso fresco batido", ["queso-fresco"]), g(80, "de mozzarella", ["mozzarella"]), ml(40, "de aceite de oliva virgen extra", ["aceite"]), t("1 cucharadita", "de bicarbonato"), t("un poco", "de tomillo y cúrcuma"), salt],
    steps: [
      { title: "Pocha la verdura", text: "Calienta el horno a 175 °C. Haz el puerro y la zanahoria hasta que pierdan el agua.", minutes: 8 },
      { title: "Haz la masa", text: "Bate huevos, queso y aceite. Añade las harinas, las especias y el bicarbonato, y después la verdura y la mozzarella." },
      { title: "Hornea", text: "En el molde forrado.", minutes: 42, done: "Está dorado y el palillo sale sin masa; si sale con queso, no pasa nada." },
      { title: "Enfría", text: "Unos 20 minutos antes de cortar." },
    ],
    notes: ["En la nevera, unos 3 días. Congelado en rebanadas, va directo a la tostadora o a la air fryer."],
  }),
];
