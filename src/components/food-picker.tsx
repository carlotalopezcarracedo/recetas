import { ArrowDown, Dices, House, RotateCcw, Timer } from "lucide-react";
import { FOOD_GROUPS, FOODS, foodsInGroup, type FoodId } from "@/data/foods";

type FoodPickerProps = {
  selected: FoodId[];
  available: ReadonlySet<FoodId>;
  resultCount: number;
  atHome: boolean;
  onAtHomeToggle: () => void;
  quick: boolean;
  onQuickToggle: () => void;
  onToggle: (food: FoodId) => void;
  onClear: () => void;
  onSurprise: () => void;
};

export function FoodPicker({ selected, available, resultCount, atHome, onAtHomeToggle, quick, onQuickToggle, onToggle, onClear, onSurprise }: FoodPickerProps) {
  return (
    <section className="food-picker" aria-labelledby="food-picker-title">
      <header>
        <h2 id="food-picker-title">¿Qué te apetece hoy?</h2>
        <p>Marca lo que te apetezca, o lo que tengas en la nevera. No hace falta elegir de todo.</p>
        <button type="button" className="chip home-chip" aria-pressed={atHome} onClick={onAtHomeToggle}><House aria-hidden="true" size={17} /> Solo con lo que suele haber en casa</button>
        <button type="button" className="chip home-chip" aria-pressed={quick} onClick={onQuickToggle}><Timer aria-hidden="true" size={17} /> Listo en 15 minutos</button>
      </header>
      {FOOD_GROUPS.map(({ id, label }) => (
        <div className="food-group" key={id} role="group" aria-labelledby={`food-group-${id}`}>
          <h3 id={`food-group-${id}`}>{label}</h3>
          <div className="food-chips">
            {foodsInGroup(id).map((food) => {
              const isSelected = selected.includes(food);
              return (
                <button key={food} type="button" className="chip" aria-pressed={isSelected} disabled={!isSelected && !available.has(food)} onClick={() => onToggle(food)}>
                  {FOODS[food].label}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      <div className="food-picker-bar">
        {selected.length > 0 ? (
          <>
            <a href="#resultados" className="primary-button">Ver {resultCount} {resultCount === 1 ? "receta" : "recetas"} <ArrowDown aria-hidden="true" size={18} /></a>
            <button type="button" className="icon-button" onClick={onClear} aria-label="Quitar los ingredientes marcados"><RotateCcw aria-hidden="true" size={18} /></button>
          </>
        ) : null}
        <button type="button" className="secondary-button" onClick={onSurprise} disabled={resultCount === 0}><Dices aria-hidden="true" size={19} /> {selected.length > 0 ? "Decide por mí" : "No sé, decide por mí"}</button>
      </div>
    </section>
  );
}
