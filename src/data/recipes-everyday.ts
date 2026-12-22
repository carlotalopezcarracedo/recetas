import { buildRecipe, chooseProtein, chooseVegetables, g, ml, oil, salt, t, u } from "@/data/build-recipe";
import type { Recipe } from "@/types/recipe";

// Los platos que Carlota hace de verdad entre semana. La combinación es suya;
// las cantidades y tiempos son un punto de partida hasta que los confirme.
const lastUpdated = "2026-12-22";
const origin = "carlota";

export const everydayRecipes: Recipe[] = [
  buildRecipe({
    slug: "fideos-arroz-pollo-verduras",
    name: "Fideos de arroz con pollo y tiras de verdura",
    summary: "Zanahoria y calabacín en tiras finísimas hechas con el pelador, pollo, salsa de soja y un poco de sésamo por encima.",
    origin, lastUpdated,
    tags: ["sartén", "rápida", "con verduras"],
    keywords: ["noodles", "wok", "asiático"],
    minutes: { prep: 10, cook: 10 },
    tools: ["Pelador", "Sartén amplia o wok", "Bol para hidratar los fideos"],
    ingredients: [
      g(70, "de fideos de arroz", ["fideos-arroz"]),
      g(130, "de pechuga de pollo en tiras", ["pollo"]),
      u(1, "zanahoria", "zanahorias", "en tiras hechas con el pelador", ["zanahoria"]),
      u(0.5, "calabacín", "calabacines", "en tiras hechas con el pelador", ["calabacin"]),
      t("un buen chorro", "de salsa de soja"),
      t("un poquito", "de sésamo por encima", ["sesamo"]),
      oil,
    ],
    steps: [
      { title: "Saca las tiras", text: "Pela la zanahoria y sigue pasando el pelador a lo largo para sacar tiras muy finas. Haz lo mismo con el calabacín." },
      { title: "Hidrata los fideos", text: "Prepara los fideos con agua caliente siguiendo el tiempo del paquete, déjalos un punto firmes y escúrrelos." },
      { title: "Dora el pollo", text: "Saltea el pollo a fuego fuerte con un chorrito de aceite hasta que se dore.", minutes: 5, done: "El pollo está dorado y no queda rosa por dentro." },
      { title: "Añade la verdura", text: "Incorpora las tiras y saltea un par de minutos. Son tan finas que se hacen enseguida.", minutes: 2 },
      { title: "Mezcla y sirve", text: "Añade los fideos y la salsa de soja, dale unas vueltas para que se impregne todo y termina con el sésamo." },
    ],
    notes: ["La salsa de soja ya sala: prueba antes de añadir sal."],
  }),
  buildRecipe({
    slug: "noquis-salteados-proteina-verduras",
    name: "Ñoquis salteados con proteína y verduras",
    summary: "La base son los ñoquis; el resto cambia según el día. El puerro, el calabacín y la espinaca le dan el mejor toque.",
    origin, lastUpdated,
    tags: ["sartén", "rápida", "con verduras", "personalizable"],
    keywords: ["gnocchi"],
    minutes: { prep: 10, cook: 15 },
    tools: ["Sartén amplia"],
    ingredients: [g(180, "de ñoquis", ["noquis"], { notes: "Comprados o los caseros de patata de este recetario." }), oil, salt],
    choices: [
      chooseProtein("pollo", "soja", "cerdo", "ternera"),
      chooseVegetables("puerro", "calabacin", "espinaca", "zanahoria", "tomate"),
      {
        title: "Toque de queso", instruction: "Opcional, según lo que apetezca.", pick: "one",
        options: [
          t("un poquito", "de queso cottage", ["cottage"], { optional: true }),
          t("un poquito", "de mozzarella", ["mozzarella"], { optional: true }),
        ],
      },
    ],
    steps: [
      { title: "Prepara la proteína", text: "Dora la carne con un poco de aceite, o saltea la soja ya hidratada y escurrida hasta que coja color. Retírala.", minutes: 6, done: "Si es pollo o cerdo, no queda rosa por dentro." },
      { title: "Haz la verdura", text: "En la misma sartén, empieza por el puerro y la zanahoria, que tardan más. Sigue con el calabacín y, si quieres algo de salsa, con el tomate.", minutes: 7 },
      { title: "Añade los ñoquis", text: "Cuece los ñoquis comprados según el paquete hasta que floten, o usa los caseros ya hechos. Pásalos a la sartén y deja que se doren un poco." },
      { title: "Junta todo", text: "Devuelve la proteína, añade la espinaca y remueve hasta que se reduzca. Termina con el queso si te apetece." },
    ],
  }),
  buildRecipe({
    slug: "bol-boniato-soja-texturizada",
    name: "Bol de boniato con soja texturizada y verduras",
    summary: "Boniato tierno con soja texturizada bien dorada y la verdura que haya: calabacín, zanahoria, espinaca y a veces tomate.",
    origin, lastUpdated,
    tags: ["sartén", "soja texturizada", "con verduras", "personalizable"],
    keywords: ["batata", "bowl"],
    minutes: { prep: 10, cook: 20 },
    tools: ["Sartén", "Microondas, horno o air fryer para el boniato"],
    ingredients: [
      g(200, "de boniato en dados", ["boniato"]),
      g(30, "de soja texturizada (peso en seco)", ["soja-texturizada"], { notes: "Hidrátala 10 minutos en caldo caliente y escúrrela bien." }),
      oil, salt,
    ],
    choices: [chooseVegetables("calabacin", "zanahoria", "espinaca", "tomate")],
    steps: [
      { title: "Cocina el boniato", text: "Hazlo en dados: unos 20 minutos a 200 °C en horno o air fryer, o tapado en el microondas en tandas de 3 minutos.", minutes: 20, done: "Se pincha sin resistencia." },
      { title: "Hidrata la soja", text: "Cúbrela con caldo caliente durante 10 minutos y escúrrela apretando bien.", minutes: 10 },
      { title: "Saltea", text: "Haz la verdura en la sartén, añade la soja escurrida y las especias, y deja que se dore." },
      { title: "Monta el bol", text: "Pon el boniato de base y reparte por encima la soja con las verduras." },
    ],
  }),
  buildRecipe({
    slug: "poke-casero",
    name: "Poke casero de arroz y quinoa",
    summary: "Base de arroz blanco y quinoa tricolor, la proteína del día y muchos toppings: edamame, mango, cacahuetes y sésamo.",
    origin, lastUpdated,
    tags: ["con verduras", "con fruta", "personalizable", "preparar con antelación"],
    keywords: ["poke bowl", "bol", "mango"],
    minutes: { prep: 15, cook: 20 },
    tools: ["Cazo", "Sartén", "Bol"],
    ingredients: [
      g(40, "de arroz blanco (peso en seco)", ["arroz"]),
      g(25, "de quinoa tricolor (peso en seco)", ["quinoa"]),
      t("un chorro", "de salsa de soja"),
      t("un poco", "de sésamo", ["sesamo"]),
    ],
    choices: [
      chooseProtein("pollo", "cerdo", "langostinos"),
      {
        title: "Escoge los toppings", instruction: "Los que quieras. Cuantos más, más poke.", pick: "any",
        options: [
          u(0.5, "zanahoria", "zanahorias", "rallada o en tiras", ["zanahoria"]),
          t("un trozo", "de puerro muy fino, salteado", ["puerro"]),
          u(0.5, "tomate", "tomates", "en dados", ["tomate"]),
          g(50, "de edamame congelado", ["edamame"], { notes: "Cuécelo según el paquete y pélalo si viene en vaina." }),
          t("un poco", "de mango en dados"),
          t("unos pocos", "cacahuetes troceados", ["cacahuetes"]),
        ],
      },
    ],
    steps: [
      { title: "Cuece la base", text: "Enjuaga la quinoa. Cuece el arroz y la quinoa, juntos si sus paquetes marcan tiempos parecidos, y escúrrelos.", minutes: 15 },
      { title: "Haz la proteína", text: "Dora el pollo o el cerdo en la sartén. Los langostinos cocidos se usan tal cual, bien escurridos.", done: "Si es pollo o cerdo, no queda rosa por dentro." },
      { title: "Prepara los toppings", text: "Cuece el edamame y corta la verdura y el mango en trozos pequeños." },
      { title: "Monta", text: "Pon la base en el bol, coloca la proteína y los toppings por encima y termina con salsa de soja, cacahuetes y sésamo." },
    ],
    warnings: ["Si guardas arroz cocido, enfríalo pronto, mételo en la nevera y consúmelo al día siguiente."],
  }),
  buildRecipe({
    slug: "sopa-juliana",
    name: "Sopa juliana",
    summary: "Verdura en tiras finas y caldo caliente. Con verdura fresca, con la bolsa ya troceada o con el preparado deshidratado.",
    origin, lastUpdated,
    tags: ["con verduras", "de cuchara", "personalizable"],
    keywords: ["trevijano", "caldo", "deshidratada"],
    minutes: { prep: 10, cook: 25 },
    difficulty: "muy-facil",
    tools: ["Olla"],
    ingredients: [ml(400, "de caldo o agua"), oil, salt],
    choices: [
      {
        title: "Escoge la verdura", instruction: "Una de las tres versiones.", pick: "one",
        options: [
          g(200, "de puerro, zanahoria y apio en tiras finas", ["puerro", "zanahoria", "apio"]),
          g(200, "de verdura fresca ya troceada para sopa", ["apio", "puerro", "zanahoria", "col"], { notes: "Suele llevar apio, puerro, zanahoria y col; cambia según la marca." }),
          g(12, "de sopa juliana deshidratada", ["zanahoria", "patata", "puerro", "cebolla", "col", "apio"], { notes: "La de Trevijano lleva zanahoria, patata, chirivía, puerro, cebolla, col, apio y perejil." }),
        ],
      },
      {
        title: "Para que llene más", instruction: "Opcional: así pasa de entrante a cena.", pick: "one",
        options: [
          u(1, "huevo", "huevos", "cocido o escalfado", ["huevo"], { optional: true }),
          g(80, "de pollo cocido desmenuzado", ["pollo"], { optional: true }),
          g(30, "de fideos de arroz", ["fideos-arroz"], { optional: true }),
        ],
      },
    ],
    steps: [
      { title: "Prepara la base", text: "Si es verdura fresca, rehógala 5 minutos con un chorrito de aceite. La deshidratada va directa al líquido; agita el envase antes para que salga mezclada." },
      { title: "Cuece", text: "Añade el caldo o agua y, cuando rompa a hervir, cuenta 25 minutos a fuego medio-alto. La verdura fresca muy fina puede estar antes.", minutes: 25, done: "La zanahoria está tierna." },
      { title: "Completa y sirve", text: "Prueba de sal y añade el huevo, el pollo o los fideos ya hechos si quieres que llene más." },
    ],
  }),
  buildRecipe({
    slug: "arroz-en-sarten",
    name: "Arroz todo junto en la sartén",
    summary: "Verdura, proteína, arroz y un poco de caldo de pollo en la misma sartén. Todo mezclado, nada de plato combinado.",
    origin, lastUpdated,
    tags: ["sartén", "con verduras", "un solo recipiente", "personalizable"],
    keywords: ["caldo de pollo"],
    minutes: { prep: 10, cook: 28 },
    tools: ["Sartén amplia con tapa"],
    ingredients: [
      g(70, "de arroz", ["arroz"]),
      ml(220, "de caldo de pollo caliente", undefined, { notes: "Ten un poco más a mano por si se seca." }),
      oil, salt,
    ],
    choices: [
      { title: "Cebolla o puerro", instruction: "Un poquito, para la base.", pick: "one", options: [
        g(40, "de cebolla picada", ["cebolla"], { notes: "Puede ir congelada." }),
        u(0.5, "puerro", "puerros", "picado", ["puerro"]),
      ] },
      chooseVegetables("pimiento", "calabacin", "zanahoria"),
      chooseProtein("pollo", "cerdo", "ternera"),
    ],
    steps: [
      { title: "Dora la proteína", text: "Con un chorrito de aceite, dora la carne a fuego fuerte.", minutes: 4 },
      { title: "Sofríe la verdura", text: "Baja el fuego, añade la cebolla o el puerro y después el resto de la verdura.", minutes: 6 },
      { title: "Añade arroz y caldo", text: "Rehoga el arroz un minuto, vierte el caldo caliente y reparte bien. Cocina a fuego medio-bajo sin remover demasiado; si se seca antes de tiempo, añade un chorrito más de caldo.", minutes: 18, done: "El arroz está tierno, ha absorbido el caldo y la carne está hecha por dentro." },
      { title: "Deja reposar", text: "Apaga, tapa y espera un par de minutos antes de servir.", minutes: 2 },
    ],
  }),
  buildRecipe({
    slug: "fajitas-maiz-caseras",
    name: "Fajitas con tortillas de maíz caseras",
    summary: "Tortillas hechas en casa con harina de maíz precocido, aguacate, proteína con verdura y mozzarella por encima.",
    origin, lastUpdated,
    tags: ["sartén", "con verduras", "personalizable"],
    keywords: ["tacos", "tortitas", "mexicano", "harina pan"],
    minutes: { prep: 20, cook: 20 },
    difficulty: "media",
    tools: ["Rodillo", "Papel de horno", "Sartén antiadherente"],
    ingredients: [
      g(50, "de harina de maíz precocido", ["tortitas-maiz"]),
      ml(95, "de agua templada", undefined, { notes: "Añádela poco a poco: la masa manda." }),
      u(0.5, "aguacate", "aguacates", "", ["aguacate"]),
      t("un poquito", "de mozzarella", ["mozzarella"]),
      oil, salt,
    ],
    choices: [
      chooseProtein("soja", "pollo", "cerdo", "ternera"),
      chooseVegetables("pimiento", "calabacin", "zanahoria", "puerro", "tomate", "cebolla"),
    ],
    steps: [
      { title: "Haz la masa", text: "Mezcla la harina con una pizca de sal y el agua, amasa y deja reposar 5 minutos.", minutes: 5, done: "La masa es suave y no se agrieta al aplastarla. Si se agrieta, le falta un poco de agua." },
      { title: "Estira", text: "Haz bolas y estíralas muy finas con el rodillo entre dos papeles de horno." },
      { title: "Prepara el relleno", text: "Dora la proteína, añade la verdura y especias, y cocina hasta que esté tierna.", minutes: 10, done: "Si es pollo o cerdo, no queda rosa por dentro." },
      { title: "Cocina las tortillas", text: "Con la sartén a fuego fuerte, al 7 o así, haz cada tortilla por los dos lados.", done: "La tortilla se infla." },
      { title: "Monta", text: "Pon el aguacate, encima la mezcla de proteína y verdura, y termina con la mozzarella." },
    ],
  }),
];
