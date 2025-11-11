import { useState, useMemo, useCallback } from 'react';
import { Element, ElementCategory, ElementState, ElectronBlock, elements } from '@/lib/elements';

export interface PeriodicFilters {
  search: string;
  categories: ElementCategory[];
  massRange: [number, number];
  densityRange: [number, number];
  reactivity: ('low' | 'medium' | 'high' | 'noble')[];
  states: ElementState[];
  blocks: ElectronBlock[];
}

const MAX_MASS = 294;
const MAX_DENSITY = 23;

const defaultFilters: PeriodicFilters = {
  search: '',
  categories: [],
  massRange: [0, MAX_MASS],
  densityRange: [0, MAX_DENSITY],
  reactivity: [],
  states: [],
  blocks: [],
};

export function usePeriodicFilters() {
  const [filters, setFilters] = useState<PeriodicFilters>(defaultFilters);

  const filteredElements = useMemo(() => {
    return elements.filter((element) => {
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        if (
          !element.symbol.toLowerCase().includes(searchLower) &&
          !element.name.toLowerCase().includes(searchLower)
        ) {
          return false;
        }
      }

      if (filters.categories.length > 0 && !filters.categories.includes(element.category)) {
        return false;
      }

      if (element.atomicMass < filters.massRange[0] || element.atomicMass > filters.massRange[1]) {
        return false;
      }

      if (element.density !== null) {
        if (element.density < filters.densityRange[0] || element.density > filters.densityRange[1]) {
          return false;
        }
      }

      if (filters.reactivity.length > 0 && !filters.reactivity.includes(element.reactivity)) {
        return false;
      }

      if (filters.states.length > 0 && !filters.states.includes(element.state)) {
        return false;
      }

      if (filters.blocks.length > 0 && !filters.blocks.includes(element.block)) {
        return false;
      }

      return true;
    });
  }, [filters]);

  const updateSearch = useCallback((search: string) => {
    setFilters((prev) => ({ ...prev, search }));
  }, []);

  const toggleCategory = useCallback((category: ElementCategory) => {
    setFilters((prev) => {
      const categories = prev.categories.includes(category)
        ? prev.categories.filter((c) => c !== category)
        : [...prev.categories, category];
      return { ...prev, categories };
    });
  }, []);

  const setMassRange = useCallback((range: [number, number]) => {
    setFilters((prev) => ({ ...prev, massRange: range }));
  }, []);

  const setDensityRange = useCallback((range: [number, number]) => {
    setFilters((prev) => ({ ...prev, densityRange: range }));
  }, []);

  const toggleReactivity = useCallback((level: 'low' | 'medium' | 'high' | 'noble') => {
    setFilters((prev) => {
      const reactivity = prev.reactivity.includes(level)
        ? prev.reactivity.filter((r) => r !== level)
        : [...prev.reactivity, level];
      return { ...prev, reactivity };
    });
  }, []);

  const toggleState = useCallback((state: ElementState) => {
    setFilters((prev) => {
      const states = prev.states.includes(state)
        ? prev.states.filter((s) => s !== state)
        : [...prev.states, state];
      return { ...prev, states };
    });
  }, []);

  const toggleBlock = useCallback((block: ElectronBlock) => {
    setFilters((prev) => {
      const blocks = prev.blocks.includes(block)
        ? prev.blocks.filter((b) => b !== block)
        : [...prev.blocks, block];
      return { ...prev, blocks };
    });
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(defaultFilters);
  }, []);

  const hasActiveFilters = useMemo(() => {
    return (
      filters.search !== '' ||
      filters.categories.length > 0 ||
      filters.massRange[0] !== 0 ||
      filters.massRange[1] !== MAX_MASS ||
      filters.densityRange[0] !== 0 ||
      filters.densityRange[1] !== MAX_DENSITY ||
      filters.reactivity.length > 0 ||
      filters.states.length > 0 ||
      filters.blocks.length > 0
    );
  }, [filters]);

  return {
    filters,
    filteredElements,
    updateSearch,
    toggleCategory,
    setMassRange,
    setDensityRange,
    toggleReactivity,
    toggleState,
    toggleBlock,
    resetFilters,
    hasActiveFilters,
    maxMass: MAX_MASS,
    maxDensity: MAX_DENSITY,
  };
}
