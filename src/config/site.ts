export const SITE_CONFIG = {
  name: "Las recetas de Carlota",
  shortName: "Recetas de Carlota",
  tagline: "Las versiones definitivas. Hasta que las vuelva a cambiar.",
  description:
    "Las recetas de siempre y buenas ideas para decidir qué comer hoy según lo que apetece o lo que hay en casa.",
} as const;

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "http://localhost:3000";

const configuredBasePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim().replace(/^\/+|\/+$/g, "");
export const BASE_PATH = configuredBasePath ? `/${configuredBasePath}` : "";

export function withBasePath(path: string): string {
  if (!path.startsWith("/") || !BASE_PATH) return path;
  return `${BASE_PATH}${path}`;
}
