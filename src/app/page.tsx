import { Sparkles } from "lucide-react";
import { RecipeExplorer } from "@/components/recipe-explorer";
import { SITE_CONFIG } from "@/config/site";
import { recipes } from "@/data/recipes";

export default function HomePage() {
  return (
    <main>
      <section className="hero hero-compact shell">
        <div className="hero-kicker"><Sparkles aria-hidden="true" size={16} /> Para comer rico sin darle mil vueltas</div>
        <h1>{SITE_CONFIG.name}</h1>
        <p>{SITE_CONFIG.tagline}</p>
      </section>
      <div id="explorar" className="shell content-section">
        <RecipeExplorer recipes={recipes} />
      </div>
    </main>
  );
}
