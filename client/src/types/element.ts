export type ElementBlock = "s" | "p" | "d" | "f" | "g" | "unknown";

export type ElementStateSlug = "solid" | "liquid" | "gas" | "plasma" | "unknown" | "synthetic";

export type ReactivityLevel =
  | "very-low"
  | "low"
  | "moderate"
  | "high"
  | "very-high"
  | "inert";

export type ElementCategorySlug =
  | "alkali-metal"
  | "alkaline-earth-metal"
  | "lanthanide"
  | "actinide"
  | "transition-metal"
  | "post-transition-metal"
  | "metalloid"
  | "nonmetal"
  | "halogen"
  | "noble-gas"
  | "unknown";

export interface ElementCategoryMeta {
  slug: ElementCategorySlug;
  label: string;
  description: string;
  /** Tailwind/shadcn utility class token (e.g., background + text colour pair). */
  colorClass: string;
}

export interface ElementStateMeta {
  slug: ElementStateSlug;
  label: string;
  description: string;
  colorClass: string;
}

export interface ReactivityMeta {
  level: ReactivityLevel;
  label: string;
  description: string;
  colorClass: string;
}

export interface ElementDiscoveryInfo {
  year?: number | null;
  discoverer?: string | null;
  location?: string | null;
  details?: string | null;
}

export interface PeriodicElement {
  atomicNumber: number;
  symbol: string;
  name: string;
  category: ElementCategorySlug;
  block: ElementBlock;
  group?: number | null;
  period: number;
  atomicMass: number;
  /**
   * Full electron configuration using noble gas notation where available.
   */
  electronConfiguration: string;
  standardState: ElementStateSlug;
  density?: number | null;
  meltingPoint?: number | null;
  boilingPoint?: number | null;
  electronegativity?: number | null;
  ionizationEnergy?: number | null;
  reactivity: ReactivityLevel;
  /** Oxidation states expressed as a sorted list. */
  oxidationStates?: number[];
  discovery: ElementDiscoveryInfo;
  summary: string;
  sources: string[];
  tags: string[];
}

export interface ElementDatasetMetadata {
  categories: Record<ElementCategorySlug, ElementCategoryMeta>;
  states: Record<ElementStateSlug, ElementStateMeta>;
  reactivity: Record<ReactivityLevel, ReactivityMeta>;
}

export interface ElementDataset {
  metadata: ElementDatasetMetadata;
  elements: PeriodicElement[];
}
