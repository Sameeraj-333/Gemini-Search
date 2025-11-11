import { describe, expect, it } from "vitest";
import {
  createDefaultFilters,
  applyFilters,
  computeFilterBounds,
  computeFacetCounts,
} from "@/lib/filters";
import { elements } from "@/data/elements";

describe("element filter utilities", () => {
  it("filters by search query", () => {
    const filters = createDefaultFilters();
    filters.searchQuery = "neon";

    const result = applyFilters(elements, filters);

    expect(result.some((el) => el.name === "Neon")).toBe(true);
    expect(result.some((el) => el.symbol === "Ne")).toBe(true);
  });

  it("filters by category", () => {
    const filters = createDefaultFilters();
    filters.categories = new Set(["alkali-metal"]);

    const result = applyFilters(elements, filters);

    expect(result).not.toHaveLength(0);
    expect(result.every((el) => el.category === "alkali-metal")).toBe(true);
  });

  it("applies atomic mass range", () => {
    const filters = createDefaultFilters();
    filters.atomicMassRange = [1, 40];

    const result = applyFilters(elements, filters);

    expect(result).not.toHaveLength(0);
    expect(result.every((el) => el.atomicMass >= 1 && el.atomicMass <= 40)).toBe(true);
    expect(result.some((el) => el.symbol === "Ca")).toBe(false);
  });

  it("applies density range", () => {
    const filters = createDefaultFilters();
    filters.densityRange = [0, 1];

    const result = applyFilters(elements, filters);

    expect(result.some((el) => el.symbol === "H" || el.symbol === "Li" || el.symbol === "He")).toBe(true);
    expect(result.every((el) => el.density !== null && el.density !== undefined && el.density >= 0 && el.density <= 1)).toBe(true);
  });

  it("supports combined filters", () => {
    const filters = createDefaultFilters();
    filters.categories = new Set(["noble-gas"]);
    filters.reactivityLevels = new Set(["inert"]);
    filters.states = new Set(["gas"]);

    const result = applyFilters(elements, filters);

    const symbols = result.map((el) => el.symbol);
    expect(symbols).toContain("He");
    expect(symbols).toContain("Ne");
    expect(symbols).toContain("Ar");
    expect(symbols).toContain("Kr");
    expect(symbols).toContain("Xe");
    expect(result.every((el) => el.category === "noble-gas")).toBe(true);
    expect(result.every((el) => el.reactivity === "inert")).toBe(true);
    expect(result.every((el) => el.standardState === "gas")).toBe(true);
  });

  it("computes facet counts", () => {
    const filters = createDefaultFilters();
    filters.categories = new Set(["alkali-metal"]);
    const filtered = applyFilters(elements, filters);

    const facets = computeFacetCounts(filtered);

    expect(facets.total).toBe(filtered.length);
    expect(facets.categories["alkali-metal"]).toBe(filtered.length);
  });

  it("computes global bounds", () => {
    const bounds = computeFilterBounds();

    expect(bounds.atomicMass.min).toBeLessThan(bounds.atomicMass.max);
    expect(bounds.density.min).toBeLessThan(bounds.density.max);
  });
});
