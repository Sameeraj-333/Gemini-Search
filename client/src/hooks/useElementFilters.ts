import { useState, useMemo, useCallback, useEffect } from "react";
import type {
  ElementCategorySlug,
  ElementStateSlug,
  ReactivityLevel,
  ElementBlock,
  PeriodicElement,
} from "@/types/element";
import { elements } from "@/data/elements";
import {
  createDefaultFilters,
  applyFilters,
  computeFacetCounts,
  computeFilterBounds,
  sortElements,
  type ElementFilters,
  type FacetCounts,
  type ElementFilterBounds,
} from "@/lib/filters";

interface UseElementFiltersOptions {
  initialSearchQuery?: string;
  debounceMs?: number;
}

export function useElementFilters(options: UseElementFiltersOptions = {}) {
  const { initialSearchQuery = "", debounceMs = 300 } = options;

  const [filters, setFilters] = useState<ElementFilters>(() => ({
    ...createDefaultFilters(),
    searchQuery: initialSearchQuery,
  }));

  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState(
    initialSearchQuery
  );

  const [sortBy, setSortBy] = useState<
    "atomicNumber" | "name" | "atomicMass" | "density"
  >("atomicNumber");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchQuery(filters.searchQuery);
    }, debounceMs);

    return () => clearTimeout(timer);
  }, [filters.searchQuery, debounceMs]);

  const debouncedFilters = useMemo(
    () => ({
      ...filters,
      searchQuery: debouncedSearchQuery,
    }),
    [filters, debouncedSearchQuery]
  );

  const filteredElements = useMemo(() => {
    const filtered = applyFilters(elements, debouncedFilters);
    return sortElements(filtered, sortBy, sortOrder);
  }, [debouncedFilters, sortBy, sortOrder]);

  const facetCounts = useMemo(
    () => computeFacetCounts(filteredElements),
    [filteredElements]
  );

  const bounds = useMemo(() => computeFilterBounds(), []);

  const setSearchQuery = useCallback((query: string) => {
    setFilters((prev) => ({ ...prev, searchQuery: query }));
  }, []);

  const toggleCategory = useCallback((category: ElementCategorySlug) => {
    setFilters((prev) => {
      const newCategories = new Set(prev.categories);
      if (newCategories.has(category)) {
        newCategories.delete(category);
      } else {
        newCategories.add(category);
      }
      return { ...prev, categories: newCategories };
    });
  }, []);

  const toggleState = useCallback((state: ElementStateSlug) => {
    setFilters((prev) => {
      const newStates = new Set(prev.states);
      if (newStates.has(state)) {
        newStates.delete(state);
      } else {
        newStates.add(state);
      }
      return { ...prev, states: newStates };
    });
  }, []);

  const toggleReactivity = useCallback((reactivity: ReactivityLevel) => {
    setFilters((prev) => {
      const newReactivity = new Set(prev.reactivityLevels);
      if (newReactivity.has(reactivity)) {
        newReactivity.delete(reactivity);
      } else {
        newReactivity.add(reactivity);
      }
      return { ...prev, reactivityLevels: newReactivity };
    });
  }, []);

  const toggleBlock = useCallback((block: ElementBlock) => {
    setFilters((prev) => {
      const newBlocks = new Set(prev.blocks);
      if (newBlocks.has(block)) {
        newBlocks.delete(block);
      } else {
        newBlocks.add(block);
      }
      return { ...prev, blocks: newBlocks };
    });
  }, []);

  const setAtomicMassRange = useCallback((range: [number, number]) => {
    setFilters((prev) => ({ ...prev, atomicMassRange: range }));
  }, []);

  const setDensityRange = useCallback((range: [number, number] | null) => {
    setFilters((prev) => ({ ...prev, densityRange: range }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters(createDefaultFilters());
  }, []);

  const clearSearchQuery = useCallback(() => {
    setFilters((prev) => ({ ...prev, searchQuery: "" }));
  }, []);

  const hasActiveFilters = useMemo(() => {
    const defaultFilters = createDefaultFilters();
    return (
      filters.searchQuery.trim() !== "" ||
      filters.categories.size > 0 ||
      filters.states.size > 0 ||
      filters.reactivityLevels.size > 0 ||
      filters.blocks.size > 0 ||
      filters.atomicMassRange[0] !== defaultFilters.atomicMassRange[0] ||
      filters.atomicMassRange[1] !== defaultFilters.atomicMassRange[1] ||
      filters.densityRange !== null
    );
  }, [filters]);

  return {
    filters,
    debouncedFilters,
    filteredElements,
    facetCounts,
    bounds,
    sortBy,
    sortOrder,
    hasActiveFilters,
    setSearchQuery,
    toggleCategory,
    toggleState,
    toggleReactivity,
    toggleBlock,
    setAtomicMassRange,
    setDensityRange,
    setSortBy,
    setSortOrder,
    clearFilters,
    clearSearchQuery,
  };
}

export type ElementFiltersHook = ReturnType<typeof useElementFilters>;
