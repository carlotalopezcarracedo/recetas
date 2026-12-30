// Catálogo de alimentos por los que se puede filtrar en «¿Qué te apetece hoy?».
// El orden dentro de cada grupo es el orden en pantalla: primero lo habitual en casa.
export const FOOD_GROUPS = [
  { id: "proteina", label: "Proteína" },
  { id: "carbohidrato", label: "Carbohidrato" },
  { id: "verdura", label: "Verdura" },
  { id: "fruta", label: "Fruta" },
  { id: "grasa", label: "Grasa" },
] as const;

export type FoodGroupId = (typeof FOOD_GROUPS)[number]["id"];

export const FOODS = {
  pollo: { label: "Pollo", group: "proteina" },
  "soja-texturizada": { label: "Soja texturizada", group: "proteina" },
  cerdo: { label: "Cerdo", group: "proteina" },
  ternera: { label: "Ternera", group: "proteina" },
  langostinos: { label: "Langostinos", group: "proteina" },
  huevo: { label: "Huevo", group: "proteina" },
  claras: { label: "Claras", group: "proteina" },
  atun: { label: "Atún", group: "proteina" },
  salmon: { label: "Salmón", group: "proteina" },
  merluza: { label: "Merluza", group: "proteina" },
  lentejas: { label: "Lentejas", group: "proteina" },
  edamame: { label: "Edamame", group: "proteina" },
  cottage: { label: "Queso cottage", group: "proteina" },
  "queso-fresco": { label: "Queso fresco batido", group: "proteina" },

  noquis: { label: "Ñoquis", group: "carbohidrato" },
  arroz: { label: "Arroz", group: "carbohidrato" },
  "fideos-arroz": { label: "Fideos de arroz", group: "carbohidrato" },
  boniato: { label: "Boniato", group: "carbohidrato" },
  patata: { label: "Patata", group: "carbohidrato" },
  quinoa: { label: "Quinoa", group: "carbohidrato" },
  "tortitas-maiz": { label: "Tortitas y arepas de maíz", group: "carbohidrato" },
  maiz: { label: "Maíz", group: "carbohidrato" },
  avena: { label: "Avena", group: "carbohidrato" },
  "harina-garbanzo": { label: "Harina de garbanzo", group: "carbohidrato" },
  "pan-centeno": { label: "Pan de centeno", group: "carbohidrato" },

  calabacin: { label: "Calabacín", group: "verdura" },
  zanahoria: { label: "Zanahoria", group: "verdura" },
  puerro: { label: "Puerro", group: "verdura" },
  tomate: { label: "Tomate", group: "verdura" },
  espinaca: { label: "Espinaca", group: "verdura" },
  pimiento: { label: "Pimiento", group: "verdura" },
  brocoli: { label: "Brócoli", group: "verdura" },
  cebolla: { label: "Cebolla", group: "verdura" },
  apio: { label: "Apio", group: "verdura" },
  col: { label: "Col", group: "verdura" },
  champinones: { label: "Champiñones", group: "verdura" },

  platano: { label: "Plátano", group: "fruta" },
  manzana: { label: "Manzana", group: "fruta" },
  mango: { label: "Mango", group: "fruta" },
  arandanos: { label: "Arándanos", group: "fruta" },
  fresas: { label: "Fresas", group: "fruta" },
  uvas: { label: "Uvas", group: "fruta" },

  aguacate: { label: "Aguacate", group: "grasa" },
  mozzarella: { label: "Mozzarella", group: "grasa" },
  "otros-quesos": { label: "Otros quesos", group: "grasa" },
  aceite: { label: "Aceite de oliva", group: "grasa" },
  sesamo: { label: "Sésamo", group: "grasa" },
  cacahuetes: { label: "Cacahuete", group: "grasa" },
  "frutos-secos": { label: "Pistachos y otros", group: "grasa" },
  chia: { label: "Chía", group: "grasa" },
  chocolate: { label: "Cacao y chocolate", group: "grasa" },
  "leche-coco": { label: "Leche de coco", group: "grasa" },
} as const satisfies Record<string, { label: string; group: FoodGroupId }>;

export type FoodId = keyof typeof FOODS;

export const FOOD_IDS = Object.keys(FOODS) as FoodId[];

/** Lo que NO suele haber en casa de Carlota. El resto del catálogo se da por disponible. */
const NOT_AT_HOME: readonly FoodId[] = ["atun", "apio", "col", "champinones", "otros-quesos", "leche-coco"];

export const HOME_FOODS: ReadonlySet<FoodId> = new Set(FOOD_IDS.filter((id) => !NOT_AT_HOME.includes(id)));

/** Lo que ahora mismo no apetece: sigue en el filtro, pero «Decide por mí» no lo propone. */
export const PAUSED_FOODS: ReadonlySet<FoodId> = new Set<FoodId>(["salmon", "merluza", "atun"]);

export function foodsInGroup(group: FoodGroupId): FoodId[] {
  return FOOD_IDS.filter((id) => FOODS[id].group === group);
}
