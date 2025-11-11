#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function mapCategory(rawCategory, element) {
  const mapping = {
    'alkali metal': 'alkali-metal',
    'alkaline earth metal': 'alkaline-earth-metal',
    'lanthanide': 'lanthanide',
    'actinide': 'actinide',
    'transition metal': 'transition-metal',
    'post-transition metal': 'post-transition-metal',
    'metalloid': 'metalloid',
    'diatomic nonmetal': 'nonmetal',
    'polyatomic nonmetal': 'nonmetal',
    'noble gas': 'noble-gas',
    'unknown, but predicted to be an alkali metal': 'unknown',
    'unknown, predicted to be noble gas': 'unknown',
    'unknown, probably metalloid': 'unknown',
    'unknown, probably post-transition metal': 'unknown',
    'unknown, probably transition metal': 'unknown',
  };
  let slug = mapping[rawCategory] || 'unknown';

  if (slug === 'nonmetal' && element.group === 17) {
    slug = 'halogen';
  }

  if (slug === 'unknown' && element.group === 1 && element.number !== 1) {
    slug = 'alkali-metal';
  }

  return slug;
}

function mapPhaseToState(phase) {
  const mapping = {
    'Gas': 'gas',
    'Liquid': 'liquid',
    'Solid': 'solid',
  };
  return mapping[phase] || 'unknown';
}

function inferReactivity(category, element) {
  const { symbol } = element;
  
  if (category === 'noble-gas') return 'inert';
  if (category === 'alkali-metal' || category === 'alkaline-earth-metal') {
    return 'very-high';
  }
  if (category === 'halogen') return 'high';
  if (category === 'nonmetal') {
    if (['F', 'O', 'Cl'].includes(symbol)) return 'high';
    return 'moderate';
  }
  if (category === 'transition-metal') return 'moderate';
  if (category === 'post-transition-metal' || category === 'metalloid') {
    return 'low';
  }
  if (category === 'lanthanide' || category === 'actinide') {
    return 'moderate';
  }
  return 'low';
}

function parseValue(val) {
  if (val == null || val === undefined) return null;
  if (typeof val === 'number') return val;
  if (typeof val === 'string') {
    const sanitized = val.replace(/[^0-9+\-.eE]/g, '');
    const parsed = Number.parseFloat(sanitized);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

const sourceData = JSON.parse(fs.readFileSync('/tmp/periodic.json', 'utf8'));

const elements = sourceData.elements
  .filter((el) => el.number <= 118)
  .sort((a, b) => a.number - b.number)
  .map((el) => {
    const category = mapCategory(el.category, el);
    const standardState = mapPhaseToState(el.phase);
    const reactivity = inferReactivity(category, el);

    return {
      atomicNumber: el.number,
      symbol: el.symbol,
      name: el.name,
      category,
      block: el.block || 'unknown',
      group: el.group || null,
      period: el.period,
      atomicMass: el.atomic_mass,
      electronConfiguration: el.electron_configuration || '',
      standardState,
      density: parseValue(el.density),
      meltingPoint: parseValue(el.melt),
      boilingPoint: parseValue(el.boil),
      electronegativity: el.electronegativity_pauling || null,
      ionizationEnergy: el.ionization_energies?.[0] || null,
      reactivity,
      oxidationStates: [],
      discovery: {
        year: null,
        discoverer: el.discovered_by || null,
        location: null,
        details: null,
      },
      summary: el.summary || '',
      sources: el.source ? [el.source] : [],
      tags: Array.from(
        new Set(
          [category, standardState, reactivity, el.block || 'unknown'].filter(
            Boolean
          )
        )
      ),
    };
  });

const output = {
  metadata: {
    categories: {
      'alkali-metal': {
        slug: 'alkali-metal',
        label: 'Alkali Metal',
        description: 'Highly reactive metals in group 1',
        colorClass: 'bg-red-100 text-red-900 dark:bg-red-950 dark:text-red-100',
      },
      'alkaline-earth-metal': {
        slug: 'alkaline-earth-metal',
        label: 'Alkaline Earth Metal',
        description: 'Reactive metals in group 2',
        colorClass: 'bg-orange-100 text-orange-900 dark:bg-orange-950 dark:text-orange-100',
      },
      'lanthanide': {
        slug: 'lanthanide',
        label: 'Lanthanide',
        description: 'Rare earth elements with atomic numbers 57-71',
        colorClass: 'bg-purple-100 text-purple-900 dark:bg-purple-950 dark:text-purple-100',
      },
      'actinide': {
        slug: 'actinide',
        label: 'Actinide',
        description: 'Radioactive rare earth elements with atomic numbers 89-103',
        colorClass: 'bg-pink-100 text-pink-900 dark:bg-pink-950 dark:text-pink-100',
      },
      'transition-metal': {
        slug: 'transition-metal',
        label: 'Transition Metal',
        description: 'Metals in groups 3-12',
        colorClass: 'bg-yellow-100 text-yellow-900 dark:bg-yellow-950 dark:text-yellow-100',
      },
      'post-transition-metal': {
        slug: 'post-transition-metal',
        label: 'Post-Transition Metal',
        description: 'Softer metals with lower melting points',
        colorClass: 'bg-lime-100 text-lime-900 dark:bg-lime-950 dark:text-lime-100',
      },
      'metalloid': {
        slug: 'metalloid',
        label: 'Metalloid',
        description: 'Elements with properties between metals and nonmetals',
        colorClass: 'bg-teal-100 text-teal-900 dark:bg-teal-950 dark:text-teal-100',
      },
      'nonmetal': {
        slug: 'nonmetal',
        label: 'Nonmetal',
        description: 'Elements that lack metallic properties',
        colorClass: 'bg-green-100 text-green-900 dark:bg-green-950 dark:text-green-100',
      },
      'halogen': {
        slug: 'halogen',
        label: 'Halogen',
        description: 'Highly reactive nonmetals in group 17',
        colorClass: 'bg-cyan-100 text-cyan-900 dark:bg-cyan-950 dark:text-cyan-100',
      },
      'noble-gas': {
        slug: 'noble-gas',
        label: 'Noble Gas',
        description: 'Inert gases in group 18',
        colorClass: 'bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-100',
      },
      'unknown': {
        slug: 'unknown',
        label: 'Unknown',
        description: 'Elements with unknown or uncertain properties',
        colorClass: 'bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-100',
      },
    },
    states: {
      'solid': {
        slug: 'solid',
        label: 'Solid',
        description: 'Solid at standard conditions',
        colorClass: 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100',
      },
      'liquid': {
        slug: 'liquid',
        label: 'Liquid',
        description: 'Liquid at standard conditions',
        colorClass: 'bg-blue-100 text-blue-900 dark:bg-blue-900 dark:text-blue-100',
      },
      'gas': {
        slug: 'gas',
        label: 'Gas',
        description: 'Gas at standard conditions',
        colorClass: 'bg-sky-100 text-sky-900 dark:bg-sky-900 dark:text-sky-100',
      },
      'plasma': {
        slug: 'plasma',
        label: 'Plasma',
        description: 'Plasma at standard conditions',
        colorClass: 'bg-violet-100 text-violet-900 dark:bg-violet-900 dark:text-violet-100',
      },
      'unknown': {
        slug: 'unknown',
        label: 'Unknown',
        description: 'Unknown state',
        colorClass: 'bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-100',
      },
      'synthetic': {
        slug: 'synthetic',
        label: 'Synthetic',
        description: 'Synthetically produced',
        colorClass: 'bg-purple-100 text-purple-900 dark:bg-purple-900 dark:text-purple-100',
      },
    },
    reactivity: {
      'very-low': {
        level: 'very-low',
        label: 'Very Low',
        description: 'Minimal reactivity under normal conditions',
        colorClass: 'bg-green-100 text-green-900 dark:bg-green-950 dark:text-green-100',
      },
      'low': {
        level: 'low',
        label: 'Low',
        description: 'Low reactivity',
        colorClass: 'bg-lime-100 text-lime-900 dark:bg-lime-950 dark:text-lime-100',
      },
      'moderate': {
        level: 'moderate',
        label: 'Moderate',
        description: 'Moderate reactivity',
        colorClass: 'bg-yellow-100 text-yellow-900 dark:bg-yellow-950 dark:text-yellow-100',
      },
      'high': {
        level: 'high',
        label: 'High',
        description: 'High reactivity',
        colorClass: 'bg-orange-100 text-orange-900 dark:bg-orange-950 dark:text-orange-100',
      },
      'very-high': {
        level: 'very-high',
        label: 'Very High',
        description: 'Extremely reactive',
        colorClass: 'bg-red-100 text-red-900 dark:bg-red-950 dark:text-red-100',
      },
      'inert': {
        level: 'inert',
        label: 'Inert',
        description: 'Virtually no reactivity',
        colorClass: 'bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-100',
      },
    },
  },
  elements,
};

const outputPath = path.join(__dirname, '..', 'client', 'src', 'data', 'elements.ts');
const tsContent = `/**
 * Periodic Table Dataset
 * 
 * Data source: https://github.com/Bowserinator/Periodic-Table-JSON
 * Generated: ${new Date().toISOString()}
 * 
 * Contains all 118 elements with metadata including:
 * - Atomic properties (number, mass, electron configuration)
 * - Physical properties (density, melting/boiling points)
 * - Chemical properties (electronegativity, ionization energy, reactivity)
 * - Discovery information
 * 
 * Units:
 * - Density: g/cm³
 * - Temperature: Kelvin (K)
 * - Energy: kJ/mol or eV where specified
 */

import type { ElementDataset } from "@/types/element";

export const elementDataset: ElementDataset = ${JSON.stringify(output, null, 2)} as const;

export const elements = elementDataset.elements;
export const elementMetadata = elementDataset.metadata;

export function getElementBySymbol(symbol: string) {
  return elements.find((el) => el.symbol.toLowerCase() === symbol.toLowerCase());
}

export function getElementByNumber(atomicNumber: number) {
  return elements.find((el) => el.atomicNumber === atomicNumber);
}

export function getElementByName(name: string) {
  return elements.find((el) => el.name.toLowerCase() === name.toLowerCase());
}
`;

fs.writeFileSync(outputPath, tsContent);

console.log(`✅ Generated ${elements.length} elements`);
console.log(`📁 Written to ${outputPath}`);
console.log(`📊 Categories: ${Object.keys(output.metadata.categories).length}`);
console.log(`📊 States: ${Object.keys(output.metadata.states).length}`);
console.log(`📊 Reactivity levels: ${Object.keys(output.metadata.reactivity).length}`);
