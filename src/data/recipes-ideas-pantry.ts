import { buildRecipe, chooseProtein, chooseVegetables, g, ml, oil, salt, t, u } from "@/data/build-recipe";
import type { Recipe } from "@/types/recipe";

// Ideas pensadas con la despensa de Carlota: fideos de arroz, ñoquis, patata y boniato por
// delante; pollo o cerdo ya desmenuzado para comer, soja texturizada para cenar.
const lastUpdated = "2026-12-22";
const origin = "idea";

const soySauce = t("un chorro", "de salsa de soja sin gluten");
const leek = u(0.5, "puerro", "puerros", "en rodajas finas", ["puerro"]);
const carrot = u(1, "zanahoria", "zanahorias", "", ["zanahoria"]);
const spinach = u(1, "puñado", "puñados", "de espinaca fresca", ["espinaca"]);
const zucchini = u(0.5, "calabacín", "calabacines", "", ["calabacin"]);
const sesame = t("un poco", "de sésamo", ["sesamo"]);
const thickSoy = g(30, "de soja texturizada gruesa (peso en seco)", ["soja-texturizada"]);
const fineSoy = g(30, "de soja texturizada fina (peso en seco)", ["soja-texturizada"]);
const brothCube = u(1, "cubito", "cubitos", "de caldo concentrado");
const hydrate = { title: "Hidrata la soja", text: "Cúbrela con agua caliente y el cubito de caldo, y escúrrela bien. Guarda un poco del líquido.", minutes: 10 };
const shredded = {
  title: "Escoge la carne", instruction: "La que tengas ya cocida y desmenuzada.", pick: "one" as const,
  options: [g(90, "de pollo cocido y desmenuzado", ["pollo"]), g(90, "de cerdo cocido y desmenuzado", ["cerdo"])],
};

export const pantryIdeas: Recipe[] = [
  buildRecipe({
    slug: "noquis-bolonesa-soja",
    name: "Ñoquis con boloñesa de soja y puerro",
    summary: "Soja fina hecha a fuego lento con tomate, zanahoria y puerro, hasta que se agarra a cada ñoqui.",
    image: "/images/recipes/noquis-bolonesa-soja.webp",
    imageAlt: "Ñoquis con boloñesa de soja, mozzarella fundida y orégano en un plato hondo",
    origin, lastUpdated, mealTypes: ["cena"], tags: ["sartén", "soja texturizada", "con verduras", "con salsa"], keywords: ["ragú", "gnocchi"],
    minutes: { prep: 10, cook: 25 }, tools: ["Sartén honda"],
    ingredients: [g(180, "de ñoquis", ["noquis"]), fineSoy, brothCube, g(150, "de tomate triturado", ["tomate"]), leek, carrot, t("un poco", "de orégano y albahaca"), t("un poco", "de mozzarella", ["mozzarella"], { optional: true }), oil, salt],
    steps: [
      hydrate,
      { title: "Haz el sofrito", text: "Pica muy pequeños el puerro y la zanahoria y póchalos sin prisa.", minutes: 8 },
      { title: "Cuece la boloñesa", text: "Dora la soja con el sofrito, añade el tomate, las hierbas y un poco del líquido reservado.", minutes: 12, done: "La salsa está espesa y brillante, no aguada." },
      { title: "Añade los ñoquis", text: "Mézclalos ya cocidos con la salsa y deja un minuto más. Termina con mozzarella si quieres." },
    ],
  }),
  buildRecipe({
    slug: "fideos-arroz-soja-jengibre",
    name: "Fideos de arroz con soja gruesa y jengibre",
    summary: "Tus fideos de mediodía en versión cena: soja bien tostada, puerro y jengibre.",
    image: "/images/recipes/fideos-arroz-soja-jengibre.webp",
    imageAlt: "Fideos de arroz con soja gruesa, cintas de zanahoria y calabacín, puerro y sésamo",
    origin, lastUpdated, mealTypes: ["cena"], tags: ["sartén", "rápida", "soja texturizada", "con verduras"], keywords: ["noodles", "wok"],
    minutes: { prep: 12, cook: 12 }, tools: ["Sartén amplia", "Pelador"],
    ingredients: [g(70, "de fideos de arroz", ["fideos-arroz"]), thickSoy, brothCube, leek, carrot, zucchini, t("una pizca", "de jengibre molido"), soySauce, sesame, oil],
    steps: [
      hydrate,
      { title: "Tuesta la soja", text: "Con la sartén muy caliente y poco aceite, sin moverla demasiado.", minutes: 5, done: "Tiene los bordes dorados y crujientes." },
      { title: "Saltea la verdura", text: "Primero el puerro y después la zanahoria y el calabacín en tiras. Añade el jengibre.", minutes: 5 },
      { title: "Mezcla", text: "Incorpora los fideos ya hidratados y la salsa de soja, y termina con el sésamo." },
    ],
  }),
  buildRecipe({
    slug: "patatas-soja-pimenton",
    name: "Patatas con soja al pimentón y huevo",
    summary: "Soja gruesa adobada con pimentón dulce y orégano, patata dorada y un huevo para mojar.",
    image: "/images/recipes/patatas-soja-pimenton.webp",
    imageAlt: "Dados de patata con soja al pimentón, pimiento y puerro, y un huevo a la plancha encima",
    origin, lastUpdated, mealTypes: ["cena"], tags: ["sartén", "air fryer", "soja texturizada", "con verduras"], keywords: ["picadillo", "adobo"],
    minutes: { prep: 15, cook: 22 }, tools: ["Sartén", "Air fryer (opcional)"],
    ingredients: [g(200, "de patata en dados pequeños", ["patata"]), thickSoy, brothCube, g(60, "de pimiento troceado", ["pimiento"]), leek, u(1, "huevo", "huevos", "", ["huevo"]), t("1 cucharadita", "de pimentón dulce"), t("un poco", "de orégano"), oil, salt],
    steps: [
      { title: "Haz la patata", text: "En air fryer a 190 °C o tapada en la sartén, removiendo de vez en cuando.", minutes: 18, done: "Está dorada por fuera y tierna por dentro." },
      { ...hydrate, text: "Mientras, cúbrela con agua caliente y el cubito de caldo. Escúrrela y mézclala con pimentón, orégano y un poco de aceite." },
      { title: "Saltea", text: "Pocha el puerro y el pimiento, añade la soja y dórala a fuego medio para que el pimentón no se queme.", minutes: 8 },
      { title: "Junta y corona", text: "Mezcla con la patata y sirve con un huevo a la plancha encima." },
    ],
  }),
  buildRecipe({
    slug: "hamburguesas-soja-boniato",
    name: "Hamburguesitas de soja con gajos de boniato",
    summary: "Primas de tus bolitas, pero planas y a la sartén, con boniato asado y salsa de eneldo.",
    image: "/images/recipes/hamburguesas-soja-boniato.webp",
    imageAlt: "Tres hamburguesitas de soja y zanahoria con gajos de boniato y salsa de eneldo",
    origin, lastUpdated, mealTypes: ["cena"], tags: ["sartén", "air fryer", "soja texturizada", "con verduras", "con salsa"], keywords: ["burger", "vegetal"],
    minutes: { prep: 20, cook: 25 }, difficulty: "media", tools: ["Bol", "Sartén", "Air fryer u horno"],
    ingredients: [fineSoy, brothCube, u(1, "huevo", "huevos", "", ["huevo"]), u(1, "cucharada", "cucharadas", "de harina de avena", ["avena"], { notes: "Añade un poco más si la masa no se sostiene." }), u(0.5, "zanahoria", "zanahorias", "rallada", ["zanahoria"]), g(180, "de boniato en gajos", ["boniato"]), u(2, "cucharada", "cucharadas", "de queso fresco batido", ["queso-fresco"]), t("un poco", "de eneldo"), oil, salt],
    steps: [
      { title: "Asa el boniato", text: "A 200 °C con un poco de aceite, dándole la vuelta a la mitad.", minutes: 22 },
      { ...hydrate, text: "Cúbrela con agua caliente y el cubito de caldo, y escúrrela apretando mucho: si queda agua, se rompen." },
      { title: "Forma las hamburguesas", text: "Mezcla soja, huevo, avena, zanahoria y especias. Deja reposar 5 minutos y haz discos pequeños.", minutes: 5 },
      { title: "Dóralas", text: "A fuego medio, unos 4 minutos por lado, moviéndolas solo una vez.", minutes: 8, done: "Están firmes y el huevo ha cuajado por dentro." },
      { title: "Sirve", text: "Con el boniato y el queso fresco batido mezclado con eneldo y sal." },
    ],
  }),
  buildRecipe({
    slug: "pizza-base-patata",
    name: "Pizza con base de patata",
    summary: "Láminas de patata que se pegan entre sí y quedan doradas, con tomate, mozzarella y lo que haya.",
    image: "/images/recipes/pizza-base-patata.webp",
    imageAlt: "Pizza con base de láminas de patata, pollo, espinaca, puerro y mozzarella gratinada",
    origin, lastUpdated, tags: ["sartén", "horno", "con verduras", "personalizable"], keywords: ["masa de patata", "sin harina"],
    minutes: { prep: 15, cook: 30 }, difficulty: "media", tools: ["Mandolina o cuchillo", "Sartén apta para horno o bandeja"],
    ingredients: [g(220, "de patata en láminas muy finas", ["patata"]), u(1, "huevo", "huevos", "batido", ["huevo"]), g(60, "de tomate triturado", ["tomate"]), g(50, "de mozzarella", ["mozzarella"]), t("un poco", "de orégano"), oil, salt],
    choices: [chooseProtein("soja", "pollo", "ternera", "cerdo"), chooseVegetables("puerro", "calabacin", "espinaca", "pimiento")],
    steps: [
      { title: "Haz la base", text: "Mezcla la patata con el huevo y sal, extiéndela en una capa fina y hornéala a 200 °C.", minutes: 20, done: "Los bordes están dorados y la patata tierna." },
      { title: "Prepara lo de encima", text: "Mientras, saltea la verdura con la proteína hasta que esté hecha y no quede agua.", minutes: 8 },
      { title: "Monta y gratina", text: "Extiende el tomate, reparte lo salteado, cubre con mozzarella y orégano y vuelve al horno.", minutes: 8 },
    ],
  }),
  buildRecipe({
    slug: "tortita-garbanzo-calabacin",
    name: "Tortita de harina de garbanzo con calabacín y puerro",
    summary: "Como una tortilla fina y crujiente, sin necesidad de huevo, con la verdura dentro.",
    image: "/images/recipes/tortita-garbanzo-calabacin.webp",
    imageAlt: "Tortita dorada con calabacín y puerro, cubierta de queso cottage",
    origin, lastUpdated, mealTypes: ["cena"], tags: ["sartén", "con verduras", "vegetariana"], keywords: ["farinata", "socca", "crepe salado"],
    minutes: { prep: 20, cook: 15 }, tools: ["Bol", "Varilla", "Sartén antiadherente"],
    ingredients: [g(60, "de harina de garbanzo", ["harina-garbanzo"]), ml(120, "de agua"), zucchini, leek, t("una pizca", "de cúrcuma y comino"), g(80, "de queso cottage para servir", ["cottage"]), t("un poco", "de topping de verduras", undefined, { optional: true }), oil, salt],
    steps: [
      { title: "Mezcla la masa", text: "Bate la harina con el agua, las especias y sal hasta que no haya grumos. Deja reposar.", minutes: 15 },
      { title: "Pocha la verdura", text: "Haz el puerro y el calabacín en láminas finas hasta que pierdan el agua.", minutes: 7 },
      { title: "Cuaja", text: "Vierte la masa sobre la verdura, en capa fina, y dora por los dos lados.", minutes: 8, done: "Está firme y dorada; no sabe a harina cruda." },
      { title: "Sirve", text: "Pon el cottage y el topping por encima." },
    ],
  }),
  buildRecipe({
    slug: "tortitas-maiz-zanahoria-calabacin",
    name: "Tortitas de maíz dulce, zanahoria y calabacín",
    summary: "Pequeñas, doradas y con granos de maíz dentro. Gastan media nevera.",
    image: "/images/recipes/tortitas-maiz-zanahoria-calabacin.webp",
    imageAlt: "Tortitas doradas de maíz, zanahoria y calabacín con salsa de queso fresco y hierbas",
    origin, lastUpdated, mealTypes: ["cena"], tags: ["sartén", "con verduras", "con salsa", "vegetariana"], keywords: ["buñuelos", "fritters"],
    minutes: { prep: 15, cook: 12 }, tools: ["Rallador", "Bol", "Sartén antiadherente"],
    ingredients: [g(80, "de maíz dulce escurrido", ["maiz"]), zucchini, u(0.5, "zanahoria", "zanahorias", "rallada", ["zanahoria"]), u(1, "huevo", "huevos", "", ["huevo"]), g(35, "de harina de garbanzo", ["harina-garbanzo"]), g(30, "de mozzarella", ["mozzarella"]), u(2, "cucharada", "cucharadas", "de queso fresco batido", ["queso-fresco"], { notes: "Con eneldo o cilantro, para mojar." }), oil, salt],
    steps: [
      { title: "Escurre la verdura", text: "Ralla el calabacín, sálalo, espera 5 minutos y apriétalo bien.", minutes: 5, done: "Ya casi no suelta agua." },
      { title: "Mezcla", text: "Junta todo menos el queso fresco batido, hasta tener una masa espesa." },
      { title: "Dora", text: "A cucharadas en la sartén, aplastándolas, unos 3 minutos por lado y en tandas.", minutes: 6, done: "Están cuajadas y doradas." },
      { title: "Sirve", text: "Acompaña con el queso fresco batido y las hierbas." },
    ],
  }),
  buildRecipe({
    slug: "noquis-crema-puerro",
    name: "Ñoquis cremosos de puerro con carne desmenuzada",
    summary: "El puerro muy pochado y el queso fresco batido hacen una salsa cremosa sin nata.",
    image: "/images/recipes/noquis-crema-puerro.webp",
    imageAlt: "Ñoquis en salsa cremosa de puerro con pollo desmenuzado y espinaca",
    origin, lastUpdated, mealTypes: ["comida"], tags: ["sartén", "rápida", "con verduras", "con salsa"], keywords: ["gnocchi", "cremoso"],
    minutes: { prep: 5, cook: 18 }, tools: ["Sartén amplia"],
    ingredients: [g(180, "de ñoquis", ["noquis"]), u(1, "puerro", "puerros", "en rodajas finas", ["puerro"]), spinach, u(3, "cucharada", "cucharadas", "de queso fresco batido", ["queso-fresco"]), t("una pizca", "de nuez moscada"), oil, salt],
    choices: [shredded],
    steps: [
      { title: "Pocha el puerro", text: "A fuego suave y con paciencia: es lo que da el sabor.", minutes: 12, done: "Está muy blando y dulce, sin quemarse." },
      { title: "Añade el resto", text: "Incorpora los ñoquis cocidos, la carne y la espinaca hasta que esté todo caliente.", minutes: 4 },
      { title: "Haz la crema", text: "Aparta del fuego, espera un minuto y mezcla el queso fresco batido con la nuez moscada.", warning: "Con la sartén al fuego, el queso se corta." },
    ],
  }),
  buildRecipe({
    slug: "noquis-pesto-pistacho",
    name: "Ñoquis con pesto de pistacho y espinaca",
    summary: "Pesto suave, sin ajo, con pistachos, albahaca y espinaca fresca.",
    image: "/images/recipes/noquis-pesto-pistacho.webp",
    imageAlt: "Ñoquis con pesto verde, calabacín, pollo desmenuzado, espinaca y pistachos",
    origin, lastUpdated, mealTypes: ["comida"], tags: ["sartén", "rápida", "con verduras", "con salsa"], keywords: ["gnocchi", "salsa verde"],
    minutes: { prep: 10, cook: 10 }, tools: ["Batidora o picadora", "Sartén"],
    ingredients: [g(180, "de ñoquis", ["noquis"]), g(20, "de pistachos pelados", ["frutos-secos"], { notes: "Si son salados, no añadas más sal." }), u(2, "puñado", "puñados", "de espinaca fresca", ["espinaca"]), t("un poco", "de albahaca"), u(1, "cucharada", "cucharadas", "de aceite de oliva virgen extra", ["aceite"]), zucchini],
    choices: [shredded],
    steps: [
      { title: "Tritura el pesto", text: "Bate la mitad de la espinaca con los pistachos, la albahaca, el aceite y un chorrito de agua.", done: "Queda cremoso, con algún trocito." },
      { title: "Saltea", text: "Dora el calabacín en dados y añade la carne y el resto de la espinaca.", minutes: 7 },
      { title: "Mezcla", text: "Añade los ñoquis cocidos y el pesto, ya fuera del fuego." },
    ],
  }),
  buildRecipe({
    slug: "sarten-boniato-pollo-canela",
    name: "Sartén de boniato y pollo con canela y comino",
    summary: "Boniato dorado, pollo desmenuzado y tu canela casia en un plato salado.",
    image: "/images/recipes/sarten-boniato-pollo-canela.webp",
    imageAlt: "Sartén con boniato dorado, pollo desmenuzado, espinaca, puerro y pistachos",
    origin, lastUpdated, mealTypes: ["comida"], tags: ["sartén", "con verduras", "un solo recipiente"], keywords: ["batata", "marroquí", "especiado"],
    minutes: { prep: 10, cook: 20 }, tools: ["Sartén con tapa"],
    ingredients: [g(200, "de boniato en dados pequeños", ["boniato"]), g(90, "de pollo cocido y desmenuzado", ["pollo"]), leek, spinach, t("una pizca", "de canela casia, comino y cúrcuma"), g(15, "de pistachos troceados", ["frutos-secos"]), oil, salt],
    steps: [
      { title: "Haz el boniato", text: "Tapado, con un chorrito de aceite y otro de agua. Destapa al final para que se dore.", minutes: 14, done: "Está tierno y con los bordes tostados." },
      { title: "Añade puerro y especias", text: "Deja que el puerro se ablande y remueve las especias un minuto.", minutes: 5 },
      { title: "Termina", text: "Incorpora el pollo y la espinaca hasta que se calienten, y reparte los pistachos." },
    ],
  }),
  buildRecipe({
    slug: "cerdo-manzana-boniato",
    name: "Cerdo con manzana, puerro y boniato",
    summary: "La manzana se carameliza un poco y hace de salsa. Dulce y salado en la misma sartén.",
    image: "/images/recipes/cerdo-manzana-boniato.webp",
    imageAlt: "Cerdo desmenuzado con dados de manzana y boniato, puerro y tomillo",
    origin, lastUpdated, mealTypes: ["comida"], tags: ["sartén", "con fruta", "con verduras"], keywords: ["agridulce", "lomo"],
    minutes: { prep: 10, cook: 22 }, tools: ["Sartén amplia"],
    ingredients: [g(90, "de lomo de cerdo cocido y desmenuzado", ["cerdo"]), g(160, "de boniato en dados pequeños", ["boniato"]), u(0.5, "manzana", "manzanas", "en dados", ["manzana"]), leek, brothCube, t("un poco", "de tomillo"), oil, salt],
    steps: [
      { title: "Haz el boniato", text: "Tapado a fuego medio hasta que esté casi tierno.", minutes: 12 },
      { title: "Añade puerro y manzana", text: "Destapa y deja que se doren.", minutes: 7, done: "La manzana está blanda, sin deshacerse." },
      { title: "Liga la salsa", text: "Añade el cerdo, el tomillo, el cubito y un chorrito de agua. Remueve hasta que quede jugoso.", minutes: 3 },
    ],
  }),
  buildRecipe({
    slug: "patatas-aplastadas-pollo-eneldo",
    name: "Patatas aplastadas con pollo y salsa de eneldo",
    summary: "Cocidas, chafadas y crujientes, con pollo, verdura y una salsa fresca por encima.",
    image: "/images/recipes/patatas-aplastadas-pollo-eneldo.webp",
    imageAlt: "Patatas aplastadas y crujientes con pollo, calabacín, zanahoria y salsa de eneldo",
    origin, lastUpdated, mealTypes: ["comida"], tags: ["air fryer", "horno", "con verduras", "con salsa"], keywords: ["smashed potatoes"],
    minutes: { prep: 10, cook: 40 }, tools: ["Olla", "Air fryer u horno", "Sartén"],
    ingredients: [g(220, "de patatas pequeñas", ["patata"]), g(90, "de pollo cocido y desmenuzado", ["pollo"]), u(3, "cucharada", "cucharadas", "de queso fresco batido", ["queso-fresco"]), t("un poco", "de eneldo y perejil"), oil, salt],
    choices: [chooseVegetables("calabacin", "zanahoria", "puerro", "tomate")],
    steps: [
      { title: "Cuece las patatas", text: "Enteras y con piel, en agua con sal.", minutes: 20, done: "Se pinchan sin resistencia." },
      { title: "Aplasta y dora", text: "Cháfalas con un vaso, añade aceite y hazlas a 200 °C.", minutes: 18, done: "Los bordes están crujientes." },
      { title: "Saltea", text: "Mientras, haz la verdura y calienta el pollo con ella.", minutes: 8 },
      { title: "Monta", text: "Pon todo sobre las patatas y remata con el queso fresco batido, el eneldo y el perejil." },
    ],
  }),
  buildRecipe({
    slug: "arroz-caldoso-pollo-puerro",
    name: "Arroz caldoso de pollo y puerro",
    summary: "Amarillo de cúrcuma, con mucho puerro y tus cubitos de caldo. Para los días de frío.",
    image: "/images/recipes/arroz-caldoso-pollo-puerro.webp",
    imageAlt: "Arroz caldoso amarillo con pollo desmenuzado, puerro y zanahoria",
    origin, lastUpdated, mealTypes: ["comida"], tags: ["de cuchara", "con verduras", "un solo recipiente"], keywords: ["sopa de arroz"],
    minutes: { prep: 8, cook: 26 }, tools: ["Cazuela"],
    ingredients: [g(60, "de arroz", ["arroz"]), g(90, "de pollo cocido y desmenuzado", ["pollo"]), u(1, "puerro", "puerros", "en rodajas", ["puerro"]), carrot, ml(450, "de agua caliente"), u(2, "cubito", "cubitos", "de caldo concentrado"), t("una pizca", "de cúrcuma"), oil, salt],
    steps: [
      { title: "Sofríe", text: "Pocha el puerro y la zanahoria en daditos.", minutes: 7 },
      { title: "Cuece el arroz", text: "Añade el arroz, la cúrcuma, el agua y los cubitos. Cuece a fuego medio, removiendo alguna vez.", minutes: 18, done: "El arroz está tierno y queda caldo." },
      { title: "Añade el pollo", text: "Solo para que se caliente. Sirve enseguida: el arroz sigue bebiendo caldo.", minutes: 1 },
    ],
  }),
  buildRecipe({
    slug: "pure-boniato-ternera",
    name: "Puré de boniato con ternera y puerro",
    summary: "Una base suave y dulce con ternera picada muy dorada por encima.",
    image: "/images/recipes/pure-boniato-ternera.webp",
    imageAlt: "Puré de boniato con ternera picada, puerro, espinaca y sésamo por encima",
    origin, lastUpdated, mealTypes: ["comida"], tags: ["sartén", "microondas", "con verduras"], keywords: ["batata", "carne picada"],
    minutes: { prep: 10, cook: 20 }, tools: ["Microondas u olla", "Sartén"],
    ingredients: [g(220, "de boniato en trozos", ["boniato"]), g(120, "de ternera picada", ["ternera"], { notes: "Descongélala antes en la nevera." }), leek, spinach, t("un poco", "de tomillo"), sesame, oil, salt],
    steps: [
      { title: "Haz el puré", text: "Cuece el boniato en el microondas, tapado y con un poco de agua, y aplástalo con aceite y sal.", minutes: 8, done: "Se aplasta con un tenedor." },
      { title: "Dora la ternera", text: "A fuego fuerte y en una capa, sin remover los primeros minutos.", minutes: 7, done: "Está tostada y no queda rosa por dentro." },
      { title: "Añade la verdura", text: "Pocha el puerro con la carne y termina con la espinaca y el tomillo.", minutes: 6 },
      { title: "Sirve", text: "El puré debajo, la ternera encima y un poco de sésamo." },
    ],
  }),
  buildRecipe({
    slug: "tostada-centeno-cottage-huevo",
    name: "Tostada de centeno con cottage, huevo y topping",
    summary: "Para esas mañanas raras en las que apetece desayunar salado.",
    image: "/images/recipes/tostada-centeno-cottage-huevo.webp",
    imageAlt: "Tostada de centeno con cottage, tomate, huevo a la plancha y topping de verduras",
    origin, lastUpdated, mealTypes: ["desayuno"], tags: ["rápida", "sartén", "vegetariana"], keywords: ["pan", "toast", "desayuno salado"],
    minutes: { prep: 3, cook: 5 }, difficulty: "muy-facil", tools: ["Tostadora", "Sartén"],
    ingredients: [u(1, "rebanada", "rebanadas", "de pan de centeno", ["pan-centeno"]), u(2, "cucharada", "cucharadas", "de queso cottage", ["cottage"]), u(1, "huevo", "huevos", "", ["huevo"]), t("unas láminas", "de aguacate", ["aguacate"], { optional: true }), t("unas rodajas", "de tomate", ["tomate"], { optional: true }), t("un poco", "de topping casero de verduras")],
    steps: [
      { title: "Tuesta el pan", text: "Que quede firme para aguantar el cottage." },
      { title: "Haz el huevo", text: "A la plancha o cocido, como más te apetezca.", minutes: 4 },
      { title: "Monta", text: "Extiende el cottage, añade tomate o aguacate, pon el huevo y termina con el topping." },
    ],
  }),
];
