import { Lightbulb, NotebookPen } from "lucide-react";
import type { Recipe } from "@/types/recipe";

export function ApproximateNotice({ recipe }: { recipe: Recipe }) {
  if (!recipe.approximate) return null;
  const isIdea = recipe.origin === "idea";
  const Icon = isIdea ? Lightbulb : NotebookPen;
  return (
    <aside className="precision-notice">
      <span className="precision-icon"><Icon aria-hidden="true" size={21} /></span>
      <div>
        <span>{isIdea ? "Idea por probar" : "Cantidades a ojo"}</span>
        <strong>{isIdea ? "Esta todavía no ha pasado por la cocina de Carlota." : "El plato es de Carlota; las cantidades, un punto de partida."}</strong>
        <p>Las medidas y los tiempos son orientativos. Prueba, ajusta y fíate del punto que indica cada paso.</p>
      </div>
    </aside>
  );
}
