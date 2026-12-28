import { describe, expect, it } from "vitest";
import { recipes } from "@/data/recipes";
import { pickFresh } from "@/lib/suggestion-history";

describe("pickFresh", () => {
  const candidates = recipes.slice(0, 6);

  it("no repite hasta haber propuesto todas", () => {
    const history: string[] = [];
    for (let run = 0; run < candidates.length; run += 1) history.push(pickFresh(candidates, history)!.id);
    expect(new Set(history).size).toBe(candidates.length);
  });

  it("después vuelve a las menos recientes", () => {
    const history = candidates.map((recipe) => recipe.id);
    for (const value of [0, 0.5, 0.99]) expect(history.slice(0, 3)).toContain(pickFresh(candidates, history, () => value)!.id);
  });

  it("aguanta sin candidatas o con una sola", () => {
    expect(pickFresh([], [])).toBeUndefined();
    expect(pickFresh(candidates.slice(0, 1), [candidates[0].id])).toBe(candidates[0]);
  });
});
