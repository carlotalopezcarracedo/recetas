import { EmptyState } from "@/components/empty-state";
import { RecipeCard } from "@/components/recipe-card";
import type { FoodId } from "@/data/foods";
import type { Recipe } from "@/types/recipe";

type RecipeGridProps = { recipes: Recipe[]; favoritesOnly?: boolean; selectedFoods?: FoodId[] };

export function RecipeGrid({ recipes, favoritesOnly = false, selectedFoods = [] }: RecipeGridProps) {
  if (recipes.length === 0) return <EmptyState favoritesOnly={favoritesOnly} />;
  return <div className="recipe-grid">{recipes.map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} selectedFoods={selectedFoods} />)}</div>;
}
