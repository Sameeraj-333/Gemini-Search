export type ElementCategory =
  | 'alkali-metal'
  | 'alkaline-earth-metal'
  | 'transition-metal'
  | 'post-transition-metal'
  | 'metalloid'
  | 'nonmetal'
  | 'halogen'
  | 'noble-gas'
  | 'lanthanide'
  | 'actinide';

export type ElementState = 'solid' | 'liquid' | 'gas' | 'unknown';

export type ElectronBlock = 's' | 'p' | 'd' | 'f';

export interface Element {
  atomicNumber: number;
  symbol: string;
  name: string;
  atomicMass: number;
  category: ElementCategory;
  period: number;
  group: number | null;
  density: number | null;
  state: ElementState;
  electronConfiguration: string;
  block: ElectronBlock;
  reactivity: 'low' | 'medium' | 'high' | 'noble';
}

export const CATEGORY_COLORS: Record<ElementCategory, string> = {
  'alkali-metal': 'bg-red-500',
  'alkaline-earth-metal': 'bg-orange-500',
  'transition-metal': 'bg-yellow-500',
  'post-transition-metal': 'bg-green-500',
  'metalloid': 'bg-teal-500',
  'nonmetal': 'bg-blue-500',
  'halogen': 'bg-purple-500',
  'noble-gas': 'bg-pink-500',
  'lanthanide': 'bg-indigo-500',
  'actinide': 'bg-violet-500',
};

export const CATEGORY_LABELS: Record<ElementCategory, string> = {
  'alkali-metal': 'Alkali Metal',
  'alkaline-earth-metal': 'Alkaline Earth Metal',
  'transition-metal': 'Transition Metal',
  'post-transition-metal': 'Post-Transition Metal',
  'metalloid': 'Metalloid',
  'nonmetal': 'Nonmetal',
  'halogen': 'Halogen',
  'noble-gas': 'Noble Gas',
  'lanthanide': 'Lanthanide',
  'actinide': 'Actinide',
};

export const elements: Element[] = [
  { atomicNumber: 1, symbol: 'H', name: 'Hydrogen', atomicMass: 1.008, category: 'nonmetal', period: 1, group: 1, density: 0.00009, state: 'gas', electronConfiguration: '1s¹', block: 's', reactivity: 'high' },
  { atomicNumber: 2, symbol: 'He', name: 'Helium', atomicMass: 4.003, category: 'noble-gas', period: 1, group: 18, density: 0.00018, state: 'gas', electronConfiguration: '1s²', block: 's', reactivity: 'noble' },
  { atomicNumber: 3, symbol: 'Li', name: 'Lithium', atomicMass: 6.941, category: 'alkali-metal', period: 2, group: 1, density: 0.534, state: 'solid', electronConfiguration: '[He] 2s¹', block: 's', reactivity: 'high' },
  { atomicNumber: 4, symbol: 'Be', name: 'Beryllium', atomicMass: 9.012, category: 'alkaline-earth-metal', period: 2, group: 2, density: 1.85, state: 'solid', electronConfiguration: '[He] 2s²', block: 's', reactivity: 'low' },
  { atomicNumber: 5, symbol: 'B', name: 'Boron', atomicMass: 10.81, category: 'metalloid', period: 2, group: 13, density: 2.34, state: 'solid', electronConfiguration: '[He] 2s² 2p¹', block: 'p', reactivity: 'low' },
  { atomicNumber: 6, symbol: 'C', name: 'Carbon', atomicMass: 12.01, category: 'nonmetal', period: 2, group: 14, density: 2.27, state: 'solid', electronConfiguration: '[He] 2s² 2p²', block: 'p', reactivity: 'medium' },
  { atomicNumber: 7, symbol: 'N', name: 'Nitrogen', atomicMass: 14.01, category: 'nonmetal', period: 2, group: 15, density: 0.0013, state: 'gas', electronConfiguration: '[He] 2s² 2p³', block: 'p', reactivity: 'medium' },
  { atomicNumber: 8, symbol: 'O', name: 'Oxygen', atomicMass: 16.00, category: 'nonmetal', period: 2, group: 16, density: 0.0014, state: 'gas', electronConfiguration: '[He] 2s² 2p⁴', block: 'p', reactivity: 'high' },
  { atomicNumber: 9, symbol: 'F', name: 'Fluorine', atomicMass: 19.00, category: 'halogen', period: 2, group: 17, density: 0.0017, state: 'gas', electronConfiguration: '[He] 2s² 2p⁵', block: 'p', reactivity: 'high' },
  { atomicNumber: 10, symbol: 'Ne', name: 'Neon', atomicMass: 20.18, category: 'noble-gas', period: 2, group: 18, density: 0.0009, state: 'gas', electronConfiguration: '[He] 2s² 2p⁶', block: 'p', reactivity: 'noble' },
  { atomicNumber: 11, symbol: 'Na', name: 'Sodium', atomicMass: 22.99, category: 'alkali-metal', period: 3, group: 1, density: 0.971, state: 'solid', electronConfiguration: '[Ne] 3s¹', block: 's', reactivity: 'high' },
  { atomicNumber: 12, symbol: 'Mg', name: 'Magnesium', atomicMass: 24.31, category: 'alkaline-earth-metal', period: 3, group: 2, density: 1.74, state: 'solid', electronConfiguration: '[Ne] 3s²', block: 's', reactivity: 'medium' },
  { atomicNumber: 13, symbol: 'Al', name: 'Aluminum', atomicMass: 26.98, category: 'post-transition-metal', period: 3, group: 13, density: 2.70, state: 'solid', electronConfiguration: '[Ne] 3s² 3p¹', block: 'p', reactivity: 'medium' },
  { atomicNumber: 14, symbol: 'Si', name: 'Silicon', atomicMass: 28.09, category: 'metalloid', period: 3, group: 14, density: 2.33, state: 'solid', electronConfiguration: '[Ne] 3s² 3p²', block: 'p', reactivity: 'low' },
  { atomicNumber: 15, symbol: 'P', name: 'Phosphorus', atomicMass: 30.97, category: 'nonmetal', period: 3, group: 15, density: 1.82, state: 'solid', electronConfiguration: '[Ne] 3s² 3p³', block: 'p', reactivity: 'high' },
  { atomicNumber: 16, symbol: 'S', name: 'Sulfur', atomicMass: 32.07, category: 'nonmetal', period: 3, group: 16, density: 2.07, state: 'solid', electronConfiguration: '[Ne] 3s² 3p⁴', block: 'p', reactivity: 'medium' },
  { atomicNumber: 17, symbol: 'Cl', name: 'Chlorine', atomicMass: 35.45, category: 'halogen', period: 3, group: 17, density: 0.0032, state: 'gas', electronConfiguration: '[Ne] 3s² 3p⁵', block: 'p', reactivity: 'high' },
  { atomicNumber: 18, symbol: 'Ar', name: 'Argon', atomicMass: 39.95, category: 'noble-gas', period: 3, group: 18, density: 0.0018, state: 'gas', electronConfiguration: '[Ne] 3s² 3p⁶', block: 'p', reactivity: 'noble' },
  { atomicNumber: 19, symbol: 'K', name: 'Potassium', atomicMass: 39.10, category: 'alkali-metal', period: 4, group: 1, density: 0.862, state: 'solid', electronConfiguration: '[Ar] 4s¹', block: 's', reactivity: 'high' },
  { atomicNumber: 20, symbol: 'Ca', name: 'Calcium', atomicMass: 40.08, category: 'alkaline-earth-metal', period: 4, group: 2, density: 1.54, state: 'solid', electronConfiguration: '[Ar] 4s²', block: 's', reactivity: 'medium' },
  { atomicNumber: 21, symbol: 'Sc', name: 'Scandium', atomicMass: 44.96, category: 'transition-metal', period: 4, group: 3, density: 2.99, state: 'solid', electronConfiguration: '[Ar] 3d¹ 4s²', block: 'd', reactivity: 'medium' },
  { atomicNumber: 22, symbol: 'Ti', name: 'Titanium', atomicMass: 47.87, category: 'transition-metal', period: 4, group: 4, density: 4.54, state: 'solid', electronConfiguration: '[Ar] 3d² 4s²', block: 'd', reactivity: 'low' },
  { atomicNumber: 23, symbol: 'V', name: 'Vanadium', atomicMass: 50.94, category: 'transition-metal', period: 4, group: 5, density: 6.11, state: 'solid', electronConfiguration: '[Ar] 3d³ 4s²', block: 'd', reactivity: 'low' },
  { atomicNumber: 24, symbol: 'Cr', name: 'Chromium', atomicMass: 52.00, category: 'transition-metal', period: 4, group: 6, density: 7.15, state: 'solid', electronConfiguration: '[Ar] 3d⁵ 4s¹', block: 'd', reactivity: 'low' },
  { atomicNumber: 25, symbol: 'Mn', name: 'Manganese', atomicMass: 54.94, category: 'transition-metal', period: 4, group: 7, density: 7.44, state: 'solid', electronConfiguration: '[Ar] 3d⁵ 4s²', block: 'd', reactivity: 'medium' },
  { atomicNumber: 26, symbol: 'Fe', name: 'Iron', atomicMass: 55.85, category: 'transition-metal', period: 4, group: 8, density: 7.87, state: 'solid', electronConfiguration: '[Ar] 3d⁶ 4s²', block: 'd', reactivity: 'medium' },
  { atomicNumber: 27, symbol: 'Co', name: 'Cobalt', atomicMass: 58.93, category: 'transition-metal', period: 4, group: 9, density: 8.90, state: 'solid', electronConfiguration: '[Ar] 3d⁷ 4s²', block: 'd', reactivity: 'medium' },
  { atomicNumber: 28, symbol: 'Ni', name: 'Nickel', atomicMass: 58.69, category: 'transition-metal', period: 4, group: 10, density: 8.91, state: 'solid', electronConfiguration: '[Ar] 3d⁸ 4s²', block: 'd', reactivity: 'low' },
  { atomicNumber: 29, symbol: 'Cu', name: 'Copper', atomicMass: 63.55, category: 'transition-metal', period: 4, group: 11, density: 8.96, state: 'solid', electronConfiguration: '[Ar] 3d¹⁰ 4s¹', block: 'd', reactivity: 'low' },
  { atomicNumber: 30, symbol: 'Zn', name: 'Zinc', atomicMass: 65.38, category: 'transition-metal', period: 4, group: 12, density: 7.13, state: 'solid', electronConfiguration: '[Ar] 3d¹⁰ 4s²', block: 'd', reactivity: 'low' },
  { atomicNumber: 31, symbol: 'Ga', name: 'Gallium', atomicMass: 69.72, category: 'post-transition-metal', period: 4, group: 13, density: 5.91, state: 'solid', electronConfiguration: '[Ar] 3d¹⁰ 4s² 4p¹', block: 'p', reactivity: 'low' },
  { atomicNumber: 32, symbol: 'Ge', name: 'Germanium', atomicMass: 72.63, category: 'metalloid', period: 4, group: 14, density: 5.32, state: 'solid', electronConfiguration: '[Ar] 3d¹⁰ 4s² 4p²', block: 'p', reactivity: 'low' },
  { atomicNumber: 33, symbol: 'As', name: 'Arsenic', atomicMass: 74.92, category: 'metalloid', period: 4, group: 15, density: 5.78, state: 'solid', electronConfiguration: '[Ar] 3d¹⁰ 4s² 4p³', block: 'p', reactivity: 'medium' },
  { atomicNumber: 34, symbol: 'Se', name: 'Selenium', atomicMass: 78.96, category: 'nonmetal', period: 4, group: 16, density: 4.81, state: 'solid', electronConfiguration: '[Ar] 3d¹⁰ 4s² 4p⁴', block: 'p', reactivity: 'medium' },
  { atomicNumber: 35, symbol: 'Br', name: 'Bromine', atomicMass: 79.90, category: 'halogen', period: 4, group: 17, density: 3.12, state: 'liquid', electronConfiguration: '[Ar] 3d¹⁰ 4s² 4p⁵', block: 'p', reactivity: 'high' },
  { atomicNumber: 36, symbol: 'Kr', name: 'Krypton', atomicMass: 83.80, category: 'noble-gas', period: 4, group: 18, density: 0.0037, state: 'gas', electronConfiguration: '[Ar] 3d¹⁰ 4s² 4p⁶', block: 'p', reactivity: 'noble' },
  { atomicNumber: 37, symbol: 'Rb', name: 'Rubidium', atomicMass: 85.47, category: 'alkali-metal', period: 5, group: 1, density: 1.53, state: 'solid', electronConfiguration: '[Kr] 5s¹', block: 's', reactivity: 'high' },
  { atomicNumber: 38, symbol: 'Sr', name: 'Strontium', atomicMass: 87.62, category: 'alkaline-earth-metal', period: 5, group: 2, density: 2.64, state: 'solid', electronConfiguration: '[Kr] 5s²', block: 's', reactivity: 'medium' },
  { atomicNumber: 39, symbol: 'Y', name: 'Yttrium', atomicMass: 88.91, category: 'transition-metal', period: 5, group: 3, density: 4.47, state: 'solid', electronConfiguration: '[Kr] 4d¹ 5s²', block: 'd', reactivity: 'medium' },
  { atomicNumber: 40, symbol: 'Zr', name: 'Zirconium', atomicMass: 91.22, category: 'transition-metal', period: 5, group: 4, density: 6.52, state: 'solid', electronConfiguration: '[Kr] 4d² 5s²', block: 'd', reactivity: 'low' },
  { atomicNumber: 41, symbol: 'Nb', name: 'Niobium', atomicMass: 92.91, category: 'transition-metal', period: 5, group: 5, density: 8.57, state: 'solid', electronConfiguration: '[Kr] 4d⁴ 5s¹', block: 'd', reactivity: 'low' },
  { atomicNumber: 42, symbol: 'Mo', name: 'Molybdenum', atomicMass: 95.95, category: 'transition-metal', period: 5, group: 6, density: 10.22, state: 'solid', electronConfiguration: '[Kr] 4d⁵ 5s¹', block: 'd', reactivity: 'low' },
  { atomicNumber: 43, symbol: 'Tc', name: 'Technetium', atomicMass: 98, category: 'transition-metal', period: 5, group: 7, density: 11.5, state: 'solid', electronConfiguration: '[Kr] 4d⁵ 5s²', block: 'd', reactivity: 'medium' },
  { atomicNumber: 44, symbol: 'Ru', name: 'Ruthenium', atomicMass: 101.07, category: 'transition-metal', period: 5, group: 8, density: 12.37, state: 'solid', electronConfiguration: '[Kr] 4d⁷ 5s¹', block: 'd', reactivity: 'low' },
  { atomicNumber: 45, symbol: 'Rh', name: 'Rhodium', atomicMass: 102.91, category: 'transition-metal', period: 5, group: 9, density: 12.41, state: 'solid', electronConfiguration: '[Kr] 4d⁸ 5s¹', block: 'd', reactivity: 'low' },
  { atomicNumber: 46, symbol: 'Pd', name: 'Palladium', atomicMass: 106.42, category: 'transition-metal', period: 5, group: 10, density: 12.02, state: 'solid', electronConfiguration: '[Kr] 4d¹⁰', block: 'd', reactivity: 'low' },
  { atomicNumber: 47, symbol: 'Ag', name: 'Silver', atomicMass: 107.87, category: 'transition-metal', period: 5, group: 11, density: 10.49, state: 'solid', electronConfiguration: '[Kr] 4d¹⁰ 5s¹', block: 'd', reactivity: 'low' },
  { atomicNumber: 48, symbol: 'Cd', name: 'Cadmium', atomicMass: 112.41, category: 'transition-metal', period: 5, group: 12, density: 8.69, state: 'solid', electronConfiguration: '[Kr] 4d¹⁰ 5s²', block: 'd', reactivity: 'low' },
  { atomicNumber: 49, symbol: 'In', name: 'Indium', atomicMass: 114.82, category: 'post-transition-metal', period: 5, group: 13, density: 7.31, state: 'solid', electronConfiguration: '[Kr] 4d¹⁰ 5s² 5p¹', block: 'p', reactivity: 'low' },
  { atomicNumber: 50, symbol: 'Sn', name: 'Tin', atomicMass: 118.71, category: 'post-transition-metal', period: 5, group: 14, density: 7.29, state: 'solid', electronConfiguration: '[Kr] 4d¹⁰ 5s² 5p²', block: 'p', reactivity: 'low' },
  { atomicNumber: 51, symbol: 'Sb', name: 'Antimony', atomicMass: 121.76, category: 'metalloid', period: 5, group: 15, density: 6.68, state: 'solid', electronConfiguration: '[Kr] 4d¹⁰ 5s² 5p³', block: 'p', reactivity: 'low' },
  { atomicNumber: 52, symbol: 'Te', name: 'Tellurium', atomicMass: 127.60, category: 'metalloid', period: 5, group: 16, density: 6.23, state: 'solid', electronConfiguration: '[Kr] 4d¹⁰ 5s² 5p⁴', block: 'p', reactivity: 'low' },
  { atomicNumber: 53, symbol: 'I', name: 'Iodine', atomicMass: 126.90, category: 'halogen', period: 5, group: 17, density: 4.93, state: 'solid', electronConfiguration: '[Kr] 4d¹⁰ 5s² 5p⁵', block: 'p', reactivity: 'high' },
  { atomicNumber: 54, symbol: 'Xe', name: 'Xenon', atomicMass: 131.29, category: 'noble-gas', period: 5, group: 18, density: 0.0059, state: 'gas', electronConfiguration: '[Kr] 4d¹⁰ 5s² 5p⁶', block: 'p', reactivity: 'noble' },
  { atomicNumber: 55, symbol: 'Cs', name: 'Cesium', atomicMass: 132.91, category: 'alkali-metal', period: 6, group: 1, density: 1.87, state: 'solid', electronConfiguration: '[Xe] 6s¹', block: 's', reactivity: 'high' },
  { atomicNumber: 56, symbol: 'Ba', name: 'Barium', atomicMass: 137.33, category: 'alkaline-earth-metal', period: 6, group: 2, density: 3.59, state: 'solid', electronConfiguration: '[Xe] 6s²', block: 's', reactivity: 'medium' },
  { atomicNumber: 57, symbol: 'La', name: 'Lanthanum', atomicMass: 138.91, category: 'lanthanide', period: 6, group: null, density: 6.15, state: 'solid', electronConfiguration: '[Xe] 5d¹ 6s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 58, symbol: 'Ce', name: 'Cerium', atomicMass: 140.12, category: 'lanthanide', period: 6, group: null, density: 6.77, state: 'solid', electronConfiguration: '[Xe] 4f¹ 5d¹ 6s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 59, symbol: 'Pr', name: 'Praseodymium', atomicMass: 140.91, category: 'lanthanide', period: 6, group: null, density: 6.77, state: 'solid', electronConfiguration: '[Xe] 4f³ 6s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 60, symbol: 'Nd', name: 'Neodymium', atomicMass: 144.24, category: 'lanthanide', period: 6, group: null, density: 7.01, state: 'solid', electronConfiguration: '[Xe] 4f⁴ 6s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 61, symbol: 'Pm', name: 'Promethium', atomicMass: 145, category: 'lanthanide', period: 6, group: null, density: 7.26, state: 'solid', electronConfiguration: '[Xe] 4f⁵ 6s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 62, symbol: 'Sm', name: 'Samarium', atomicMass: 150.36, category: 'lanthanide', period: 6, group: null, density: 7.52, state: 'solid', electronConfiguration: '[Xe] 4f⁶ 6s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 63, symbol: 'Eu', name: 'Europium', atomicMass: 151.96, category: 'lanthanide', period: 6, group: null, density: 5.24, state: 'solid', electronConfiguration: '[Xe] 4f⁷ 6s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 64, symbol: 'Gd', name: 'Gadolinium', atomicMass: 157.25, category: 'lanthanide', period: 6, group: null, density: 7.90, state: 'solid', electronConfiguration: '[Xe] 4f⁷ 5d¹ 6s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 65, symbol: 'Tb', name: 'Terbium', atomicMass: 158.93, category: 'lanthanide', period: 6, group: null, density: 8.23, state: 'solid', electronConfiguration: '[Xe] 4f⁹ 6s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 66, symbol: 'Dy', name: 'Dysprosium', atomicMass: 162.50, category: 'lanthanide', period: 6, group: null, density: 8.55, state: 'solid', electronConfiguration: '[Xe] 4f¹⁰ 6s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 67, symbol: 'Ho', name: 'Holmium', atomicMass: 164.93, category: 'lanthanide', period: 6, group: null, density: 8.80, state: 'solid', electronConfiguration: '[Xe] 4f¹¹ 6s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 68, symbol: 'Er', name: 'Erbium', atomicMass: 167.26, category: 'lanthanide', period: 6, group: null, density: 9.07, state: 'solid', electronConfiguration: '[Xe] 4f¹² 6s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 69, symbol: 'Tm', name: 'Thulium', atomicMass: 168.93, category: 'lanthanide', period: 6, group: null, density: 9.32, state: 'solid', electronConfiguration: '[Xe] 4f¹³ 6s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 70, symbol: 'Yb', name: 'Ytterbium', atomicMass: 173.05, category: 'lanthanide', period: 6, group: null, density: 6.90, state: 'solid', electronConfiguration: '[Xe] 4f¹⁴ 6s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 71, symbol: 'Lu', name: 'Lutetium', atomicMass: 174.97, category: 'lanthanide', period: 6, group: null, density: 9.84, state: 'solid', electronConfiguration: '[Xe] 4f¹⁴ 5d¹ 6s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 72, symbol: 'Hf', name: 'Hafnium', atomicMass: 178.49, category: 'transition-metal', period: 6, group: 4, density: 13.31, state: 'solid', electronConfiguration: '[Xe] 4f¹⁴ 5d² 6s²', block: 'd', reactivity: 'low' },
  { atomicNumber: 73, symbol: 'Ta', name: 'Tantalum', atomicMass: 180.95, category: 'transition-metal', period: 6, group: 5, density: 16.69, state: 'solid', electronConfiguration: '[Xe] 4f¹⁴ 5d³ 6s²', block: 'd', reactivity: 'low' },
  { atomicNumber: 74, symbol: 'W', name: 'Tungsten', atomicMass: 183.84, category: 'transition-metal', period: 6, group: 6, density: 19.25, state: 'solid', electronConfiguration: '[Xe] 4f¹⁴ 5d⁴ 6s²', block: 'd', reactivity: 'low' },
  { atomicNumber: 75, symbol: 'Re', name: 'Rhenium', atomicMass: 186.21, category: 'transition-metal', period: 6, group: 7, density: 21.02, state: 'solid', electronConfiguration: '[Xe] 4f¹⁴ 5d⁵ 6s²', block: 'd', reactivity: 'low' },
  { atomicNumber: 76, symbol: 'Os', name: 'Osmium', atomicMass: 190.23, category: 'transition-metal', period: 6, group: 8, density: 22.59, state: 'solid', electronConfiguration: '[Xe] 4f¹⁴ 5d⁶ 6s²', block: 'd', reactivity: 'low' },
  { atomicNumber: 77, symbol: 'Ir', name: 'Iridium', atomicMass: 192.22, category: 'transition-metal', period: 6, group: 9, density: 22.56, state: 'solid', electronConfiguration: '[Xe] 4f¹⁴ 5d⁷ 6s²', block: 'd', reactivity: 'low' },
  { atomicNumber: 78, symbol: 'Pt', name: 'Platinum', atomicMass: 195.08, category: 'transition-metal', period: 6, group: 10, density: 21.46, state: 'solid', electronConfiguration: '[Xe] 4f¹⁴ 5d⁹ 6s¹', block: 'd', reactivity: 'low' },
  { atomicNumber: 79, symbol: 'Au', name: 'Gold', atomicMass: 198.97, category: 'transition-metal', period: 6, group: 11, density: 19.30, state: 'solid', electronConfiguration: '[Xe] 4f¹⁴ 5d¹⁰ 6s¹', block: 'd', reactivity: 'low' },
  { atomicNumber: 80, symbol: 'Hg', name: 'Mercury', atomicMass: 200.59, category: 'transition-metal', period: 6, group: 12, density: 13.53, state: 'liquid', electronConfiguration: '[Xe] 4f¹⁴ 5d¹⁰ 6s²', block: 'd', reactivity: 'low' },
  { atomicNumber: 81, symbol: 'Tl', name: 'Thallium', atomicMass: 204.38, category: 'post-transition-metal', period: 6, group: 13, density: 11.85, state: 'solid', electronConfiguration: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹', block: 'p', reactivity: 'low' },
  { atomicNumber: 82, symbol: 'Pb', name: 'Lead', atomicMass: 207.2, category: 'post-transition-metal', period: 6, group: 14, density: 11.34, state: 'solid', electronConfiguration: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²', block: 'p', reactivity: 'low' },
  { atomicNumber: 83, symbol: 'Bi', name: 'Bismuth', atomicMass: 208.98, category: 'post-transition-metal', period: 6, group: 15, density: 9.79, state: 'solid', electronConfiguration: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³', block: 'p', reactivity: 'low' },
  { atomicNumber: 84, symbol: 'Po', name: 'Polonium', atomicMass: 209, category: 'post-transition-metal', period: 6, group: 16, density: 9.20, state: 'solid', electronConfiguration: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴', block: 'p', reactivity: 'medium' },
  { atomicNumber: 85, symbol: 'At', name: 'Astatine', atomicMass: 210, category: 'halogen', period: 6, group: 17, density: 7, state: 'solid', electronConfiguration: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵', block: 'p', reactivity: 'high' },
  { atomicNumber: 86, symbol: 'Rn', name: 'Radon', atomicMass: 222, category: 'noble-gas', period: 6, group: 18, density: 0.0097, state: 'gas', electronConfiguration: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶', block: 'p', reactivity: 'noble' },
  { atomicNumber: 87, symbol: 'Fr', name: 'Francium', atomicMass: 223, category: 'alkali-metal', period: 7, group: 1, density: 1.87, state: 'solid', electronConfiguration: '[Rn] 7s¹', block: 's', reactivity: 'high' },
  { atomicNumber: 88, symbol: 'Ra', name: 'Radium', atomicMass: 226, category: 'alkaline-earth-metal', period: 7, group: 2, density: 5.5, state: 'solid', electronConfiguration: '[Rn] 7s²', block: 's', reactivity: 'medium' },
  { atomicNumber: 89, symbol: 'Ac', name: 'Actinium', atomicMass: 227, category: 'actinide', period: 7, group: null, density: 10.07, state: 'solid', electronConfiguration: '[Rn] 6d¹ 7s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 90, symbol: 'Th', name: 'Thorium', atomicMass: 232.04, category: 'actinide', period: 7, group: null, density: 11.72, state: 'solid', electronConfiguration: '[Rn] 6d² 7s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 91, symbol: 'Pa', name: 'Protactinium', atomicMass: 231.04, category: 'actinide', period: 7, group: null, density: 15.37, state: 'solid', electronConfiguration: '[Rn] 5f² 6d¹ 7s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 92, symbol: 'U', name: 'Uranium', atomicMass: 238.03, category: 'actinide', period: 7, group: null, density: 19.05, state: 'solid', electronConfiguration: '[Rn] 5f³ 6d¹ 7s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 93, symbol: 'Np', name: 'Neptunium', atomicMass: 237, category: 'actinide', period: 7, group: null, density: 20.45, state: 'solid', electronConfiguration: '[Rn] 5f⁴ 6d¹ 7s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 94, symbol: 'Pu', name: 'Plutonium', atomicMass: 244, category: 'actinide', period: 7, group: null, density: 19.84, state: 'solid', electronConfiguration: '[Rn] 5f⁶ 7s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 95, symbol: 'Am', name: 'Americium', atomicMass: 243, category: 'actinide', period: 7, group: null, density: 13.69, state: 'solid', electronConfiguration: '[Rn] 5f⁷ 7s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 96, symbol: 'Cm', name: 'Curium', atomicMass: 247, category: 'actinide', period: 7, group: null, density: 13.51, state: 'solid', electronConfiguration: '[Rn] 5f⁷ 6d¹ 7s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 97, symbol: 'Bk', name: 'Berkelium', atomicMass: 247, category: 'actinide', period: 7, group: null, density: 14.79, state: 'solid', electronConfiguration: '[Rn] 5f⁹ 7s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 98, symbol: 'Cf', name: 'Californium', atomicMass: 251, category: 'actinide', period: 7, group: null, density: 15.1, state: 'solid', electronConfiguration: '[Rn] 5f¹⁰ 7s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 99, symbol: 'Es', name: 'Einsteinium', atomicMass: 252, category: 'actinide', period: 7, group: null, density: null, state: 'unknown', electronConfiguration: '[Rn] 5f¹¹ 7s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 100, symbol: 'Fm', name: 'Fermium', atomicMass: 257, category: 'actinide', period: 7, group: null, density: null, state: 'unknown', electronConfiguration: '[Rn] 5f¹² 7s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 101, symbol: 'Md', name: 'Mendelevium', atomicMass: 258, category: 'actinide', period: 7, group: null, density: null, state: 'unknown', electronConfiguration: '[Rn] 5f¹³ 7s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 102, symbol: 'No', name: 'Nobelium', atomicMass: 259, category: 'actinide', period: 7, group: null, density: null, state: 'unknown', electronConfiguration: '[Rn] 5f¹⁴ 7s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 103, symbol: 'Lr', name: 'Lawrencium', atomicMass: 266, category: 'actinide', period: 7, group: null, density: null, state: 'unknown', electronConfiguration: '[Rn] 5f¹⁴ 6d¹ 7s²', block: 'f', reactivity: 'medium' },
  { atomicNumber: 104, symbol: 'Rf', name: 'Rutherfordium', atomicMass: 267, category: 'transition-metal', period: 7, group: 4, density: null, state: 'unknown', electronConfiguration: '[Rn] 5f¹⁴ 6d² 7s²', block: 'd', reactivity: 'low' },
  { atomicNumber: 105, symbol: 'Db', name: 'Dubnium', atomicMass: 268, category: 'transition-metal', period: 7, group: 5, density: null, state: 'unknown', electronConfiguration: '[Rn] 5f¹⁴ 6d³ 7s²', block: 'd', reactivity: 'low' },
  { atomicNumber: 106, symbol: 'Sg', name: 'Seaborgium', atomicMass: 269, category: 'transition-metal', period: 7, group: 6, density: null, state: 'unknown', electronConfiguration: '[Rn] 5f¹⁴ 6d⁴ 7s²', block: 'd', reactivity: 'low' },
  { atomicNumber: 107, symbol: 'Bh', name: 'Bohrium', atomicMass: 270, category: 'transition-metal', period: 7, group: 7, density: null, state: 'unknown', electronConfiguration: '[Rn] 5f¹⁴ 6d⁵ 7s²', block: 'd', reactivity: 'medium' },
  { atomicNumber: 108, symbol: 'Hs', name: 'Hassium', atomicMass: 277, category: 'transition-metal', period: 7, group: 8, density: null, state: 'unknown', electronConfiguration: '[Rn] 5f¹⁴ 6d⁶ 7s²', block: 'd', reactivity: 'low' },
  { atomicNumber: 109, symbol: 'Mt', name: 'Meitnerium', atomicMass: 278, category: 'transition-metal', period: 7, group: 9, density: null, state: 'unknown', electronConfiguration: '[Rn] 5f¹⁴ 6d⁷ 7s²', block: 'd', reactivity: 'low' },
  { atomicNumber: 110, symbol: 'Ds', name: 'Darmstadtium', atomicMass: 281, category: 'transition-metal', period: 7, group: 10, density: null, state: 'unknown', electronConfiguration: '[Rn] 5f¹⁴ 6d⁸ 7s²', block: 'd', reactivity: 'low' },
  { atomicNumber: 111, symbol: 'Rg', name: 'Roentgenium', atomicMass: 282, category: 'transition-metal', period: 7, group: 11, density: null, state: 'unknown', electronConfiguration: '[Rn] 5f¹⁴ 6d⁹ 7s²', block: 'd', reactivity: 'low' },
  { atomicNumber: 112, symbol: 'Cn', name: 'Copernicium', atomicMass: 285, category: 'transition-metal', period: 7, group: 12, density: null, state: 'unknown', electronConfiguration: '[Rn] 5f¹⁴ 6d¹⁰ 7s²', block: 'd', reactivity: 'low' },
  { atomicNumber: 113, symbol: 'Nh', name: 'Nihonium', atomicMass: 286, category: 'post-transition-metal', period: 7, group: 13, density: null, state: 'unknown', electronConfiguration: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹', block: 'p', reactivity: 'low' },
  { atomicNumber: 114, symbol: 'Fl', name: 'Flerovium', atomicMass: 289, category: 'post-transition-metal', period: 7, group: 14, density: null, state: 'unknown', electronConfiguration: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²', block: 'p', reactivity: 'low' },
  { atomicNumber: 115, symbol: 'Mc', name: 'Moscovium', atomicMass: 290, category: 'post-transition-metal', period: 7, group: 15, density: null, state: 'unknown', electronConfiguration: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³', block: 'p', reactivity: 'low' },
  { atomicNumber: 116, symbol: 'Lv', name: 'Livermorium', atomicMass: 293, category: 'post-transition-metal', period: 7, group: 16, density: null, state: 'unknown', electronConfiguration: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴', block: 'p', reactivity: 'low' },
  { atomicNumber: 117, symbol: 'Ts', name: 'Tennessine', atomicMass: 294, category: 'halogen', period: 7, group: 17, density: null, state: 'unknown', electronConfiguration: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵', block: 'p', reactivity: 'high' },
  { atomicNumber: 118, symbol: 'Og', name: 'Oganesson', atomicMass: 294, category: 'noble-gas', period: 7, group: 18, density: null, state: 'unknown', electronConfiguration: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶', block: 'p', reactivity: 'noble' },
];
