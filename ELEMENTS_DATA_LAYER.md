# Elements Data Layer Documentation

## Overview

This data layer provides a comprehensive, type-safe implementation for working with periodic table elements in a React application. It includes types, data, filtering utilities, and hooks for managing element filtering state.

## Structure

### 1. Type Definitions (`client/src/types/element.ts`)

Defines TypeScript interfaces and types for:
- **Element properties**: atomic number, symbol, name, mass, electron configuration, etc.
- **Categories**: alkali-metal, noble-gas, halogen, transition-metal, etc.
- **States**: solid, liquid, gas, plasma, synthetic, unknown
- **Reactivity levels**: inert, very-low, low, moderate, high, very-high
- **Blocks**: s, p, d, f, g, unknown
- **Metadata structures**: category/state/reactivity metadata with labels, descriptions, and color classes

### 2. Dataset (`client/src/data/elements.ts`)

Contains:
- **118 periodic table elements** with complete metadata
- **Category metadata**: labels, descriptions, Tailwind color classes
- **State metadata**: standard state information with styling
- **Reactivity metadata**: reactivity level definitions
- **Lookup functions**: `getElementBySymbol()`, `getElementByNumber()`, `getElementByName()`

**Data Source**: [Periodic-Table-JSON](https://github.com/Bowserinator/Periodic-Table-JSON)

**Units**:
- Density: g/cm³
- Temperature: Kelvin (K)
- Energy: kJ/mol or eV

### 3. Filter Utilities (`client/src/lib/filters.ts`)

Provides functions for:
- **Filtering**: by search query, category, state, reactivity, block, atomic mass range, density range
- **Combining filters**: apply multiple filters simultaneously
- **Facet counting**: compute counts for each filter option
- **Bounds computation**: calculate global min/max for numeric ranges
- **Sorting**: sort elements by atomic number, name, mass, or density

### 4. React Hook (`client/src/hooks/useElementFilters.ts`)

A custom hook that:
- Manages filter state (categories, states, reactivity, ranges, search query)
- Provides debounced search (300ms default, configurable)
- Computes filtered results with memoization
- Exposes facet counts for UI feedback
- Includes toggle functions for all filter types
- Supports sorting and sort order management
- Tracks active filter state

### 5. Tests (`client/src/lib/__tests__/`)

Two test suites with 29 tests covering:
- **Filter logic**: search, category, range, combined filters
- **Data integrity**: 118 elements, unique symbols/names, valid properties
- **Lookup functions**: case-insensitive search by symbol, name, number
- **Well-known elements**: correct data for H, C, Fe, Au, noble gases, halogens, alkali metals

## Usage Examples

### Basic Filtering

```typescript
import { useElementFilters } from '@/hooks/useElementFilters';

function ElementList() {
  const {
    filteredElements,
    toggleCategory,
    setSearchQuery,
  } = useElementFilters();

  return (
    <div>
      <input
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search..."
      />
      <button onClick={() => toggleCategory('noble-gas')}>
        Noble Gases
      </button>
      {filteredElements.map((el) => (
        <div key={el.atomicNumber}>{el.name}</div>
      ))}
    </div>
  );
}
```

### With Facet Counts

```typescript
const { facetCounts, toggleCategory } = useElementFilters();

Object.entries(elementMetadata.categories).map(([slug, meta]) => (
  <button onClick={() => toggleCategory(slug)}>
    {meta.label} ({facetCounts.categories[slug]})
  </button>
));
```

### Range Filtering

```typescript
const { setAtomicMassRange, bounds } = useElementFilters();

// Filter to lightweight elements
setAtomicMassRange([bounds.atomicMass.min, 40]);
```

### Combining Filters

```typescript
const {
  toggleCategory,
  toggleState,
  setAtomicMassRange,
  filteredElements,
} = useElementFilters();

// Find solid transition metals under atomic mass 100
toggleCategory('transition-metal');
toggleState('solid');
setAtomicMassRange([1, 100]);
```

### Direct Data Access

```typescript
import { elements, getElementBySymbol } from '@/data/elements';

// Get all elements
const allElements = elements; // 118 elements

// Lookup specific element
const gold = getElementBySymbol('Au');
console.log(gold.atomicMass); // 196.96657
```

## Data Maintenance

### Regenerating the Dataset

To update the element data from the source:

```bash
node scripts/generate-elements.mjs
```

This will:
1. Fetch the latest data from the Periodic-Table-JSON repository
2. Filter to 118 officially recognized elements
3. Map categories and infer reactivity levels
4. Generate typed TypeScript exports

### Running Tests

```bash
npm test                # Run all tests once
npm run test:watch      # Watch mode
npm run test:ui         # Interactive UI
```

### Type Checking

```bash
npm run check
```

## Design Decisions

1. **Normalized Categories**: Raw data categories are mapped to consistent slugs (e.g., "diatomic nonmetal" → "nonmetal")

2. **Halogen Detection**: Elements in group 17 are automatically categorized as "halogen" even if source data says "nonmetal"

3. **Reactivity Inference**: Reactivity levels are inferred from category (noble gases = inert, alkali metals = very-high, etc.)

4. **Debounced Search**: Search query uses 300ms debounce to avoid excessive re-filtering during typing

5. **Facet Initialization**: All possible filter values are initialized to 0 to provide consistent UI feedback

6. **Memoization**: Filtered results and facet counts are memoized for performance

## API Reference

### `useElementFilters(options?)`

**Options**:
- `initialSearchQuery?: string` - Initial search term
- `debounceMs?: number` - Search debounce delay (default: 300)

**Returns**:
- `filteredElements: PeriodicElement[]` - Filtered and sorted elements
- `facetCounts: FacetCounts` - Counts for each filter option
- `filters: ElementFilters` - Current filter state
- `bounds: ElementFilterBounds` - Global min/max for ranges
- `sortBy: string` - Current sort field
- `sortOrder: "asc" | "desc"` - Current sort order
- `hasActiveFilters: boolean` - Whether any filters are active
- `setSearchQuery(query: string): void`
- `toggleCategory(category: ElementCategorySlug): void`
- `toggleState(state: ElementStateSlug): void`
- `toggleReactivity(level: ReactivityLevel): void`
- `toggleBlock(block: ElementBlock): void`
- `setAtomicMassRange(range: [number, number]): void`
- `setDensityRange(range: [number, number] | null): void`
- `setSortBy(field: string): void`
- `setSortOrder(order: "asc" | "desc"): void`
- `clearFilters(): void`
- `clearSearchQuery(): void`

## Example Component

See `client/src/examples/ElementFilterExample.tsx` for a complete example with:
- Search input with debouncing
- Category filter buttons with counts
- Results display with element cards
- Color-coded badges
- Clear filters functionality

## Integration Notes

- All types are exported from `@/types/element`
- Dataset exports from `@/data/elements`
- Filter utilities from `@/lib/filters`
- Hook from `@/hooks/useElementFilters`
- Convenience barrel export from `@/lib/elements`

## Future Enhancements

Potential additions:
- Oxidation state data (currently empty array)
- Discovery year parsing from available data
- Additional physical properties (atomic radius, covalent radius, van der Waals radius)
- Isotope information
- Natural abundance data
- Element applications and uses
- Spectral line data
