import { ArrowRight, Dices } from "lucide-react";
import Link from "next/link";
import type { FoodId } from "@/data/foods";
import { formatFoodList } from "@/lib/food-filter";
import { formatMinutes } from "@/lib/recipe-utils";
import type { Recipe } from "@/types/recipe";

export type Suggestion = { recipe: Recipe; foods: FoodId[] };

export function SuggestionCard({ suggestion: { recipe, foods }, onAnother }: { suggestion: Suggestion; onAnother: () => void }) {
  return (
    <section className="suggestion-card" id="sugerencia" aria-live="polite">
      <p className="overline">¿Y si hoy haces…?</p>
      <h2>{recipe.name}</h2>
      {foods.length > 0 && <p>Con {formatFoodList(foods)}. {recipe.totalTimeMinutes ? `Tiempo total: ${formatMinutes(recipe.totalTimeMinutes)}.` : ""}</p>}
      <div>
        <Link href={`/recetas/${recipe.slug}`} className="primary-button">Ver la receta <ArrowRight aria-hidden="true" size={18} /></Link>
        <button type="button" className="secondary-button" onClick={onAnother}><Dices aria-hidden="true" size={19} /> Otra</button>
      </div>
    </section>
  );
}
