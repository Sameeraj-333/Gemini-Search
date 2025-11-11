import type {
  PeriodicElement,
  ElementCategorySlug,
  ElementStateSlug,
  ReactivityLevel,
  ElementBlock,
} from "@/types/element";
import { elements, elementMetadata } from "@/data/elements";

export interface ElementFilters {
  searchQuery: string;
  categories: Set<ElementCategorySlug>;
  states: Set<ElementStateSlug>;
  reactivityLevels: Set<ReactivityLevel>;
  blocks: Set<ElementBlock>;
  atomicMassRange: [number, number];
  densityRange: [number, number] | null;
}

export interface ElementFilterBounds {
  atomicMass: { min: number; max: number };
  density: { min: number; max: number };
}

export interface FacetCounts {
  categories: Record<ElementCategorySlug, number>;
  states: Record<ElementStateSlug, number>;
  reactivityLevels: Record<ReactivityLevel, number>;
  blocks: Record<ElementBlock, number>;
  total: number;
}

export function computeFilterBounds(): ElementFilterBounds {
  const masses = elements.map((e) => e.atomicMass);
  const densities = elements
    .map((e) => e.density)
    .filter((d): d is number => d !== null && d !== undefined);

  return {
    atomicMass: {
      min: Math.min(...masses),
      max: Math.max(...masses),
    },
    density: {
      min: Math.min(...densities),
      max: Math.max(...densities),
    },
  };
}

export function createDefaultFilters(): ElementFilters {
  const bounds = computeFilterBounds();
  return {
    searchQuery: "",
    categories: new Set(),
    states: new Set(),
    reactivityLevels: new Set(),
    blocks: new Set(),
    atomicMassRange: [bounds.atomicMass.min, bounds.atomicMass.max],
    densityRange: null,
  };
}

export function matchesSearchQuery(
  element: PeriodicElement,
  query: string
): boolean {
  if (!query.trim()) return true;
  
  const normalized = query.toLowerCase().trim();
  const searchableText = [
    element.name,
    element.symbol,
    element.atomicNumber.toString(),
    element.summary,
  ]
    .join(" ")
    .toLowerCase();

  return searchableText.includes(normalized);
}

export function matchesCategoryFilter(
  element: PeriodicElement,
  categories: Set<ElementCategorySlug>
): boolean {
  if (categories.size === 0) return true;
  return categories.has(element.category);
}

export function matchesStateFilter(
  element: PeriodicElement,
  states: Set<ElementStateSlug>
): boolean {
  if (states.size === 0) return true;
  return states.has(element.standardState);
}

export function matchesReactivityFilter(
  element: PeriodicElement,
  reactivityLevels: Set<ReactivityLevel>
): boolean {
  if (reactivityLevels.size === 0) return true;
  return reactivityLevels.has(element.reactivity);
}

export function matchesBlockFilter(
  element: PeriodicElement,
  blocks: Set<ElementBlock>
): boolean {
  if (blocks.size === 0) return true;
  return blocks.has(element.block);
}

export function matchesAtomicMassRange(
  element: PeriodicElement,
  range: [number, number]
): boolean {
  return element.atomicMass >= range[0] && element.atomicMass <= range[1];
}

export function matchesDensityRange(
  element: PeriodicElement,
  range: [number, number] | null
): boolean {
  if (range === null) return true;
  if (element.density === null || element.density === undefined) return false;
  return element.density >= range[0] && element.density <= range[1];
}

export function applyFilters(
  elements: PeriodicElement[],
  filters: ElementFilters
): PeriodicElement[] {
  return elements.filter((element) => {
    return (
      matchesSearchQuery(element, filters.searchQuery) &&
      matchesCategoryFilter(element, filters.categories) &&
      matchesStateFilter(element, filters.states) &&
      matchesReactivityFilter(element, filters.reactivityLevels) &&
      matchesBlockFilter(element, filters.blocks) &&
      matchesAtomicMassRange(element, filters.atomicMassRange) &&
      matchesDensityRange(element, filters.densityRange)
    );
  });
}

export function computeFacetCounts(
  list: PeriodicElement[]
): FacetCounts {
  const categoryCounts = {} as Record<ElementCategorySlug, number>;
  const stateCounts = {} as Record<ElementStateSlug, number>;
  const reactivityCounts = {} as Record<ReactivityLevel, number>;
  const blockCounts = {} as Record<ElementBlock, number>;

  (Object.keys(elementMetadata.categories) as ElementCategorySlug[]).forEach(
    (slug) => {
      categoryCounts[slug] = 0;
    }
  );

  (Object.keys(elementMetadata.states) as ElementStateSlug[]).forEach((slug) => {
    stateCounts[slug] = 0;
  });

  (Object.keys(elementMetadata.reactivity) as ReactivityLevel[]).forEach(
    (level) => {
      reactivityCounts[level] = 0;
    }
  );

  const allBlocks = new Set<ElementBlock>();
  elements.forEach((element) => {
    allBlocks.add(element.block);
  });
  allBlocks.forEach((block) => {
    blockCounts[block] = 0;
  });

  for (const element of list) {
    categoryCounts[element.category] += 1;
    stateCounts[element.standardState] += 1;
    reactivityCounts[element.reactivity] += 1;
    blockCounts[element.block] += 1;
  }

  return {
    categories: categoryCounts,
    states: stateCounts,
    reactivityLevels: reactivityCounts,
    blocks: blockCounts,
    total: list.length,
  };
}

export function getAvailableCategories(): ElementCategorySlug[] {
  return Object.keys(elementMetadata.categories) as ElementCategorySlug[];
}

export function getAvailableStates(): ElementStateSlug[] {
  return Object.keys(elementMetadata.states) as ElementStateSlug[];
}

export function getAvailableReactivityLevels(): ReactivityLevel[] {
  return Object.keys(elementMetadata.reactivity) as ReactivityLevel[];
}

export function getAvailableBlocks(): ElementBlock[] {
  const blocks = new Set<ElementBlock>();
  elements.forEach((el) => blocks.add(el.block));
  return Array.from(blocks).sort();
}

export function sortElements(
  elements: PeriodicElement[],
  sortBy: "atomicNumber" | "name" | "atomicMass" | "density" = "atomicNumber",
  order: "asc" | "desc" = "asc"
): PeriodicElement[] {
  const sorted = [...elements].sort((a, b) => {
    let aVal: number | string | null = 0;
    let bVal: number | string | null = 0;

    switch (sortBy) {
      case "atomicNumber":
        aVal = a.atomicNumber;
        bVal = b.atomicNumber;
        break;
      case "name":
        aVal = a.name;
        bVal = b.name;
        break;
      case "atomicMass":
        aVal = a.atomicMass;
        bVal = b.atomicMass;
        break;
      case "density":
        aVal = a.density ?? -Infinity;
        bVal = b.density ?? -Infinity;
        break;
    }

    if (typeof aVal === "string" && typeof bVal === "string") {
      return order === "asc"
        ? aVal.localeCompare(bVal)
        : bVal.localeCompare(aVal);
    }

    if (typeof aVal === "number" && typeof bVal === "number") {
      return order === "asc" ? aVal - bVal : bVal - aVal;
    }

    return 0;
  });

  return sorted;
}
