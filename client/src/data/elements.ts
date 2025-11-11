/**
 * Periodic Table Dataset
 * 
 * Data source: https://github.com/Bowserinator/Periodic-Table-JSON
 * Generated: 2025-11-11T16:42:42.461Z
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

export const elementDataset: ElementDataset = {
  "metadata": {
    "categories": {
      "alkali-metal": {
        "slug": "alkali-metal",
        "label": "Alkali Metal",
        "description": "Highly reactive metals in group 1",
        "colorClass": "bg-red-100 text-red-900 dark:bg-red-950 dark:text-red-100"
      },
      "alkaline-earth-metal": {
        "slug": "alkaline-earth-metal",
        "label": "Alkaline Earth Metal",
        "description": "Reactive metals in group 2",
        "colorClass": "bg-orange-100 text-orange-900 dark:bg-orange-950 dark:text-orange-100"
      },
      "lanthanide": {
        "slug": "lanthanide",
        "label": "Lanthanide",
        "description": "Rare earth elements with atomic numbers 57-71",
        "colorClass": "bg-purple-100 text-purple-900 dark:bg-purple-950 dark:text-purple-100"
      },
      "actinide": {
        "slug": "actinide",
        "label": "Actinide",
        "description": "Radioactive rare earth elements with atomic numbers 89-103",
        "colorClass": "bg-pink-100 text-pink-900 dark:bg-pink-950 dark:text-pink-100"
      },
      "transition-metal": {
        "slug": "transition-metal",
        "label": "Transition Metal",
        "description": "Metals in groups 3-12",
        "colorClass": "bg-yellow-100 text-yellow-900 dark:bg-yellow-950 dark:text-yellow-100"
      },
      "post-transition-metal": {
        "slug": "post-transition-metal",
        "label": "Post-Transition Metal",
        "description": "Softer metals with lower melting points",
        "colorClass": "bg-lime-100 text-lime-900 dark:bg-lime-950 dark:text-lime-100"
      },
      "metalloid": {
        "slug": "metalloid",
        "label": "Metalloid",
        "description": "Elements with properties between metals and nonmetals",
        "colorClass": "bg-teal-100 text-teal-900 dark:bg-teal-950 dark:text-teal-100"
      },
      "nonmetal": {
        "slug": "nonmetal",
        "label": "Nonmetal",
        "description": "Elements that lack metallic properties",
        "colorClass": "bg-green-100 text-green-900 dark:bg-green-950 dark:text-green-100"
      },
      "halogen": {
        "slug": "halogen",
        "label": "Halogen",
        "description": "Highly reactive nonmetals in group 17",
        "colorClass": "bg-cyan-100 text-cyan-900 dark:bg-cyan-950 dark:text-cyan-100"
      },
      "noble-gas": {
        "slug": "noble-gas",
        "label": "Noble Gas",
        "description": "Inert gases in group 18",
        "colorClass": "bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-100"
      },
      "unknown": {
        "slug": "unknown",
        "label": "Unknown",
        "description": "Elements with unknown or uncertain properties",
        "colorClass": "bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-100"
      }
    },
    "states": {
      "solid": {
        "slug": "solid",
        "label": "Solid",
        "description": "Solid at standard conditions",
        "colorClass": "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100"
      },
      "liquid": {
        "slug": "liquid",
        "label": "Liquid",
        "description": "Liquid at standard conditions",
        "colorClass": "bg-blue-100 text-blue-900 dark:bg-blue-900 dark:text-blue-100"
      },
      "gas": {
        "slug": "gas",
        "label": "Gas",
        "description": "Gas at standard conditions",
        "colorClass": "bg-sky-100 text-sky-900 dark:bg-sky-900 dark:text-sky-100"
      },
      "plasma": {
        "slug": "plasma",
        "label": "Plasma",
        "description": "Plasma at standard conditions",
        "colorClass": "bg-violet-100 text-violet-900 dark:bg-violet-900 dark:text-violet-100"
      },
      "unknown": {
        "slug": "unknown",
        "label": "Unknown",
        "description": "Unknown state",
        "colorClass": "bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-100"
      },
      "synthetic": {
        "slug": "synthetic",
        "label": "Synthetic",
        "description": "Synthetically produced",
        "colorClass": "bg-purple-100 text-purple-900 dark:bg-purple-900 dark:text-purple-100"
      }
    },
    "reactivity": {
      "very-low": {
        "level": "very-low",
        "label": "Very Low",
        "description": "Minimal reactivity under normal conditions",
        "colorClass": "bg-green-100 text-green-900 dark:bg-green-950 dark:text-green-100"
      },
      "low": {
        "level": "low",
        "label": "Low",
        "description": "Low reactivity",
        "colorClass": "bg-lime-100 text-lime-900 dark:bg-lime-950 dark:text-lime-100"
      },
      "moderate": {
        "level": "moderate",
        "label": "Moderate",
        "description": "Moderate reactivity",
        "colorClass": "bg-yellow-100 text-yellow-900 dark:bg-yellow-950 dark:text-yellow-100"
      },
      "high": {
        "level": "high",
        "label": "High",
        "description": "High reactivity",
        "colorClass": "bg-orange-100 text-orange-900 dark:bg-orange-950 dark:text-orange-100"
      },
      "very-high": {
        "level": "very-high",
        "label": "Very High",
        "description": "Extremely reactive",
        "colorClass": "bg-red-100 text-red-900 dark:bg-red-950 dark:text-red-100"
      },
      "inert": {
        "level": "inert",
        "label": "Inert",
        "description": "Virtually no reactivity",
        "colorClass": "bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-100"
      }
    }
  },
  "elements": [
    {
      "atomicNumber": 1,
      "symbol": "H",
      "name": "Hydrogen",
      "category": "nonmetal",
      "block": "s",
      "group": 1,
      "period": 1,
      "atomicMass": 1.008,
      "electronConfiguration": "1s1",
      "standardState": "gas",
      "density": 0.08988,
      "meltingPoint": 13.99,
      "boilingPoint": 20.271,
      "electronegativity": 2.2,
      "ionizationEnergy": 1312,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Henry Cavendish",
        "location": null,
        "details": null
      },
      "summary": "Hydrogen is a chemical element with chemical symbol H and atomic number 1. With an atomic weight of 1.00794 u, hydrogen is the lightest element on the periodic table. Its monatomic form (H) is the most abundant chemical substance in the Universe, constituting roughly 75% of all baryonic mass.",
      "sources": [
        "https://en.wikipedia.org/wiki/Hydrogen"
      ],
      "tags": [
        "nonmetal",
        "gas",
        "moderate",
        "s"
      ]
    },
    {
      "atomicNumber": 2,
      "symbol": "He",
      "name": "Helium",
      "category": "noble-gas",
      "block": "s",
      "group": 18,
      "period": 1,
      "atomicMass": 4.0026022,
      "electronConfiguration": "1s2",
      "standardState": "gas",
      "density": 0.1786,
      "meltingPoint": 0.95,
      "boilingPoint": 4.222,
      "electronegativity": null,
      "ionizationEnergy": 2372.3,
      "reactivity": "inert",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Pierre Janssen",
        "location": null,
        "details": null
      },
      "summary": "Helium is a chemical element with symbol He and atomic number 2. It is a colorless, odorless, tasteless, non-toxic, inert, monatomic gas that heads the noble gas group in the periodic table. Its boiling and melting points are the lowest among all the elements.",
      "sources": [
        "https://en.wikipedia.org/wiki/Helium"
      ],
      "tags": [
        "noble-gas",
        "gas",
        "inert",
        "s"
      ]
    },
    {
      "atomicNumber": 3,
      "symbol": "Li",
      "name": "Lithium",
      "category": "alkali-metal",
      "block": "s",
      "group": 1,
      "period": 2,
      "atomicMass": 6.94,
      "electronConfiguration": "1s2 2s1",
      "standardState": "solid",
      "density": 0.534,
      "meltingPoint": 453.65,
      "boilingPoint": 1603,
      "electronegativity": 0.98,
      "ionizationEnergy": 520.2,
      "reactivity": "very-high",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Johan August Arfwedson",
        "location": null,
        "details": null
      },
      "summary": "Lithium (from Greek:λίθος lithos, \"stone\") is a chemical element with the symbol Li and atomic number 3. It is a soft, silver-white metal belonging to the alkali metal group of chemical elements. Under standard conditions it is the lightest metal and the least dense solid element.",
      "sources": [
        "https://en.wikipedia.org/wiki/Lithium"
      ],
      "tags": [
        "alkali-metal",
        "solid",
        "very-high",
        "s"
      ]
    },
    {
      "atomicNumber": 4,
      "symbol": "Be",
      "name": "Beryllium",
      "category": "alkaline-earth-metal",
      "block": "s",
      "group": 2,
      "period": 2,
      "atomicMass": 9.01218315,
      "electronConfiguration": "1s2 2s2",
      "standardState": "solid",
      "density": 1.85,
      "meltingPoint": 1560,
      "boilingPoint": 2742,
      "electronegativity": 1.57,
      "ionizationEnergy": 899.5,
      "reactivity": "very-high",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Louis Nicolas Vauquelin",
        "location": null,
        "details": null
      },
      "summary": "Beryllium is a chemical element with symbol Be and atomic number 4. It is created through stellar nucleosynthesis and is a relatively rare element in the universe. It is a divalent element which occurs naturally only in combination with other elements in minerals.",
      "sources": [
        "https://en.wikipedia.org/wiki/Beryllium"
      ],
      "tags": [
        "alkaline-earth-metal",
        "solid",
        "very-high",
        "s"
      ]
    },
    {
      "atomicNumber": 5,
      "symbol": "B",
      "name": "Boron",
      "category": "metalloid",
      "block": "p",
      "group": 13,
      "period": 2,
      "atomicMass": 10.81,
      "electronConfiguration": "1s2 2s2 2p1",
      "standardState": "solid",
      "density": 2.08,
      "meltingPoint": 2349,
      "boilingPoint": 4200,
      "electronegativity": 2.04,
      "ionizationEnergy": 800.6,
      "reactivity": "low",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Joseph Louis Gay-Lussac",
        "location": null,
        "details": null
      },
      "summary": "Boron is a metalloid chemical element with symbol B and atomic number 5. Produced entirely by cosmic ray spallation and supernovae and not by stellar nucleosynthesis, it is a low-abundance element in both the Solar system and the Earth's crust. Boron is concentrated on Earth by the water-solubility of its more common naturally occurring compounds, the borate minerals.",
      "sources": [
        "https://en.wikipedia.org/wiki/Boron"
      ],
      "tags": [
        "metalloid",
        "solid",
        "low",
        "p"
      ]
    },
    {
      "atomicNumber": 6,
      "symbol": "C",
      "name": "Carbon",
      "category": "nonmetal",
      "block": "p",
      "group": 14,
      "period": 2,
      "atomicMass": 12.011,
      "electronConfiguration": "1s2 2s2 2p2",
      "standardState": "solid",
      "density": 1.821,
      "meltingPoint": null,
      "boilingPoint": null,
      "electronegativity": 2.55,
      "ionizationEnergy": 1086.5,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Ancient Egypt",
        "location": null,
        "details": null
      },
      "summary": "Carbon (from Latin:carbo \"coal\") is a chemical element with symbol C and atomic number 6. On the periodic table, it is the first (row 2) of six elements in column (group) 14, which have in common the composition of their outer electron shell. It is nonmetallic and tetravalent—making four electrons available to form covalent chemical bonds.",
      "sources": [
        "https://en.wikipedia.org/wiki/Carbon"
      ],
      "tags": [
        "nonmetal",
        "solid",
        "moderate",
        "p"
      ]
    },
    {
      "atomicNumber": 7,
      "symbol": "N",
      "name": "Nitrogen",
      "category": "nonmetal",
      "block": "p",
      "group": 15,
      "period": 2,
      "atomicMass": 14.007,
      "electronConfiguration": "1s2 2s2 2p3",
      "standardState": "gas",
      "density": 1.251,
      "meltingPoint": 63.15,
      "boilingPoint": 77.355,
      "electronegativity": 3.04,
      "ionizationEnergy": 1402.3,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Daniel Rutherford",
        "location": null,
        "details": null
      },
      "summary": "Nitrogen is a chemical element with symbol N and atomic number 7. It is the lightest pnictogen and at room temperature, it is a transparent, odorless diatomic gas. Nitrogen is a common element in the universe, estimated at about seventh in total abundance in the Milky Way and the Solar System.",
      "sources": [
        "https://en.wikipedia.org/wiki/Nitrogen"
      ],
      "tags": [
        "nonmetal",
        "gas",
        "moderate",
        "p"
      ]
    },
    {
      "atomicNumber": 8,
      "symbol": "O",
      "name": "Oxygen",
      "category": "nonmetal",
      "block": "p",
      "group": 16,
      "period": 2,
      "atomicMass": 15.999,
      "electronConfiguration": "1s2 2s2 2p4",
      "standardState": "gas",
      "density": 1.429,
      "meltingPoint": 54.36,
      "boilingPoint": 90.188,
      "electronegativity": 3.44,
      "ionizationEnergy": 1313.9,
      "reactivity": "high",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Carl Wilhelm Scheele",
        "location": null,
        "details": null
      },
      "summary": "Oxygen is a chemical element with symbol O and atomic number 8. It is a member of the chalcogen group on the periodic table and is a highly reactive nonmetal and oxidizing agent that readily forms compounds (notably oxides) with most elements. By mass, oxygen is the third-most abundant element in the universe, after hydrogen and helium.",
      "sources": [
        "https://en.wikipedia.org/wiki/Oxygen"
      ],
      "tags": [
        "nonmetal",
        "gas",
        "high",
        "p"
      ]
    },
    {
      "atomicNumber": 9,
      "symbol": "F",
      "name": "Fluorine",
      "category": "halogen",
      "block": "p",
      "group": 17,
      "period": 2,
      "atomicMass": 18.9984031636,
      "electronConfiguration": "1s2 2s2 2p5",
      "standardState": "gas",
      "density": 1.696,
      "meltingPoint": 53.48,
      "boilingPoint": 85.03,
      "electronegativity": 3.98,
      "ionizationEnergy": 1681,
      "reactivity": "high",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "André-Marie Ampère",
        "location": null,
        "details": null
      },
      "summary": "Fluorine is a chemical element with symbol F and atomic number 9. It is the lightest halogen and exists as a highly toxic pale yellow diatomic gas at standard conditions. As the most electronegative element, it is extremely reactive:almost all other elements, including some noble gases, form compounds with fluorine.",
      "sources": [
        "https://en.wikipedia.org/wiki/Fluorine"
      ],
      "tags": [
        "halogen",
        "gas",
        "high",
        "p"
      ]
    },
    {
      "atomicNumber": 10,
      "symbol": "Ne",
      "name": "Neon",
      "category": "noble-gas",
      "block": "p",
      "group": 18,
      "period": 2,
      "atomicMass": 20.17976,
      "electronConfiguration": "1s2 2s2 2p6",
      "standardState": "gas",
      "density": 0.9002,
      "meltingPoint": 24.56,
      "boilingPoint": 27.104,
      "electronegativity": null,
      "ionizationEnergy": 2080.7,
      "reactivity": "inert",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Morris Travers",
        "location": null,
        "details": null
      },
      "summary": "Neon is a chemical element with symbol Ne and atomic number 10. It is in group 18 (noble gases) of the periodic table. Neon is a colorless, odorless, inert monatomic gas under standard conditions, with about two-thirds the density of air.",
      "sources": [
        "https://en.wikipedia.org/wiki/Neon"
      ],
      "tags": [
        "noble-gas",
        "gas",
        "inert",
        "p"
      ]
    },
    {
      "atomicNumber": 11,
      "symbol": "Na",
      "name": "Sodium",
      "category": "alkali-metal",
      "block": "s",
      "group": 1,
      "period": 3,
      "atomicMass": 22.989769282,
      "electronConfiguration": "1s2 2s2 2p6 3s1",
      "standardState": "solid",
      "density": 0.968,
      "meltingPoint": 370.944,
      "boilingPoint": 1156.09,
      "electronegativity": 0.93,
      "ionizationEnergy": 495.8,
      "reactivity": "very-high",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Humphry Davy",
        "location": null,
        "details": null
      },
      "summary": "Sodium /ˈsoʊdiəm/ is a chemical element with symbol Na (from Ancient Greek Νάτριο) and atomic number 11. It is a soft, silver-white, highly reactive metal. In the Periodic table it is in column 1 (alkali metals), and shares with the other six elements in that column that it has a single electron in its outer shell, which it readily donates, creating a positively charged atom - a cation.",
      "sources": [
        "https://en.wikipedia.org/wiki/Sodium"
      ],
      "tags": [
        "alkali-metal",
        "solid",
        "very-high",
        "s"
      ]
    },
    {
      "atomicNumber": 12,
      "symbol": "Mg",
      "name": "Magnesium",
      "category": "alkaline-earth-metal",
      "block": "s",
      "group": 2,
      "period": 3,
      "atomicMass": 24.305,
      "electronConfiguration": "1s2 2s2 2p6 3s2",
      "standardState": "solid",
      "density": 1.738,
      "meltingPoint": 923,
      "boilingPoint": 1363,
      "electronegativity": 1.31,
      "ionizationEnergy": 737.7,
      "reactivity": "very-high",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Joseph Black",
        "location": null,
        "details": null
      },
      "summary": "Magnesium is a chemical element with symbol Mg and atomic number 12. It is a shiny gray solid which bears a close physical resemblance to the other five elements in the second column (Group 2, or alkaline earth metals) of the periodic table:they each have the same electron configuration in their outer electron shell producing a similar crystal structure. Magnesium is the ninth most abundant element in the universe.",
      "sources": [
        "https://en.wikipedia.org/wiki/Magnesium"
      ],
      "tags": [
        "alkaline-earth-metal",
        "solid",
        "very-high",
        "s"
      ]
    },
    {
      "atomicNumber": 13,
      "symbol": "Al",
      "name": "Aluminium",
      "category": "post-transition-metal",
      "block": "p",
      "group": 13,
      "period": 3,
      "atomicMass": 26.98153857,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p1",
      "standardState": "solid",
      "density": 2.7,
      "meltingPoint": 933.47,
      "boilingPoint": 2743,
      "electronegativity": 1.61,
      "ionizationEnergy": 577.5,
      "reactivity": "low",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": null,
        "location": null,
        "details": null
      },
      "summary": "Aluminium (or aluminum; see different endings) is a chemical element in the boron group with symbol Al and atomic number 13. It is a silvery-white, soft, nonmagnetic, ductile metal. Aluminium is the third most abundant element (after oxygen and silicon), and the most abundant metal, in the Earth's crust.",
      "sources": [
        "https://en.wikipedia.org/wiki/Aluminium"
      ],
      "tags": [
        "post-transition-metal",
        "solid",
        "low",
        "p"
      ]
    },
    {
      "atomicNumber": 14,
      "symbol": "Si",
      "name": "Silicon",
      "category": "metalloid",
      "block": "p",
      "group": 14,
      "period": 3,
      "atomicMass": 28.085,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p2",
      "standardState": "solid",
      "density": 2.329,
      "meltingPoint": 1687,
      "boilingPoint": 3538,
      "electronegativity": 1.9,
      "ionizationEnergy": 786.5,
      "reactivity": "low",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Jöns Jacob Berzelius",
        "location": null,
        "details": null
      },
      "summary": "Silicon is a chemical element with symbol Si and atomic number 14. It is a tetravalent metalloid, more reactive than germanium, the metalloid directly below it in the table. Controversy about silicon's character dates to its discovery.",
      "sources": [
        "https://en.wikipedia.org/wiki/Silicon"
      ],
      "tags": [
        "metalloid",
        "solid",
        "low",
        "p"
      ]
    },
    {
      "atomicNumber": 15,
      "symbol": "P",
      "name": "Phosphorus",
      "category": "nonmetal",
      "block": "p",
      "group": 15,
      "period": 3,
      "atomicMass": 30.9737619985,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p3",
      "standardState": "solid",
      "density": 1.823,
      "meltingPoint": null,
      "boilingPoint": null,
      "electronegativity": 2.19,
      "ionizationEnergy": 1011.8,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Hennig Brand",
        "location": null,
        "details": null
      },
      "summary": "Phosphorus is a chemical element with symbol P and atomic number 15. As an element, phosphorus exists in two major forms—white phosphorus and red phosphorus—but due to its high reactivity, phosphorus is never found as a free element on Earth. Instead phosphorus-containing minerals are almost always present in their maximally oxidised state, as inorganic phosphate rocks.",
      "sources": [
        "https://en.wikipedia.org/wiki/Phosphorus"
      ],
      "tags": [
        "nonmetal",
        "solid",
        "moderate",
        "p"
      ]
    },
    {
      "atomicNumber": 16,
      "symbol": "S",
      "name": "Sulfur",
      "category": "nonmetal",
      "block": "p",
      "group": 16,
      "period": 3,
      "atomicMass": 32.06,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p4",
      "standardState": "solid",
      "density": 2.07,
      "meltingPoint": 388.36,
      "boilingPoint": 717.8,
      "electronegativity": 2.58,
      "ionizationEnergy": 999.6,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Ancient china",
        "location": null,
        "details": null
      },
      "summary": "Sulfur or sulphur (see spelling differences) is a chemical element with symbol S and atomic number 16. It is an abundant, multivalent non-metal. Under normal conditions, sulfur atoms form cyclic octatomic molecules with chemical formula S8.",
      "sources": [
        "https://en.wikipedia.org/wiki/Sulfur"
      ],
      "tags": [
        "nonmetal",
        "solid",
        "moderate",
        "p"
      ]
    },
    {
      "atomicNumber": 17,
      "symbol": "Cl",
      "name": "Chlorine",
      "category": "halogen",
      "block": "p",
      "group": 17,
      "period": 3,
      "atomicMass": 35.45,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p5",
      "standardState": "gas",
      "density": 3.2,
      "meltingPoint": 171.6,
      "boilingPoint": 239.11,
      "electronegativity": 3.16,
      "ionizationEnergy": 1251.2,
      "reactivity": "high",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Carl Wilhelm Scheele",
        "location": null,
        "details": null
      },
      "summary": "Chlorine is a chemical element with symbol Cl and atomic number 17. It also has a relative atomic mass of 35.5. Chlorine is in the halogen group (17) and is the second lightest halogen following fluorine.",
      "sources": [
        "https://en.wikipedia.org/wiki/Chlorine"
      ],
      "tags": [
        "halogen",
        "gas",
        "high",
        "p"
      ]
    },
    {
      "atomicNumber": 18,
      "symbol": "Ar",
      "name": "Argon",
      "category": "noble-gas",
      "block": "p",
      "group": 18,
      "period": 3,
      "atomicMass": 39.9481,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6",
      "standardState": "gas",
      "density": 1.784,
      "meltingPoint": 83.81,
      "boilingPoint": 87.302,
      "electronegativity": null,
      "ionizationEnergy": 1520.6,
      "reactivity": "inert",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Lord Rayleigh",
        "location": null,
        "details": null
      },
      "summary": "Argon is a chemical element with symbol Ar and atomic number 18. It is in group 18 of the periodic table and is a noble gas. Argon is the third most common gas in the Earth's atmosphere, at 0.934% (9,340 ppmv), making it over twice as abundant as the next most common atmospheric gas, water vapor (which averages about 4000 ppmv, but varies greatly), and 23 times as abundant as the next most common non-condensing atmospheric gas, carbon dioxide (400 ppmv), and more than 500 times as abundant as the next most common noble gas, neon (18 ppmv).",
      "sources": [
        "https://en.wikipedia.org/wiki/Argon"
      ],
      "tags": [
        "noble-gas",
        "gas",
        "inert",
        "p"
      ]
    },
    {
      "atomicNumber": 19,
      "symbol": "K",
      "name": "Potassium",
      "category": "alkali-metal",
      "block": "s",
      "group": 1,
      "period": 4,
      "atomicMass": 39.09831,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s1",
      "standardState": "solid",
      "density": 0.862,
      "meltingPoint": 336.7,
      "boilingPoint": 1032,
      "electronegativity": 0.82,
      "ionizationEnergy": 418.8,
      "reactivity": "very-high",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Humphry Davy",
        "location": null,
        "details": null
      },
      "summary": "Potassium is a chemical element with symbol K (derived from Neo-Latin, kalium) and atomic number 19. It was first isolated from potash, the ashes of plants, from which its name is derived. In the Periodic table, potassium is one of seven elements in column (group) 1 (alkali metals):they all have a single valence electron in their outer electron shell, which they readily give up to create an atom with a positive charge - a cation, and combine with anions to form salts.",
      "sources": [
        "https://en.wikipedia.org/wiki/Potassium"
      ],
      "tags": [
        "alkali-metal",
        "solid",
        "very-high",
        "s"
      ]
    },
    {
      "atomicNumber": 20,
      "symbol": "Ca",
      "name": "Calcium",
      "category": "alkaline-earth-metal",
      "block": "s",
      "group": 2,
      "period": 4,
      "atomicMass": 40.0784,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2",
      "standardState": "solid",
      "density": 1.55,
      "meltingPoint": 1115,
      "boilingPoint": 1757,
      "electronegativity": 1,
      "ionizationEnergy": 589.8,
      "reactivity": "very-high",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Humphry Davy",
        "location": null,
        "details": null
      },
      "summary": "Calcium is a chemical element with symbol Ca and atomic number 20. Calcium is a soft gray alkaline earth metal, fifth-most-abundant element by mass in the Earth's crust. The ion Ca2+ is also the fifth-most-abundant dissolved ion in seawater by both molarity and mass, after sodium, chloride, magnesium, and sulfate.",
      "sources": [
        "https://en.wikipedia.org/wiki/Calcium"
      ],
      "tags": [
        "alkaline-earth-metal",
        "solid",
        "very-high",
        "s"
      ]
    },
    {
      "atomicNumber": 21,
      "symbol": "Sc",
      "name": "Scandium",
      "category": "transition-metal",
      "block": "d",
      "group": 3,
      "period": 4,
      "atomicMass": 44.9559085,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d1",
      "standardState": "solid",
      "density": 2.985,
      "meltingPoint": 1814,
      "boilingPoint": 3109,
      "electronegativity": 1.36,
      "ionizationEnergy": 633.1,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Lars Fredrik Nilson",
        "location": null,
        "details": null
      },
      "summary": "Scandium is a chemical element with symbol Sc and atomic number 21. A silvery-white metallic d-block element, it has historically been sometimes classified as a rare earth element, together with yttrium and the lanthanoids. It was discovered in 1879 by spectral analysis of the minerals euxenite and gadolinite from Scandinavia.",
      "sources": [
        "https://en.wikipedia.org/wiki/Scandium"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 22,
      "symbol": "Ti",
      "name": "Titanium",
      "category": "transition-metal",
      "block": "d",
      "group": 4,
      "period": 4,
      "atomicMass": 47.8671,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d2",
      "standardState": "solid",
      "density": 4.506,
      "meltingPoint": 1941,
      "boilingPoint": 3560,
      "electronegativity": 1.54,
      "ionizationEnergy": 658.8,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "William Gregor",
        "location": null,
        "details": null
      },
      "summary": "Titanium is a chemical element with symbol Ti and atomic number 22. It is a lustrous transition metal with a silver color, low density and high strength. It is highly resistant to corrosion in sea water, aqua regia and chlorine.",
      "sources": [
        "https://en.wikipedia.org/wiki/Titanium"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 23,
      "symbol": "V",
      "name": "Vanadium",
      "category": "transition-metal",
      "block": "d",
      "group": 5,
      "period": 4,
      "atomicMass": 50.94151,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d3",
      "standardState": "solid",
      "density": 6,
      "meltingPoint": 2183,
      "boilingPoint": 3680,
      "electronegativity": 1.63,
      "ionizationEnergy": 650.9,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Andrés Manuel del Río",
        "location": null,
        "details": null
      },
      "summary": "Vanadium is a chemical element with symbol V and atomic number 23. It is a hard, silvery grey, ductile and malleable transition metal. The element is found only in chemically combined form in nature, but once isolated artificially, the formation of an oxide layer stabilizes the free metal somewhat against further oxidation.",
      "sources": [
        "https://en.wikipedia.org/wiki/Vanadium"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 24,
      "symbol": "Cr",
      "name": "Chromium",
      "category": "transition-metal",
      "block": "d",
      "group": 6,
      "period": 4,
      "atomicMass": 51.99616,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s1 3d5",
      "standardState": "solid",
      "density": 7.19,
      "meltingPoint": 2180,
      "boilingPoint": 2944,
      "electronegativity": 1.66,
      "ionizationEnergy": 652.9,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Louis Nicolas Vauquelin",
        "location": null,
        "details": null
      },
      "summary": "Chromium is a chemical element with symbol Cr and atomic number 24. It is the first element in Group 6. It is a steely-gray, lustrous, hard and brittle metal which takes a high polish, resists tarnishing, and has a high melting point.",
      "sources": [
        "https://en.wikipedia.org/wiki/Chromium"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 25,
      "symbol": "Mn",
      "name": "Manganese",
      "category": "transition-metal",
      "block": "d",
      "group": 7,
      "period": 4,
      "atomicMass": 54.9380443,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d5",
      "standardState": "solid",
      "density": 7.21,
      "meltingPoint": 1519,
      "boilingPoint": 2334,
      "electronegativity": 1.55,
      "ionizationEnergy": 717.3,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Torbern Olof Bergman",
        "location": null,
        "details": null
      },
      "summary": "Manganese is a chemical element with symbol Mn and atomic number 25. It is not found as a free element in nature; it is often found in combination with iron, and in many minerals. Manganese is a metal with important industrial metal alloy uses, particularly in stainless steels.",
      "sources": [
        "https://en.wikipedia.org/wiki/Manganese"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 26,
      "symbol": "Fe",
      "name": "Iron",
      "category": "transition-metal",
      "block": "d",
      "group": 8,
      "period": 4,
      "atomicMass": 55.8452,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d6",
      "standardState": "solid",
      "density": 7.874,
      "meltingPoint": 1811,
      "boilingPoint": 3134,
      "electronegativity": 1.83,
      "ionizationEnergy": 762.5,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "5000 BC",
        "location": null,
        "details": null
      },
      "summary": "Iron is a chemical element with symbol Fe (from Latin:ferrum) and atomic number 26. It is a metal in the first transition series. It is by mass the most common element on Earth, forming much of Earth's outer and inner core.",
      "sources": [
        "https://en.wikipedia.org/wiki/Iron"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 27,
      "symbol": "Co",
      "name": "Cobalt",
      "category": "transition-metal",
      "block": "d",
      "group": 9,
      "period": 4,
      "atomicMass": 58.9331944,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d7",
      "standardState": "solid",
      "density": 8.9,
      "meltingPoint": 1768,
      "boilingPoint": 3200,
      "electronegativity": 1.88,
      "ionizationEnergy": 760.4,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Georg Brandt",
        "location": null,
        "details": null
      },
      "summary": "Cobalt is a chemical element with symbol Co and atomic number 27. Like nickel, cobalt in the Earth's crust is found only in chemically combined form, save for small deposits found in alloys of natural meteoric iron. The free element, produced by reductive smelting, is a hard, lustrous, silver-gray metal.",
      "sources": [
        "https://en.wikipedia.org/wiki/Cobalt"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 28,
      "symbol": "Ni",
      "name": "Nickel",
      "category": "transition-metal",
      "block": "d",
      "group": 10,
      "period": 4,
      "atomicMass": 58.69344,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d8",
      "standardState": "solid",
      "density": 8.908,
      "meltingPoint": 1728,
      "boilingPoint": 3003,
      "electronegativity": 1.91,
      "ionizationEnergy": 737.1,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Axel Fredrik Cronstedt",
        "location": null,
        "details": null
      },
      "summary": "Nickel is a chemical element with symbol Ni and atomic number 28. It is a silvery-white lustrous metal with a slight golden tinge. Nickel belongs to the transition metals and is hard and ductile.",
      "sources": [
        "https://en.wikipedia.org/wiki/Nickel"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 29,
      "symbol": "Cu",
      "name": "Copper",
      "category": "transition-metal",
      "block": "d",
      "group": 11,
      "period": 4,
      "atomicMass": 63.5463,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s1 3d10",
      "standardState": "solid",
      "density": 8.96,
      "meltingPoint": 1357.77,
      "boilingPoint": 2835,
      "electronegativity": 1.9,
      "ionizationEnergy": 745.5,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Middle East",
        "location": null,
        "details": null
      },
      "summary": "Copper is a chemical element with symbol Cu (from Latin:cuprum) and atomic number 29. It is a soft, malleable and ductile metal with very high thermal and electrical conductivity. A freshly exposed surface of pure copper has a reddish-orange color.",
      "sources": [
        "https://en.wikipedia.org/wiki/Copper"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 30,
      "symbol": "Zn",
      "name": "Zinc",
      "category": "transition-metal",
      "block": "d",
      "group": 12,
      "period": 4,
      "atomicMass": 65.382,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10",
      "standardState": "solid",
      "density": 7.14,
      "meltingPoint": 692.68,
      "boilingPoint": 1180,
      "electronegativity": 1.65,
      "ionizationEnergy": 906.4,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "India",
        "location": null,
        "details": null
      },
      "summary": "Zinc, in commerce also spelter, is a chemical element with symbol Zn and atomic number 30. It is the first element of group 12 of the periodic table. In some respects zinc is chemically similar to magnesium:its ion is of similar size and its only common oxidation state is +2.",
      "sources": [
        "https://en.wikipedia.org/wiki/Zinc"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 31,
      "symbol": "Ga",
      "name": "Gallium",
      "category": "post-transition-metal",
      "block": "p",
      "group": 13,
      "period": 4,
      "atomicMass": 69.7231,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p1",
      "standardState": "solid",
      "density": 5.91,
      "meltingPoint": 302.9146,
      "boilingPoint": 2673,
      "electronegativity": 1.81,
      "ionizationEnergy": 578.8,
      "reactivity": "low",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Lecoq de Boisbaudran",
        "location": null,
        "details": null
      },
      "summary": "Gallium is a chemical element with symbol Ga and atomic number 31. Elemental gallium does not occur in free form in nature, but as the gallium(III) compounds that are in trace amounts in zinc ores and in bauxite. Gallium is a soft, silvery metal, and elemental gallium is a brittle solid at low temperatures, and melts at 29.76 °C (85.57 °F) (slightly above room temperature).",
      "sources": [
        "https://en.wikipedia.org/wiki/Gallium"
      ],
      "tags": [
        "post-transition-metal",
        "solid",
        "low",
        "p"
      ]
    },
    {
      "atomicNumber": 32,
      "symbol": "Ge",
      "name": "Germanium",
      "category": "metalloid",
      "block": "p",
      "group": 14,
      "period": 4,
      "atomicMass": 72.6308,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p2",
      "standardState": "solid",
      "density": 5.323,
      "meltingPoint": 1211.4,
      "boilingPoint": 3106,
      "electronegativity": 2.01,
      "ionizationEnergy": 762,
      "reactivity": "low",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Clemens Winkler",
        "location": null,
        "details": null
      },
      "summary": "Germanium is a chemical element with symbol Ge and atomic number 32. It is a lustrous, hard, grayish-white metalloid in the carbon group, chemically similar to its group neighbors tin and silicon. Purified germanium is a semiconductor, with an appearance most similar to elemental silicon.",
      "sources": [
        "https://en.wikipedia.org/wiki/Germanium"
      ],
      "tags": [
        "metalloid",
        "solid",
        "low",
        "p"
      ]
    },
    {
      "atomicNumber": 33,
      "symbol": "As",
      "name": "Arsenic",
      "category": "metalloid",
      "block": "p",
      "group": 15,
      "period": 4,
      "atomicMass": 74.9215956,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p3",
      "standardState": "solid",
      "density": 5.727,
      "meltingPoint": null,
      "boilingPoint": null,
      "electronegativity": 2.18,
      "ionizationEnergy": 947,
      "reactivity": "low",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Bronze Age",
        "location": null,
        "details": null
      },
      "summary": "Arsenic is a chemical element with symbol As and atomic number 33. Arsenic occurs in many minerals, usually in conjunction with sulfur and metals, and also as a pure elemental crystal. Arsenic is a metalloid.",
      "sources": [
        "https://en.wikipedia.org/wiki/Arsenic"
      ],
      "tags": [
        "metalloid",
        "solid",
        "low",
        "p"
      ]
    },
    {
      "atomicNumber": 34,
      "symbol": "Se",
      "name": "Selenium",
      "category": "nonmetal",
      "block": "p",
      "group": 16,
      "period": 4,
      "atomicMass": 78.9718,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p4",
      "standardState": "solid",
      "density": 4.81,
      "meltingPoint": 494,
      "boilingPoint": 958,
      "electronegativity": 2.55,
      "ionizationEnergy": 941,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Jöns Jakob Berzelius",
        "location": null,
        "details": null
      },
      "summary": "Selenium is a chemical element with symbol Se and atomic number 34. It is a nonmetal with properties that are intermediate between those of its periodic table column-adjacent chalcogen elements sulfur and tellurium. It rarely occurs in its elemental state in nature, or as pure ore compounds.",
      "sources": [
        "https://en.wikipedia.org/wiki/Selenium"
      ],
      "tags": [
        "nonmetal",
        "solid",
        "moderate",
        "p"
      ]
    },
    {
      "atomicNumber": 35,
      "symbol": "Br",
      "name": "Bromine",
      "category": "halogen",
      "block": "p",
      "group": 17,
      "period": 4,
      "atomicMass": 79.904,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p5",
      "standardState": "liquid",
      "density": 3.1028,
      "meltingPoint": 265.8,
      "boilingPoint": 332,
      "electronegativity": 2.96,
      "ionizationEnergy": 1139.9,
      "reactivity": "high",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Antoine Jérôme Balard",
        "location": null,
        "details": null
      },
      "summary": "Bromine (from Ancient Greek:βρῶμος, brómos, meaning \"stench\") is a chemical element with symbol Br, and atomic number 35. It is a halogen. The element was isolated independently by two chemists, Carl Jacob Löwig and Antoine Jerome Balard, in 1825–1826.",
      "sources": [
        "https://en.wikipedia.org/wiki/Bromine"
      ],
      "tags": [
        "halogen",
        "liquid",
        "high",
        "p"
      ]
    },
    {
      "atomicNumber": 36,
      "symbol": "Kr",
      "name": "Krypton",
      "category": "noble-gas",
      "block": "p",
      "group": 18,
      "period": 4,
      "atomicMass": 83.7982,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6",
      "standardState": "gas",
      "density": 3.749,
      "meltingPoint": 115.78,
      "boilingPoint": 119.93,
      "electronegativity": 3,
      "ionizationEnergy": 1350.8,
      "reactivity": "inert",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "William Ramsay",
        "location": null,
        "details": null
      },
      "summary": "Krypton (from Greek:κρυπτός kryptos \"the hidden one\") is a chemical element with symbol Kr and atomic number 36. It is a member of group 18 (noble gases) elements. A colorless, odorless, tasteless noble gas, krypton occurs in trace amounts in the atmosphere, is isolated by fractionally distilling liquefied air, and is often used with other rare gases in fluorescent lamps.",
      "sources": [
        "https://en.wikipedia.org/wiki/Krypton"
      ],
      "tags": [
        "noble-gas",
        "gas",
        "inert",
        "p"
      ]
    },
    {
      "atomicNumber": 37,
      "symbol": "Rb",
      "name": "Rubidium",
      "category": "alkali-metal",
      "block": "s",
      "group": 1,
      "period": 5,
      "atomicMass": 85.46783,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s1",
      "standardState": "solid",
      "density": 1.532,
      "meltingPoint": 312.45,
      "boilingPoint": 961,
      "electronegativity": 0.82,
      "ionizationEnergy": 403,
      "reactivity": "very-high",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Robert Bunsen",
        "location": null,
        "details": null
      },
      "summary": "Rubidium is a chemical element with symbol Rb and atomic number 37. Rubidium is a soft, silvery-white metallic element of the alkali metal group, with an atomic mass of 85.4678. Elemental rubidium is highly reactive, with properties similar to those of other alkali metals, such as very rapid oxidation in air.",
      "sources": [
        "https://en.wikipedia.org/wiki/Rubidium"
      ],
      "tags": [
        "alkali-metal",
        "solid",
        "very-high",
        "s"
      ]
    },
    {
      "atomicNumber": 38,
      "symbol": "Sr",
      "name": "Strontium",
      "category": "alkaline-earth-metal",
      "block": "s",
      "group": 2,
      "period": 5,
      "atomicMass": 87.621,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2",
      "standardState": "solid",
      "density": 2.64,
      "meltingPoint": 1050,
      "boilingPoint": 1650,
      "electronegativity": 0.95,
      "ionizationEnergy": 549.5,
      "reactivity": "very-high",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "William Cruickshank (chemist)",
        "location": null,
        "details": null
      },
      "summary": "Strontium is a chemical element with symbol Sr and atomic number 38. An alkaline earth metal, strontium is a soft silver-white or yellowish metallic element that is highly reactive chemically. The metal turns yellow when it is exposed to air.",
      "sources": [
        "https://en.wikipedia.org/wiki/Strontium"
      ],
      "tags": [
        "alkaline-earth-metal",
        "solid",
        "very-high",
        "s"
      ]
    },
    {
      "atomicNumber": 39,
      "symbol": "Y",
      "name": "Yttrium",
      "category": "transition-metal",
      "block": "d",
      "group": 3,
      "period": 5,
      "atomicMass": 88.905842,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d1",
      "standardState": "solid",
      "density": 4.472,
      "meltingPoint": 1799,
      "boilingPoint": 3203,
      "electronegativity": 1.22,
      "ionizationEnergy": 600,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Johan Gadolin",
        "location": null,
        "details": null
      },
      "summary": "Yttrium is a chemical element with symbol Y and atomic number 39. It is a silvery-metallic transition metal chemically similar to the lanthanides and it has often been classified as a \"rare earth element\". Yttrium is almost always found combined with the lanthanides in rare earth minerals and is never found in nature as a free element.",
      "sources": [
        "https://en.wikipedia.org/wiki/Yttrium"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 40,
      "symbol": "Zr",
      "name": "Zirconium",
      "category": "transition-metal",
      "block": "d",
      "group": 4,
      "period": 5,
      "atomicMass": 91.2242,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d2",
      "standardState": "solid",
      "density": 6.52,
      "meltingPoint": 2128,
      "boilingPoint": 4650,
      "electronegativity": 1.33,
      "ionizationEnergy": 640.1,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Martin Heinrich Klaproth",
        "location": null,
        "details": null
      },
      "summary": "Zirconium is a chemical element with symbol Zr and atomic number 40. The name of zirconium is taken from the name of the mineral zircon, the most important source of zirconium. The word zircon comes from the Persian word zargun زرگون, meaning \"gold-colored\".",
      "sources": [
        "https://en.wikipedia.org/wiki/Zirconium"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 41,
      "symbol": "Nb",
      "name": "Niobium",
      "category": "transition-metal",
      "block": "d",
      "group": 5,
      "period": 5,
      "atomicMass": 92.906372,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s1 4d4",
      "standardState": "solid",
      "density": 8.57,
      "meltingPoint": 2750,
      "boilingPoint": 5017,
      "electronegativity": 1.6,
      "ionizationEnergy": 652.1,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Charles Hatchett",
        "location": null,
        "details": null
      },
      "summary": "Niobium, formerly columbium, is a chemical element with symbol Nb (formerly Cb) and atomic number 41. It is a soft, grey, ductile transition metal, which is often found in the pyrochlore mineral, the main commercial source for niobium, and columbite. The name comes from Greek mythology:Niobe, daughter of Tantalus since it is so similar to tantalum.",
      "sources": [
        "https://en.wikipedia.org/wiki/Niobium"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 42,
      "symbol": "Mo",
      "name": "Molybdenum",
      "category": "transition-metal",
      "block": "d",
      "group": 6,
      "period": 5,
      "atomicMass": 95.951,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s1 4d5",
      "standardState": "solid",
      "density": 10.28,
      "meltingPoint": 2896,
      "boilingPoint": 4912,
      "electronegativity": 2.16,
      "ionizationEnergy": 684.3,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Carl Wilhelm Scheele",
        "location": null,
        "details": null
      },
      "summary": "Molybdenum is a chemical element with symbol Mo and atomic number 42. The name is from Neo-Latin molybdaenum, from Ancient Greek Μόλυβδος molybdos, meaning lead, since its ores were confused with lead ores. Molybdenum minerals have been known throughout history, but the element was discovered (in the sense of differentiating it as a new entity from the mineral salts of other metals) in 1778 by Carl Wilhelm Scheele.",
      "sources": [
        "https://en.wikipedia.org/wiki/Molybdenum"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 43,
      "symbol": "Tc",
      "name": "Technetium",
      "category": "transition-metal",
      "block": "d",
      "group": 7,
      "period": 5,
      "atomicMass": 98,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d5",
      "standardState": "solid",
      "density": 11,
      "meltingPoint": 2430,
      "boilingPoint": 4538,
      "electronegativity": 1.9,
      "ionizationEnergy": 702,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Emilio Segrè",
        "location": null,
        "details": null
      },
      "summary": "Technetium (/tɛkˈniːʃiəm/) is a chemical element with symbol Tc and atomic number 43. It is the element with the lowest atomic number in the periodic table that has no stable isotopes:every form of it is radioactive. Nearly all technetium is produced synthetically, and only minute amounts are found in nature.",
      "sources": [
        "https://en.wikipedia.org/wiki/Technetium"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 44,
      "symbol": "Ru",
      "name": "Ruthenium",
      "category": "transition-metal",
      "block": "d",
      "group": 8,
      "period": 5,
      "atomicMass": 101.072,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s1 4d7",
      "standardState": "solid",
      "density": 12.45,
      "meltingPoint": 2607,
      "boilingPoint": 4423,
      "electronegativity": 2.2,
      "ionizationEnergy": 710.2,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Karl Ernst Claus",
        "location": null,
        "details": null
      },
      "summary": "Ruthenium is a chemical element with symbol Ru and atomic number 44. It is a rare transition metal belonging to the platinum group of the periodic table. Like the other metals of the platinum group, ruthenium is inert to most other chemicals.",
      "sources": [
        "https://en.wikipedia.org/wiki/Ruthenium"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 45,
      "symbol": "Rh",
      "name": "Rhodium",
      "category": "transition-metal",
      "block": "d",
      "group": 9,
      "period": 5,
      "atomicMass": 102.905502,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s1 4d8",
      "standardState": "solid",
      "density": 12.41,
      "meltingPoint": 2237,
      "boilingPoint": 3968,
      "electronegativity": 2.28,
      "ionizationEnergy": 719.7,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "William Hyde Wollaston",
        "location": null,
        "details": null
      },
      "summary": "Rhodium is a chemical element with symbol Rh and atomic number 45. It is a rare, silvery-white, hard, and chemically inert transition metal. It is a member of the platinum group.",
      "sources": [
        "https://en.wikipedia.org/wiki/Rhodium"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 46,
      "symbol": "Pd",
      "name": "Palladium",
      "category": "transition-metal",
      "block": "d",
      "group": 10,
      "period": 5,
      "atomicMass": 106.421,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 4d10",
      "standardState": "solid",
      "density": 12.023,
      "meltingPoint": 1828.05,
      "boilingPoint": 3236,
      "electronegativity": 2.2,
      "ionizationEnergy": 804.4,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "William Hyde Wollaston",
        "location": null,
        "details": null
      },
      "summary": "Palladium is a chemical element with symbol Pd and atomic number 46. It is a rare and lustrous silvery-white metal discovered in 1803 by William Hyde Wollaston. He named it after the asteroid Pallas, which was itself named after the epithet of the Greek goddess Athena, acquired by her when she slew Pallas.",
      "sources": [
        "https://en.wikipedia.org/wiki/Palladium"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 47,
      "symbol": "Ag",
      "name": "Silver",
      "category": "transition-metal",
      "block": "d",
      "group": 11,
      "period": 5,
      "atomicMass": 107.86822,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s1 4d10",
      "standardState": "solid",
      "density": 10.49,
      "meltingPoint": 1234.93,
      "boilingPoint": 2435,
      "electronegativity": 1.93,
      "ionizationEnergy": 731,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "unknown, before 5000 BC",
        "location": null,
        "details": null
      },
      "summary": "Silver is a chemical element with symbol Ag (Greek:άργυρος árguros, Latin:argentum, both from the Indo-European root *h₂erǵ- for \"grey\" or \"shining\") and atomic number 47. A soft, white, lustrous transition metal, it possesses the highest electrical conductivity, thermal conductivity and reflectivity of any metal. The metal occurs naturally in its pure, free form (native silver), as an alloy with gold and other metals, and in minerals such as argentite and chlorargyrite.",
      "sources": [
        "https://en.wikipedia.org/wiki/Silver"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 48,
      "symbol": "Cd",
      "name": "Cadmium",
      "category": "transition-metal",
      "block": "d",
      "group": 12,
      "period": 5,
      "atomicMass": 112.4144,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10",
      "standardState": "solid",
      "density": 8.65,
      "meltingPoint": 594.22,
      "boilingPoint": 1040,
      "electronegativity": 1.69,
      "ionizationEnergy": 867.8,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Karl Samuel Leberecht Hermann",
        "location": null,
        "details": null
      },
      "summary": "Cadmium is a chemical element with symbol Cd and atomic number 48. This soft, bluish-white metal is chemically similar to the two other stable metals in group 12, zinc and mercury. Like zinc, it prefers oxidation state +2 in most of its compounds and like mercury it shows a low melting point compared to transition metals.",
      "sources": [
        "https://en.wikipedia.org/wiki/Cadmium"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 49,
      "symbol": "In",
      "name": "Indium",
      "category": "post-transition-metal",
      "block": "p",
      "group": 13,
      "period": 5,
      "atomicMass": 114.8181,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p1",
      "standardState": "solid",
      "density": 7.31,
      "meltingPoint": 429.7485,
      "boilingPoint": 2345,
      "electronegativity": 1.78,
      "ionizationEnergy": 558.3,
      "reactivity": "low",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Ferdinand Reich",
        "location": null,
        "details": null
      },
      "summary": "Indium is a chemical element with symbol In and atomic number 49. It is a post-transition metallic element that is rare in Earth's crust. The metal is very soft, malleable and easily fusible, with a melting point higher than sodium, but lower than lithium or tin.",
      "sources": [
        "https://en.wikipedia.org/wiki/Indium"
      ],
      "tags": [
        "post-transition-metal",
        "solid",
        "low",
        "p"
      ]
    },
    {
      "atomicNumber": 50,
      "symbol": "Sn",
      "name": "Tin",
      "category": "post-transition-metal",
      "block": "p",
      "group": 14,
      "period": 5,
      "atomicMass": 118.7107,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p2",
      "standardState": "solid",
      "density": 7.365,
      "meltingPoint": 505.08,
      "boilingPoint": 2875,
      "electronegativity": 1.96,
      "ionizationEnergy": 708.6,
      "reactivity": "low",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "unknown, before 3500 BC",
        "location": null,
        "details": null
      },
      "summary": "Tin is a chemical element with the symbol Sn (for Latin:stannum) and atomic number 50. It is a main group metal in group 14 of the periodic table. Tin shows a chemical similarity to both neighboring group-14 elements, germanium and lead, and has two possible oxidation states, +2 and the slightly more stable +4.",
      "sources": [
        "https://en.wikipedia.org/wiki/Tin"
      ],
      "tags": [
        "post-transition-metal",
        "solid",
        "low",
        "p"
      ]
    },
    {
      "atomicNumber": 51,
      "symbol": "Sb",
      "name": "Antimony",
      "category": "metalloid",
      "block": "p",
      "group": 15,
      "period": 5,
      "atomicMass": 121.7601,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p3",
      "standardState": "solid",
      "density": 6.697,
      "meltingPoint": 903.78,
      "boilingPoint": 1908,
      "electronegativity": 2.05,
      "ionizationEnergy": 834,
      "reactivity": "low",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "unknown, before 3000 BC",
        "location": null,
        "details": null
      },
      "summary": "Antimony is a chemical element with symbol Sb (from Latin:stibium) and atomic number 51. A lustrous gray metalloid, it is found in nature mainly as the sulfide mineral stibnite (Sb2S3). Antimony compounds have been known since ancient times and were used for cosmetics; metallic antimony was also known, but it was erroneously identified as lead upon its discovery.",
      "sources": [
        "https://en.wikipedia.org/wiki/Antimony"
      ],
      "tags": [
        "metalloid",
        "solid",
        "low",
        "p"
      ]
    },
    {
      "atomicNumber": 52,
      "symbol": "Te",
      "name": "Tellurium",
      "category": "metalloid",
      "block": "p",
      "group": 16,
      "period": 5,
      "atomicMass": 127.603,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p4",
      "standardState": "solid",
      "density": 6.24,
      "meltingPoint": 722.66,
      "boilingPoint": 1261,
      "electronegativity": 2.1,
      "ionizationEnergy": 869.3,
      "reactivity": "low",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Franz-Joseph Müller von Reichenstein",
        "location": null,
        "details": null
      },
      "summary": "Tellurium is a chemical element with symbol Te and atomic number 52. It is a brittle, mildly toxic, rare, silver-white metalloid. Tellurium is chemically related to selenium and sulfur.",
      "sources": [
        "https://en.wikipedia.org/wiki/Tellurium"
      ],
      "tags": [
        "metalloid",
        "solid",
        "low",
        "p"
      ]
    },
    {
      "atomicNumber": 53,
      "symbol": "I",
      "name": "Iodine",
      "category": "halogen",
      "block": "p",
      "group": 17,
      "period": 5,
      "atomicMass": 126.904473,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p5",
      "standardState": "solid",
      "density": 4.933,
      "meltingPoint": 386.85,
      "boilingPoint": 457.4,
      "electronegativity": 2.66,
      "ionizationEnergy": 1008.4,
      "reactivity": "high",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Bernard Courtois",
        "location": null,
        "details": null
      },
      "summary": "Iodine is a chemical element with symbol I and atomic number 53. The name is from Greek ἰοειδής ioeidēs, meaning violet or purple, due to the color of iodine vapor. Iodine and its compounds are primarily used in nutrition, and industrially in the production of acetic acid and certain polymers.",
      "sources": [
        "https://en.wikipedia.org/wiki/Iodine"
      ],
      "tags": [
        "halogen",
        "solid",
        "high",
        "p"
      ]
    },
    {
      "atomicNumber": 54,
      "symbol": "Xe",
      "name": "Xenon",
      "category": "noble-gas",
      "block": "p",
      "group": 18,
      "period": 5,
      "atomicMass": 131.2936,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6",
      "standardState": "gas",
      "density": 5.894,
      "meltingPoint": 161.4,
      "boilingPoint": 165.051,
      "electronegativity": 2.6,
      "ionizationEnergy": 1170.4,
      "reactivity": "inert",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "William Ramsay",
        "location": null,
        "details": null
      },
      "summary": "Xenon is a chemical element with symbol Xe and atomic number 54. It is a colorless, dense, odorless noble gas, that occurs in the Earth's atmosphere in trace amounts. Although generally unreactive, xenon can undergo a few chemical reactions such as the formation of xenon hexafluoroplatinate, the first noble gas compound to be synthesized.",
      "sources": [
        "https://en.wikipedia.org/wiki/Xenon"
      ],
      "tags": [
        "noble-gas",
        "gas",
        "inert",
        "p"
      ]
    },
    {
      "atomicNumber": 55,
      "symbol": "Cs",
      "name": "Cesium",
      "category": "alkali-metal",
      "block": "s",
      "group": 1,
      "period": 6,
      "atomicMass": 132.905451966,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s1",
      "standardState": "solid",
      "density": 1.93,
      "meltingPoint": 301.7,
      "boilingPoint": 944,
      "electronegativity": 0.79,
      "ionizationEnergy": 375.7,
      "reactivity": "very-high",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Robert Bunsen",
        "location": null,
        "details": null
      },
      "summary": "Caesium or cesium is a chemical element with symbol Cs and atomic number 55. It is a soft, silvery-gold alkali metal with a melting point of 28 °C (82 °F), which makes it one of only five elemental metals that are liquid at or near room temperature. Caesium is an alkali metal and has physical and chemical properties similar to those of rubidium and potassium.",
      "sources": [
        "https://en.wikipedia.org/wiki/Cesium"
      ],
      "tags": [
        "alkali-metal",
        "solid",
        "very-high",
        "s"
      ]
    },
    {
      "atomicNumber": 56,
      "symbol": "Ba",
      "name": "Barium",
      "category": "alkaline-earth-metal",
      "block": "s",
      "group": 2,
      "period": 6,
      "atomicMass": 137.3277,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2",
      "standardState": "solid",
      "density": 3.51,
      "meltingPoint": 1000,
      "boilingPoint": 2118,
      "electronegativity": 0.89,
      "ionizationEnergy": 502.9,
      "reactivity": "very-high",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Carl Wilhelm Scheele",
        "location": null,
        "details": null
      },
      "summary": "Barium is a chemical element with symbol Ba and atomic number 56. It is the fifth element in Group 2, a soft silvery metallic alkaline earth metal. Because of its high chemical reactivity barium is never found in nature as a free element.",
      "sources": [
        "https://en.wikipedia.org/wiki/Barium"
      ],
      "tags": [
        "alkaline-earth-metal",
        "solid",
        "very-high",
        "s"
      ]
    },
    {
      "atomicNumber": 57,
      "symbol": "La",
      "name": "Lanthanum",
      "category": "lanthanide",
      "block": "f",
      "group": 3,
      "period": 6,
      "atomicMass": 138.905477,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 5d1",
      "standardState": "solid",
      "density": 6.162,
      "meltingPoint": 1193,
      "boilingPoint": 3737,
      "electronegativity": 1.1,
      "ionizationEnergy": 538.1,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Carl Gustaf Mosander",
        "location": null,
        "details": null
      },
      "summary": "Lanthanum is a soft, ductile, silvery-white metallic chemical element with symbol La and atomic number 57. It tarnishes rapidly when exposed to air and is soft enough to be cut with a knife. It gave its name to the lanthanide series, a group of 15 similar elements between lanthanum and lutetium in the periodic table:it is also sometimes considered the first element of the 6th-period transition metals.",
      "sources": [
        "https://en.wikipedia.org/wiki/Lanthanum"
      ],
      "tags": [
        "lanthanide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 58,
      "symbol": "Ce",
      "name": "Cerium",
      "category": "lanthanide",
      "block": "f",
      "group": 3,
      "period": 6,
      "atomicMass": 140.1161,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 5d1 4f1",
      "standardState": "solid",
      "density": 6.77,
      "meltingPoint": 1068,
      "boilingPoint": 3716,
      "electronegativity": 1.12,
      "ionizationEnergy": 534.4,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Martin Heinrich Klaproth",
        "location": null,
        "details": null
      },
      "summary": "Cerium is a chemical element with symbol Ce and atomic number 58. It is a soft, silvery, ductile metal which easily oxidizes in air. Cerium was named after the dwarf planet Ceres (itself named after the Roman goddess of agriculture).",
      "sources": [
        "https://en.wikipedia.org/wiki/Cerium"
      ],
      "tags": [
        "lanthanide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 59,
      "symbol": "Pr",
      "name": "Praseodymium",
      "category": "lanthanide",
      "block": "f",
      "group": 3,
      "period": 6,
      "atomicMass": 140.907662,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f3",
      "standardState": "solid",
      "density": 6.77,
      "meltingPoint": 1208,
      "boilingPoint": 3403,
      "electronegativity": 1.13,
      "ionizationEnergy": 527,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Carl Auer von Welsbach",
        "location": null,
        "details": null
      },
      "summary": "Praseodymium is a chemical element with symbol Pr and atomic number 59. Praseodymium is a soft, silvery, malleable and ductile metal in the lanthanide group. It is valued for its magnetic, electrical, chemical, and optical properties.",
      "sources": [
        "https://en.wikipedia.org/wiki/Praseodymium"
      ],
      "tags": [
        "lanthanide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 60,
      "symbol": "Nd",
      "name": "Neodymium",
      "category": "lanthanide",
      "block": "f",
      "group": 3,
      "period": 6,
      "atomicMass": 144.2423,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f4",
      "standardState": "solid",
      "density": 7.01,
      "meltingPoint": 1297,
      "boilingPoint": 3347,
      "electronegativity": 1.14,
      "ionizationEnergy": 533.1,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Carl Auer von Welsbach",
        "location": null,
        "details": null
      },
      "summary": "Neodymium is a chemical element with symbol Nd and atomic number 60. It is a soft silvery metal that tarnishes in air. Neodymium was discovered in 1885 by the Austrian chemist Carl Auer von Welsbach.",
      "sources": [
        "https://en.wikipedia.org/wiki/Neodymium"
      ],
      "tags": [
        "lanthanide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 61,
      "symbol": "Pm",
      "name": "Promethium",
      "category": "lanthanide",
      "block": "f",
      "group": 3,
      "period": 6,
      "atomicMass": 145,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f5",
      "standardState": "solid",
      "density": 7.26,
      "meltingPoint": 1315,
      "boilingPoint": 3273,
      "electronegativity": 1.13,
      "ionizationEnergy": 540,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Chien Shiung Wu",
        "location": null,
        "details": null
      },
      "summary": "Promethium, originally prometheum, is a chemical element with the symbol Pm and atomic number 61. All of its isotopes are radioactive; it is one of only two such elements that are followed in the periodic table by elements with stable forms, a distinction shared with technetium. Chemically, promethium is a lanthanide, which forms salts when combined with other elements.",
      "sources": [
        "https://en.wikipedia.org/wiki/Promethium"
      ],
      "tags": [
        "lanthanide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 62,
      "symbol": "Sm",
      "name": "Samarium",
      "category": "lanthanide",
      "block": "f",
      "group": 3,
      "period": 6,
      "atomicMass": 150.362,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f6",
      "standardState": "solid",
      "density": 7.52,
      "meltingPoint": 1345,
      "boilingPoint": 2173,
      "electronegativity": 1.17,
      "ionizationEnergy": 544.5,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Lecoq de Boisbaudran",
        "location": null,
        "details": null
      },
      "summary": "Samarium is a chemical element with symbol Sm and atomic number 62. It is a moderately hard silvery metal that readily oxidizes in air. Being a typical member of the lanthanide series, samarium usually assumes the oxidation state +3.",
      "sources": [
        "https://en.wikipedia.org/wiki/Samarium"
      ],
      "tags": [
        "lanthanide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 63,
      "symbol": "Eu",
      "name": "Europium",
      "category": "lanthanide",
      "block": "f",
      "group": 3,
      "period": 6,
      "atomicMass": 151.9641,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f7",
      "standardState": "solid",
      "density": 5.264,
      "meltingPoint": 1099,
      "boilingPoint": 1802,
      "electronegativity": 1.2,
      "ionizationEnergy": 547.1,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Eugène-Anatole Demarçay",
        "location": null,
        "details": null
      },
      "summary": "Europium is a chemical element with symbol Eu and atomic number 63. It was isolated in 1901 and is named after the continent of Europe. It is a moderately hard, silvery metal which readily oxidizes in air and water.",
      "sources": [
        "https://en.wikipedia.org/wiki/Europium"
      ],
      "tags": [
        "lanthanide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 64,
      "symbol": "Gd",
      "name": "Gadolinium",
      "category": "lanthanide",
      "block": "f",
      "group": 3,
      "period": 6,
      "atomicMass": 157.253,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f7 5d1",
      "standardState": "solid",
      "density": 7.9,
      "meltingPoint": 1585,
      "boilingPoint": 3273,
      "electronegativity": 1.2,
      "ionizationEnergy": 593.4,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Jean Charles Galissard de Marignac",
        "location": null,
        "details": null
      },
      "summary": "Gadolinium is a chemical element with symbol Gd and atomic number 64. It is a silvery-white, malleable and ductile rare-earth metal. It is found in nature only in combined (salt) form.",
      "sources": [
        "https://en.wikipedia.org/wiki/Gadolinium"
      ],
      "tags": [
        "lanthanide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 65,
      "symbol": "Tb",
      "name": "Terbium",
      "category": "lanthanide",
      "block": "f",
      "group": 3,
      "period": 6,
      "atomicMass": 158.925352,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f9",
      "standardState": "solid",
      "density": 8.23,
      "meltingPoint": 1629,
      "boilingPoint": 3396,
      "electronegativity": 1.1,
      "ionizationEnergy": 565.8,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Carl Gustaf Mosander",
        "location": null,
        "details": null
      },
      "summary": "Terbium is a chemical element with symbol Tb and atomic number 65. It is a silvery-white rare earth metal that is malleable, ductile and soft enough to be cut with a knife. Terbium is never found in nature as a free element, but it is contained in many minerals, including cerite, gadolinite, monazite, xenotime and euxenite.",
      "sources": [
        "https://en.wikipedia.org/wiki/Terbium"
      ],
      "tags": [
        "lanthanide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 66,
      "symbol": "Dy",
      "name": "Dysprosium",
      "category": "lanthanide",
      "block": "f",
      "group": 3,
      "period": 6,
      "atomicMass": 162.5001,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f10",
      "standardState": "solid",
      "density": 8.54,
      "meltingPoint": 1680,
      "boilingPoint": 2840,
      "electronegativity": 1.22,
      "ionizationEnergy": 573,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Lecoq de Boisbaudran",
        "location": null,
        "details": null
      },
      "summary": "Dysprosium is a chemical element with the symbol Dy and atomic number 66. It is a rare earth element with a metallic silver luster. Dysprosium is never found in nature as a free element, though it is found in various minerals, such as xenotime.",
      "sources": [
        "https://en.wikipedia.org/wiki/Dysprosium"
      ],
      "tags": [
        "lanthanide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 67,
      "symbol": "Ho",
      "name": "Holmium",
      "category": "lanthanide",
      "block": "f",
      "group": 3,
      "period": 6,
      "atomicMass": 164.930332,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f11",
      "standardState": "solid",
      "density": 8.79,
      "meltingPoint": 1734,
      "boilingPoint": 2873,
      "electronegativity": 1.23,
      "ionizationEnergy": 581,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Marc Delafontaine",
        "location": null,
        "details": null
      },
      "summary": "Holmium is a chemical element with symbol Ho and atomic number 67. Part of the lanthanide series, holmium is a rare earth element. Holmium was discovered by Swedish chemist Per Theodor Cleve.",
      "sources": [
        "https://en.wikipedia.org/wiki/Holmium"
      ],
      "tags": [
        "lanthanide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 68,
      "symbol": "Er",
      "name": "Erbium",
      "category": "lanthanide",
      "block": "f",
      "group": 3,
      "period": 6,
      "atomicMass": 167.2593,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f12",
      "standardState": "solid",
      "density": 9.066,
      "meltingPoint": 1802,
      "boilingPoint": 3141,
      "electronegativity": 1.24,
      "ionizationEnergy": 589.3,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Carl Gustaf Mosander",
        "location": null,
        "details": null
      },
      "summary": "Erbium is a chemical element in the lanthanide series, with symbol Er and atomic number 68. A silvery-white solid metal when artificially isolated, natural erbium is always found in chemical combination with other elements on Earth. As such, it is a rare earth element which is associated with several other rare elements in the mineral gadolinite from Ytterby in Sweden, where yttrium, ytterbium, and terbium were discovered.",
      "sources": [
        "https://en.wikipedia.org/wiki/Erbium"
      ],
      "tags": [
        "lanthanide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 69,
      "symbol": "Tm",
      "name": "Thulium",
      "category": "lanthanide",
      "block": "f",
      "group": 3,
      "period": 6,
      "atomicMass": 168.934222,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f13",
      "standardState": "solid",
      "density": 9.32,
      "meltingPoint": 1818,
      "boilingPoint": 2223,
      "electronegativity": 1.25,
      "ionizationEnergy": 596.7,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Per Teodor Cleve",
        "location": null,
        "details": null
      },
      "summary": "Thulium is a chemical element with symbol Tm and atomic number 69. It is the thirteenth and antepenultimate (third-last) element in the lanthanide series. Like the other lanthanides, the most common oxidation state is +3, seen in its oxide, halides and other compounds.",
      "sources": [
        "https://en.wikipedia.org/wiki/Thulium"
      ],
      "tags": [
        "lanthanide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 70,
      "symbol": "Yb",
      "name": "Ytterbium",
      "category": "lanthanide",
      "block": "f",
      "group": 3,
      "period": 6,
      "atomicMass": 173.0451,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14",
      "standardState": "solid",
      "density": 6.9,
      "meltingPoint": 1097,
      "boilingPoint": 1469,
      "electronegativity": 1.1,
      "ionizationEnergy": 603.4,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Jean Charles Galissard de Marignac",
        "location": null,
        "details": null
      },
      "summary": "Ytterbium is a chemical element with symbol Yb and atomic number 70. It is the fourteenth and penultimate element in the lanthanide series, which is the basis of the relative stability of its +2 oxidation state. However, like the other lanthanides, its most common oxidation state is +3, seen in its oxide, halides and other compounds.",
      "sources": [
        "https://en.wikipedia.org/wiki/Ytterbium"
      ],
      "tags": [
        "lanthanide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 71,
      "symbol": "Lu",
      "name": "Lutetium",
      "category": "lanthanide",
      "block": "d",
      "group": 3,
      "period": 6,
      "atomicMass": 174.96681,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d1",
      "standardState": "solid",
      "density": 9.841,
      "meltingPoint": 1925,
      "boilingPoint": 3675,
      "electronegativity": 1.27,
      "ionizationEnergy": 523.5,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Georges Urbain",
        "location": null,
        "details": null
      },
      "summary": "Lutetium is a chemical element with symbol Lu and atomic number 71. It is a silvery white metal, which resists corrosion in dry, but not in moist air. It is considered the first element of the 6th-period transition metals and the last element in the lanthanide series, and is traditionally counted among the rare earths.",
      "sources": [
        "https://en.wikipedia.org/wiki/Lutetium"
      ],
      "tags": [
        "lanthanide",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 72,
      "symbol": "Hf",
      "name": "Hafnium",
      "category": "transition-metal",
      "block": "d",
      "group": 4,
      "period": 6,
      "atomicMass": 178.492,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d2",
      "standardState": "solid",
      "density": 13.31,
      "meltingPoint": 2506,
      "boilingPoint": 4876,
      "electronegativity": 1.3,
      "ionizationEnergy": 658.5,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Dirk Coster",
        "location": null,
        "details": null
      },
      "summary": "Hafnium is a chemical element with symbol Hf and atomic number 72. A lustrous, silvery gray, tetravalent transition metal, hafnium chemically resembles zirconium and is found in zirconium minerals. Its existence was predicted by Dmitri Mendeleev in 1869, though it was not identified until 1923, making it the penultimate stable element to be discovered (rhenium was identified two years later).",
      "sources": [
        "https://en.wikipedia.org/wiki/Hafnium"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 73,
      "symbol": "Ta",
      "name": "Tantalum",
      "category": "transition-metal",
      "block": "d",
      "group": 5,
      "period": 6,
      "atomicMass": 180.947882,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d3",
      "standardState": "solid",
      "density": 16.69,
      "meltingPoint": 3290,
      "boilingPoint": 5731,
      "electronegativity": 1.5,
      "ionizationEnergy": 761,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Anders Gustaf Ekeberg",
        "location": null,
        "details": null
      },
      "summary": "Tantalum is a chemical element with symbol Ta and atomic number 73. Previously known as tantalium, its name comes from Tantalus, an antihero from Greek mythology. Tantalum is a rare, hard, blue-gray, lustrous transition metal that is highly corrosion-resistant.",
      "sources": [
        "https://en.wikipedia.org/wiki/Tantalum"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 74,
      "symbol": "W",
      "name": "Tungsten",
      "category": "transition-metal",
      "block": "d",
      "group": 6,
      "period": 6,
      "atomicMass": 183.841,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d4",
      "standardState": "solid",
      "density": 19.25,
      "meltingPoint": 3695,
      "boilingPoint": 6203,
      "electronegativity": 2.36,
      "ionizationEnergy": 770,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Carl Wilhelm Scheele",
        "location": null,
        "details": null
      },
      "summary": "Tungsten, also known as wolfram, is a chemical element with symbol W and atomic number 74. The word tungsten comes from the Swedish language tung sten, which directly translates to heavy stone. Its name in Swedish is volfram, however, in order to distinguish it from scheelite, which in Swedish is alternatively named tungsten.",
      "sources": [
        "https://en.wikipedia.org/wiki/Tungsten"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 75,
      "symbol": "Re",
      "name": "Rhenium",
      "category": "transition-metal",
      "block": "d",
      "group": 7,
      "period": 6,
      "atomicMass": 186.2071,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d5",
      "standardState": "solid",
      "density": 21.02,
      "meltingPoint": 3459,
      "boilingPoint": 5869,
      "electronegativity": 1.9,
      "ionizationEnergy": 760,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Masataka Ogawa",
        "location": null,
        "details": null
      },
      "summary": "Rhenium is a chemical element with symbol Re and atomic number 75. It is a silvery-white, heavy, third-row transition metal in group 7 of the periodic table. With an estimated average concentration of 1 part per billion (ppb), rhenium is one of the rarest elements in the Earth's crust.",
      "sources": [
        "https://en.wikipedia.org/wiki/Rhenium"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 76,
      "symbol": "Os",
      "name": "Osmium",
      "category": "transition-metal",
      "block": "d",
      "group": 8,
      "period": 6,
      "atomicMass": 190.233,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d6",
      "standardState": "solid",
      "density": 22.59,
      "meltingPoint": 3306,
      "boilingPoint": 5285,
      "electronegativity": 2.2,
      "ionizationEnergy": 840,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Smithson Tennant",
        "location": null,
        "details": null
      },
      "summary": "Osmium (from Greek osme (ὀσμή) meaning \"smell\") is a chemical element with symbol Os and atomic number 76. It is a hard, brittle, bluish-white transition metal in the platinum group that is found as a trace element in alloys, mostly in platinum ores. Osmium is the densest naturally occurring element, with a density of 22.59 g/cm3.",
      "sources": [
        "https://en.wikipedia.org/wiki/Osmium"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 77,
      "symbol": "Ir",
      "name": "Iridium",
      "category": "transition-metal",
      "block": "d",
      "group": 9,
      "period": 6,
      "atomicMass": 192.2173,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d7",
      "standardState": "solid",
      "density": 22.56,
      "meltingPoint": 2719,
      "boilingPoint": 4403,
      "electronegativity": 2.2,
      "ionizationEnergy": 880,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Smithson Tennant",
        "location": null,
        "details": null
      },
      "summary": "Iridium is a chemical element with symbol Ir and atomic number 77. A very hard, brittle, silvery-white transition metal of the platinum group, iridium is generally credited with being the second densest element (after osmium) based on measured density, although calculations involving the space lattices of the elements show that iridium is denser. It is also the most corrosion-resistant metal, even at temperatures as high as 2000 °C. Although only certain molten salts and halogens are corrosive to solid iridium, finely divided iridium dust is much more reactive and can be flammable.",
      "sources": [
        "https://en.wikipedia.org/wiki/Iridium"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 78,
      "symbol": "Pt",
      "name": "Platinum",
      "category": "transition-metal",
      "block": "d",
      "group": 10,
      "period": 6,
      "atomicMass": 195.0849,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s1 4f14 5d9",
      "standardState": "solid",
      "density": 21.45,
      "meltingPoint": 2041.4,
      "boilingPoint": 4098,
      "electronegativity": 2.28,
      "ionizationEnergy": 870,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Antonio de Ulloa",
        "location": null,
        "details": null
      },
      "summary": "Platinum is a chemical element with symbol Pt and atomic number 78. It is a dense, malleable, ductile, highly unreactive, precious, gray-white transition metal. Its name is derived from the Spanish term platina, which is literally translated into \"little silver\".",
      "sources": [
        "https://en.wikipedia.org/wiki/Platinum"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 79,
      "symbol": "Au",
      "name": "Gold",
      "category": "transition-metal",
      "block": "d",
      "group": 11,
      "period": 6,
      "atomicMass": 196.9665695,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s1 4f14 5d10",
      "standardState": "solid",
      "density": 19.3,
      "meltingPoint": 1337.33,
      "boilingPoint": 3243,
      "electronegativity": 2.54,
      "ionizationEnergy": 890.1,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Middle East",
        "location": null,
        "details": null
      },
      "summary": "Gold is a chemical element with symbol Au (from Latin:aurum) and atomic number 79. In its purest form, it is a bright, slightly reddish yellow, dense, soft, malleable and ductile metal. Chemically, gold is a transition metal and a group 11 element.",
      "sources": [
        "https://en.wikipedia.org/wiki/Gold"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 80,
      "symbol": "Hg",
      "name": "Mercury",
      "category": "transition-metal",
      "block": "d",
      "group": 12,
      "period": 6,
      "atomicMass": 200.5923,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10",
      "standardState": "liquid",
      "density": 13.534,
      "meltingPoint": 234.321,
      "boilingPoint": 629.88,
      "electronegativity": 2,
      "ionizationEnergy": 1007.1,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "unknown, before 2000 BCE",
        "location": null,
        "details": null
      },
      "summary": "Mercury is a chemical element with symbol Hg and atomic number 80. It is commonly known as quicksilver and was formerly named hydrargyrum (/haɪˈdrɑːrdʒərəm/). A heavy, silvery d-block element, mercury is the only metallic element that is liquid at standard conditions for temperature and pressure; the only other element that is liquid under these conditions is bromine, though metals such as caesium, gallium, and rubidium melt just above room temperature.",
      "sources": [
        "https://en.wikipedia.org/wiki/Mercury (Element)"
      ],
      "tags": [
        "transition-metal",
        "liquid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 81,
      "symbol": "Tl",
      "name": "Thallium",
      "category": "post-transition-metal",
      "block": "p",
      "group": 13,
      "period": 6,
      "atomicMass": 204.38,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p1",
      "standardState": "solid",
      "density": 11.85,
      "meltingPoint": 577,
      "boilingPoint": 1746,
      "electronegativity": 1.62,
      "ionizationEnergy": 589.4,
      "reactivity": "low",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "William Crookes",
        "location": null,
        "details": null
      },
      "summary": "Thallium is a chemical element with symbol Tl and atomic number 81. This soft gray post-transition metal is not found free in nature. When isolated, it resembles tin, but discolors when exposed to air.",
      "sources": [
        "https://en.wikipedia.org/wiki/Thallium"
      ],
      "tags": [
        "post-transition-metal",
        "solid",
        "low",
        "p"
      ]
    },
    {
      "atomicNumber": 82,
      "symbol": "Pb",
      "name": "Lead",
      "category": "post-transition-metal",
      "block": "p",
      "group": 14,
      "period": 6,
      "atomicMass": 207.21,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p2",
      "standardState": "solid",
      "density": 11.34,
      "meltingPoint": 600.61,
      "boilingPoint": 2022,
      "electronegativity": 1.87,
      "ionizationEnergy": 715.6,
      "reactivity": "low",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Middle East",
        "location": null,
        "details": null
      },
      "summary": "Lead (/lɛd/) is a chemical element in the carbon group with symbol Pb (from Latin:plumbum) and atomic number 82. Lead is a soft, malleable and heavy post-transition metal. Metallic lead has a bluish-white color after being freshly cut, but it soon tarnishes to a dull grayish color when exposed to air.",
      "sources": [
        "https://en.wikipedia.org/wiki/Lead_(element)"
      ],
      "tags": [
        "post-transition-metal",
        "solid",
        "low",
        "p"
      ]
    },
    {
      "atomicNumber": 83,
      "symbol": "Bi",
      "name": "Bismuth",
      "category": "post-transition-metal",
      "block": "p",
      "group": 15,
      "period": 6,
      "atomicMass": 208.980401,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p3",
      "standardState": "solid",
      "density": 9.78,
      "meltingPoint": 544.7,
      "boilingPoint": 1837,
      "electronegativity": 2.02,
      "ionizationEnergy": 703,
      "reactivity": "low",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Claude François Geoffroy",
        "location": null,
        "details": null
      },
      "summary": "Bismuth is a chemical element with symbol Bi and atomic number 83. Bismuth, a pentavalent post-transition metal, chemically resembles arsenic and antimony. Elemental bismuth may occur naturally, although its sulfide and oxide form important commercial ores.",
      "sources": [
        "https://en.wikipedia.org/wiki/Bismuth"
      ],
      "tags": [
        "post-transition-metal",
        "solid",
        "low",
        "p"
      ]
    },
    {
      "atomicNumber": 84,
      "symbol": "Po",
      "name": "Polonium",
      "category": "post-transition-metal",
      "block": "p",
      "group": 16,
      "period": 6,
      "atomicMass": 209,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p4",
      "standardState": "solid",
      "density": 9.196,
      "meltingPoint": 527,
      "boilingPoint": 1235,
      "electronegativity": 2,
      "ionizationEnergy": 812.1,
      "reactivity": "low",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Pierre Curie",
        "location": null,
        "details": null
      },
      "summary": "Polonium is a chemical element with symbol Po and atomic number 84, discovered in 1898 by Marie Curie and Pierre Curie. A rare and highly radioactive element with no stable isotopes, polonium is chemically similar to bismuth and tellurium, and it occurs in uranium ores. Applications of polonium are few.",
      "sources": [
        "https://en.wikipedia.org/wiki/Polonium"
      ],
      "tags": [
        "post-transition-metal",
        "solid",
        "low",
        "p"
      ]
    },
    {
      "atomicNumber": 85,
      "symbol": "At",
      "name": "Astatine",
      "category": "metalloid",
      "block": "p",
      "group": 17,
      "period": 6,
      "atomicMass": 210,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p5",
      "standardState": "solid",
      "density": 6.35,
      "meltingPoint": 575,
      "boilingPoint": 610,
      "electronegativity": 2.2,
      "ionizationEnergy": 899.003,
      "reactivity": "low",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Dale R. Corson",
        "location": null,
        "details": null
      },
      "summary": "Astatine is a very rare radioactive chemical element with the chemical symbol At and atomic number 85. It occurs on Earth as the decay product of various heavier elements. All its isotopes are short-lived; the most stable is astatine-210, with a half-life of 8.1 hours.",
      "sources": [
        "https://en.wikipedia.org/wiki/Astatine"
      ],
      "tags": [
        "metalloid",
        "solid",
        "low",
        "p"
      ]
    },
    {
      "atomicNumber": 86,
      "symbol": "Rn",
      "name": "Radon",
      "category": "noble-gas",
      "block": "p",
      "group": 18,
      "period": 6,
      "atomicMass": 222,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6",
      "standardState": "gas",
      "density": 9.73,
      "meltingPoint": 202,
      "boilingPoint": 211.5,
      "electronegativity": 2.2,
      "ionizationEnergy": 1037,
      "reactivity": "inert",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Friedrich Ernst Dorn",
        "location": null,
        "details": null
      },
      "summary": "Radon is a chemical element with symbol Rn and atomic number 86. It is a radioactive, colorless, odorless, tasteless noble gas, occurring naturally as a decay product of radium. Its most stable isotope, 222Rn, has a half-life of 3.8 days.",
      "sources": [
        "https://en.wikipedia.org/wiki/Radon"
      ],
      "tags": [
        "noble-gas",
        "gas",
        "inert",
        "p"
      ]
    },
    {
      "atomicNumber": 87,
      "symbol": "Fr",
      "name": "Francium",
      "category": "alkali-metal",
      "block": "s",
      "group": 1,
      "period": 7,
      "atomicMass": 223,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s1",
      "standardState": "solid",
      "density": 1.87,
      "meltingPoint": 300,
      "boilingPoint": 950,
      "electronegativity": 0.79,
      "ionizationEnergy": 380,
      "reactivity": "very-high",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Marguerite Perey",
        "location": null,
        "details": null
      },
      "summary": "Francium is a chemical element with symbol Fr and atomic number 87. It used to be known as eka-caesium and actinium K. It is the second-least electronegative element, behind only caesium. Francium is a highly radioactive metal that decays into astatine, radium, and radon.",
      "sources": [
        "https://en.wikipedia.org/wiki/Francium"
      ],
      "tags": [
        "alkali-metal",
        "solid",
        "very-high",
        "s"
      ]
    },
    {
      "atomicNumber": 88,
      "symbol": "Ra",
      "name": "Radium",
      "category": "alkaline-earth-metal",
      "block": "s",
      "group": 2,
      "period": 7,
      "atomicMass": 226,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2",
      "standardState": "solid",
      "density": 5.5,
      "meltingPoint": 1233,
      "boilingPoint": 2010,
      "electronegativity": 0.9,
      "ionizationEnergy": 509.3,
      "reactivity": "very-high",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Pierre Curie",
        "location": null,
        "details": null
      },
      "summary": "Radium is a chemical element with symbol Ra and atomic number 88. It is the sixth element in group 2 of the periodic table, also known as the alkaline earth metals. Pure radium is almost colorless, but it readily combines with nitrogen (rather than oxygen) on exposure to air, forming a black surface layer of radium nitride (Ra3N2).",
      "sources": [
        "https://en.wikipedia.org/wiki/Radium"
      ],
      "tags": [
        "alkaline-earth-metal",
        "solid",
        "very-high",
        "s"
      ]
    },
    {
      "atomicNumber": 89,
      "symbol": "Ac",
      "name": "Actinium",
      "category": "actinide",
      "block": "f",
      "group": 3,
      "period": 7,
      "atomicMass": 227,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 6d1",
      "standardState": "solid",
      "density": 10,
      "meltingPoint": 1500,
      "boilingPoint": 3500,
      "electronegativity": 1.1,
      "ionizationEnergy": 499,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Friedrich Oskar Giesel",
        "location": null,
        "details": null
      },
      "summary": "Actinium is a radioactive chemical element with symbol Ac (not to be confused with the abbreviation for an acetyl group) and atomic number 89, which was discovered in 1899. It was the first non-primordial radioactive element to be isolated. Polonium, radium and radon were observed before actinium, but they were not isolated until 1902.",
      "sources": [
        "https://en.wikipedia.org/wiki/Actinium"
      ],
      "tags": [
        "actinide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 90,
      "symbol": "Th",
      "name": "Thorium",
      "category": "actinide",
      "block": "f",
      "group": 3,
      "period": 7,
      "atomicMass": 232.03774,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 6d2",
      "standardState": "solid",
      "density": 11.724,
      "meltingPoint": 2023,
      "boilingPoint": 5061,
      "electronegativity": 1.3,
      "ionizationEnergy": 587,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Jöns Jakob Berzelius",
        "location": null,
        "details": null
      },
      "summary": "Thorium is a chemical element with symbol Th and atomic number 90. A radioactive actinide metal, thorium is one of only two significantly radioactive elements that still occur naturally in large quantities as a primordial element (the other being uranium). It was discovered in 1828 by the Norwegian Reverend and amateur mineralogist Morten Thrane Esmark and identified by the Swedish chemist Jöns Jakob Berzelius, who named it after Thor, the Norse god of thunder.",
      "sources": [
        "https://en.wikipedia.org/wiki/Thorium"
      ],
      "tags": [
        "actinide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 91,
      "symbol": "Pa",
      "name": "Protactinium",
      "category": "actinide",
      "block": "f",
      "group": 3,
      "period": 7,
      "atomicMass": 231.035882,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f2 6d1",
      "standardState": "solid",
      "density": 15.37,
      "meltingPoint": 1841,
      "boilingPoint": 4300,
      "electronegativity": 1.5,
      "ionizationEnergy": 568,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "William Crookes",
        "location": null,
        "details": null
      },
      "summary": "Protactinium is a chemical element with symbol Pa and atomic number 91. It is a dense, silvery-gray metal which readily reacts with oxygen, water vapor and inorganic acids. It forms various chemical compounds where protactinium is usually present in the oxidation state +5, but can also assume +4 and even +2 or +3 states.",
      "sources": [
        "https://en.wikipedia.org/wiki/Protactinium"
      ],
      "tags": [
        "actinide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 92,
      "symbol": "U",
      "name": "Uranium",
      "category": "actinide",
      "block": "f",
      "group": 3,
      "period": 7,
      "atomicMass": 238.028913,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f3 6d1",
      "standardState": "solid",
      "density": 19.1,
      "meltingPoint": 1405.3,
      "boilingPoint": 4404,
      "electronegativity": 1.38,
      "ionizationEnergy": 597.6,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Martin Heinrich Klaproth",
        "location": null,
        "details": null
      },
      "summary": "Uranium is a chemical element with symbol U and atomic number 92. It is a silvery-white metal in the actinide series of the periodic table. A uranium atom has 92 protons and 92 electrons, of which 6 are valence electrons.",
      "sources": [
        "https://en.wikipedia.org/wiki/Uranium"
      ],
      "tags": [
        "actinide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 93,
      "symbol": "Np",
      "name": "Neptunium",
      "category": "actinide",
      "block": "f",
      "group": 3,
      "period": 7,
      "atomicMass": 237,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f4 6d1",
      "standardState": "solid",
      "density": 20.45,
      "meltingPoint": 912,
      "boilingPoint": 4447,
      "electronegativity": 1.36,
      "ionizationEnergy": 604.5,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Edwin McMillan",
        "location": null,
        "details": null
      },
      "summary": "Neptunium is a chemical element with symbol Np and atomic number 93. A radioactive actinide metal, neptunium is the first transuranic element. Its position in the periodic table just after uranium, named after the planet Uranus, led to it being named after Neptune, the next planet beyond Uranus.",
      "sources": [
        "https://en.wikipedia.org/wiki/Neptunium"
      ],
      "tags": [
        "actinide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 94,
      "symbol": "Pu",
      "name": "Plutonium",
      "category": "actinide",
      "block": "f",
      "group": 3,
      "period": 7,
      "atomicMass": 244,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f6",
      "standardState": "solid",
      "density": 19.816,
      "meltingPoint": 912.5,
      "boilingPoint": 3505,
      "electronegativity": 1.28,
      "ionizationEnergy": 584.7,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Glenn T. Seaborg",
        "location": null,
        "details": null
      },
      "summary": "Plutonium is a transuranic radioactive chemical element with symbol Pu and atomic number 94. It is an actinide metal of silvery-gray appearance that tarnishes when exposed to air, and forms a dull coating when oxidized. The element normally exhibits six allotropes and four oxidation states.",
      "sources": [
        "https://en.wikipedia.org/wiki/Plutonium"
      ],
      "tags": [
        "actinide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 95,
      "symbol": "Am",
      "name": "Americium",
      "category": "actinide",
      "block": "f",
      "group": 3,
      "period": 7,
      "atomicMass": 243,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f7",
      "standardState": "solid",
      "density": 12,
      "meltingPoint": 1449,
      "boilingPoint": 2880,
      "electronegativity": 1.13,
      "ionizationEnergy": 578,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Glenn T. Seaborg",
        "location": null,
        "details": null
      },
      "summary": "Americium is a radioactive transuranic chemical element with symbol Am and atomic number 95. This member of the actinide series is located in the periodic table under the lanthanide element europium, and thus by analogy was named after the Americas. Americium was first produced in 1944 by the group of Glenn T.Seaborg from Berkeley, California, at the metallurgical laboratory of University of Chicago.",
      "sources": [
        "https://en.wikipedia.org/wiki/Americium"
      ],
      "tags": [
        "actinide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 96,
      "symbol": "Cm",
      "name": "Curium",
      "category": "actinide",
      "block": "f",
      "group": 3,
      "period": 7,
      "atomicMass": 247,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f7 6d1",
      "standardState": "solid",
      "density": 13.51,
      "meltingPoint": 1613,
      "boilingPoint": 3383,
      "electronegativity": 1.28,
      "ionizationEnergy": 581,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Glenn T. Seaborg",
        "location": null,
        "details": null
      },
      "summary": "Curium is a transuranic radioactive chemical element with symbol Cm and atomic number 96. This element of the actinide series was named after Marie and Pierre Curie – both were known for their research on radioactivity. Curium was first intentionally produced and identified in July 1944 by the group of Glenn T. Seaborg at the University of California, Berkeley.",
      "sources": [
        "https://en.wikipedia.org/wiki/Curium"
      ],
      "tags": [
        "actinide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 97,
      "symbol": "Bk",
      "name": "Berkelium",
      "category": "actinide",
      "block": "f",
      "group": 3,
      "period": 7,
      "atomicMass": 247,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f9",
      "standardState": "solid",
      "density": 14.78,
      "meltingPoint": 1259,
      "boilingPoint": 2900,
      "electronegativity": 1.3,
      "ionizationEnergy": 601,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Lawrence Berkeley National Laboratory",
        "location": null,
        "details": null
      },
      "summary": "Berkelium is a transuranic radioactive chemical element with symbol Bk and atomic number 97. It is a member of the actinide and transuranium element series. It is named after the city of Berkeley, California, the location of the University of California Radiation Laboratory where it was discovered in December 1949.",
      "sources": [
        "https://en.wikipedia.org/wiki/Berkelium"
      ],
      "tags": [
        "actinide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 98,
      "symbol": "Cf",
      "name": "Californium",
      "category": "actinide",
      "block": "f",
      "group": 3,
      "period": 7,
      "atomicMass": 251,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f10",
      "standardState": "solid",
      "density": 15.1,
      "meltingPoint": 1173,
      "boilingPoint": 1743,
      "electronegativity": 1.3,
      "ionizationEnergy": 608,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Lawrence Berkeley National Laboratory",
        "location": null,
        "details": null
      },
      "summary": "Californium is a radioactive metallic chemical element with symbol Cf and atomic number 98. The element was first made in 1950 at the University of California Radiation Laboratory in Berkeley, by bombarding curium with alpha particles (helium-4 ions). It is an actinide element, the sixth transuranium element to be synthesized, and has the second-highest atomic mass of all the elements that have been produced in amounts large enough to see with the unaided eye (after einsteinium).",
      "sources": [
        "https://en.wikipedia.org/wiki/Californium"
      ],
      "tags": [
        "actinide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 99,
      "symbol": "Es",
      "name": "Einsteinium",
      "category": "actinide",
      "block": "f",
      "group": 3,
      "period": 7,
      "atomicMass": 252,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f11",
      "standardState": "solid",
      "density": 8.84,
      "meltingPoint": 1133,
      "boilingPoint": 1269,
      "electronegativity": 1.3,
      "ionizationEnergy": 619,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Lawrence Berkeley National Laboratory",
        "location": null,
        "details": null
      },
      "summary": "Einsteinium is a synthetic element with symbol Es and atomic number 99. It is the seventh transuranic element, and an actinide. Einsteinium was discovered as a component of the debris of the first hydrogen bomb explosion in 1952, and named after Albert Einstein.",
      "sources": [
        "https://en.wikipedia.org/wiki/Einsteinium"
      ],
      "tags": [
        "actinide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 100,
      "symbol": "Fm",
      "name": "Fermium",
      "category": "actinide",
      "block": "f",
      "group": 3,
      "period": 7,
      "atomicMass": 257,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f12",
      "standardState": "solid",
      "density": null,
      "meltingPoint": 1800,
      "boilingPoint": null,
      "electronegativity": 1.3,
      "ionizationEnergy": 627,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Lawrence Berkeley National Laboratory",
        "location": null,
        "details": null
      },
      "summary": "Fermium is a synthetic element with symbol Fm and atomic number 100. It is a member of the actinide series. It is the heaviest element that can be formed by neutron bombardment of lighter elements, and hence the last element that can be prepared in macroscopic quantities, although pure fermium metal has not yet been prepared.",
      "sources": [
        "https://en.wikipedia.org/wiki/Fermium"
      ],
      "tags": [
        "actinide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 101,
      "symbol": "Md",
      "name": "Mendelevium",
      "category": "actinide",
      "block": "f",
      "group": 3,
      "period": 7,
      "atomicMass": 258,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f13",
      "standardState": "solid",
      "density": null,
      "meltingPoint": 1100,
      "boilingPoint": null,
      "electronegativity": 1.3,
      "ionizationEnergy": 635,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Lawrence Berkeley National Laboratory",
        "location": null,
        "details": null
      },
      "summary": "Mendelevium is a synthetic element with chemical symbol Md (formerly Mv) and atomic number 101. A metallic radioactive transuranic element in the actinide series, it is the first element that currently cannot be produced in macroscopic quantities through neutron bombardment of lighter elements. It is the antepenultimate actinide and the ninth transuranic element.",
      "sources": [
        "https://en.wikipedia.org/wiki/Mendelevium"
      ],
      "tags": [
        "actinide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 102,
      "symbol": "No",
      "name": "Nobelium",
      "category": "actinide",
      "block": "f",
      "group": 3,
      "period": 7,
      "atomicMass": 259,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14",
      "standardState": "solid",
      "density": null,
      "meltingPoint": 1100,
      "boilingPoint": null,
      "electronegativity": 1.3,
      "ionizationEnergy": 642,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Joint Institute for Nuclear Research",
        "location": null,
        "details": null
      },
      "summary": "Nobelium is a synthetic chemical element with symbol No and atomic number 102. It is named in honor of Alfred Nobel, the inventor of dynamite and benefactor of science. A radioactive metal, it is the tenth transuranic element and is the penultimate member of the actinide series.",
      "sources": [
        "https://en.wikipedia.org/wiki/Nobelium"
      ],
      "tags": [
        "actinide",
        "solid",
        "moderate",
        "f"
      ]
    },
    {
      "atomicNumber": 103,
      "symbol": "Lr",
      "name": "Lawrencium",
      "category": "actinide",
      "block": "d",
      "group": 3,
      "period": 7,
      "atomicMass": 266,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 7p1",
      "standardState": "solid",
      "density": null,
      "meltingPoint": 1900,
      "boilingPoint": null,
      "electronegativity": 1.3,
      "ionizationEnergy": 470,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Lawrence Berkeley National Laboratory",
        "location": null,
        "details": null
      },
      "summary": "Lawrencium is a synthetic chemical element with chemical symbol Lr (formerly Lw) and atomic number 103. It is named in honor of Ernest Lawrence, inventor of the cyclotron, a device that was used to discover many artificial radioactive elements. A radioactive metal, lawrencium is the eleventh transuranic element and is also the final member of the actinide series.",
      "sources": [
        "https://en.wikipedia.org/wiki/Lawrencium"
      ],
      "tags": [
        "actinide",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 104,
      "symbol": "Rf",
      "name": "Rutherfordium",
      "category": "transition-metal",
      "block": "d",
      "group": 4,
      "period": 7,
      "atomicMass": 267,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d2",
      "standardState": "solid",
      "density": 23.2,
      "meltingPoint": 2400,
      "boilingPoint": 5800,
      "electronegativity": null,
      "ionizationEnergy": 580,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Joint Institute for Nuclear Research",
        "location": null,
        "details": null
      },
      "summary": "Rutherfordium is a chemical element with symbol Rf and atomic number 104, named in honor of physicist Ernest Rutherford. It is a synthetic element (an element that can be created in a laboratory but is not found in nature) and radioactive; the most stable known isotope, 267Rf, has a half-life of approximately 1.3 hours. In the periodic table of the elements, it is a d - block element and the second of the fourth - row transition elements.",
      "sources": [
        "https://en.wikipedia.org/wiki/Rutherfordium"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 105,
      "symbol": "Db",
      "name": "Dubnium",
      "category": "transition-metal",
      "block": "d",
      "group": 5,
      "period": 7,
      "atomicMass": 268,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d3",
      "standardState": "solid",
      "density": 29.3,
      "meltingPoint": null,
      "boilingPoint": null,
      "electronegativity": null,
      "ionizationEnergy": null,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Joint Institute for Nuclear Research",
        "location": null,
        "details": null
      },
      "summary": "Dubnium is a chemical element with symbol Db and atomic number 105. It is named after the town of Dubna in Russia (north of Moscow), where it was first produced. It is a synthetic element (an element that can be created in a laboratory but is not found in nature) and radioactive; the most stable known isotope, dubnium-268, has a half-life of approximately 28 hours.",
      "sources": [
        "https://en.wikipedia.org/wiki/Dubnium"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 106,
      "symbol": "Sg",
      "name": "Seaborgium",
      "category": "transition-metal",
      "block": "d",
      "group": 6,
      "period": 7,
      "atomicMass": 269,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d4",
      "standardState": "solid",
      "density": 35,
      "meltingPoint": null,
      "boilingPoint": null,
      "electronegativity": null,
      "ionizationEnergy": null,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Lawrence Berkeley National Laboratory",
        "location": null,
        "details": null
      },
      "summary": "Seaborgium is a synthetic element with symbol Sg and atomic number 106. Its most stable isotope 271Sg has a half-life of 1.9 minutes. A more recently discovered isotope 269Sg has a potentially slightly longer half-life (ca.",
      "sources": [
        "https://en.wikipedia.org/wiki/Seaborgium"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 107,
      "symbol": "Bh",
      "name": "Bohrium",
      "category": "transition-metal",
      "block": "d",
      "group": 7,
      "period": 7,
      "atomicMass": 270,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d5",
      "standardState": "solid",
      "density": 37.1,
      "meltingPoint": null,
      "boilingPoint": null,
      "electronegativity": null,
      "ionizationEnergy": null,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Gesellschaft für Schwerionenforschung",
        "location": null,
        "details": null
      },
      "summary": "Bohrium is a chemical element with symbol Bh and atomic number 107. It is named after Danish physicist Niels Bohr. It is a synthetic element (an element that can be created in a laboratory but is not found in nature) and radioactive; the most stable known isotope, 270Bh, has a half-life of approximately 61 seconds.",
      "sources": [
        "https://en.wikipedia.org/wiki/Bohrium"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 108,
      "symbol": "Hs",
      "name": "Hassium",
      "category": "transition-metal",
      "block": "d",
      "group": 8,
      "period": 7,
      "atomicMass": 269,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d6",
      "standardState": "solid",
      "density": 40.7,
      "meltingPoint": 126,
      "boilingPoint": null,
      "electronegativity": null,
      "ionizationEnergy": null,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Gesellschaft für Schwerionenforschung",
        "location": null,
        "details": null
      },
      "summary": "Hassium is a chemical element with symbol Hs and atomic number 108, named after the German state of Hesse. It is a synthetic element (an element that can be created in a laboratory but is not found in nature) and radioactive; the most stable known isotope, 269Hs, has a half-life of approximately 9.7 seconds, although an unconfirmed metastable state, 277mHs, may have a longer half-life of about 130 seconds. More than 100 atoms of hassium have been synthesized to date.",
      "sources": [
        "https://en.wikipedia.org/wiki/Hassium"
      ],
      "tags": [
        "transition-metal",
        "solid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 109,
      "symbol": "Mt",
      "name": "Meitnerium",
      "category": "unknown",
      "block": "d",
      "group": 9,
      "period": 7,
      "atomicMass": 278,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d7",
      "standardState": "solid",
      "density": 37.4,
      "meltingPoint": null,
      "boilingPoint": null,
      "electronegativity": null,
      "ionizationEnergy": null,
      "reactivity": "low",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Gesellschaft für Schwerionenforschung",
        "location": null,
        "details": null
      },
      "summary": "Meitnerium is a chemical element with symbol Mt and atomic number 109. It is an extremely radioactive synthetic element (an element not found in nature that can be created in a laboratory). The most stable known isotope, meitnerium-278, has a half-life of 7.6 seconds.",
      "sources": [
        "https://en.wikipedia.org/wiki/Meitnerium"
      ],
      "tags": [
        "unknown",
        "solid",
        "low",
        "d"
      ]
    },
    {
      "atomicNumber": 110,
      "symbol": "Ds",
      "name": "Darmstadtium",
      "category": "unknown",
      "block": "d",
      "group": 10,
      "period": 7,
      "atomicMass": 281,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d8",
      "standardState": "solid",
      "density": 34.8,
      "meltingPoint": null,
      "boilingPoint": null,
      "electronegativity": null,
      "ionizationEnergy": null,
      "reactivity": "low",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Gesellschaft für Schwerionenforschung",
        "location": null,
        "details": null
      },
      "summary": "Darmstadtium is a chemical element with symbol Ds and atomic number 110. It is an extremely radioactive synthetic element. The most stable known isotope, darmstadtium-281, has a half-life of approximately 10 seconds.",
      "sources": [
        "https://en.wikipedia.org/wiki/Darmstadtium"
      ],
      "tags": [
        "unknown",
        "solid",
        "low",
        "d"
      ]
    },
    {
      "atomicNumber": 111,
      "symbol": "Rg",
      "name": "Roentgenium",
      "category": "unknown",
      "block": "d",
      "group": 11,
      "period": 7,
      "atomicMass": 282,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d9",
      "standardState": "solid",
      "density": 28.7,
      "meltingPoint": null,
      "boilingPoint": null,
      "electronegativity": null,
      "ionizationEnergy": null,
      "reactivity": "low",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Gesellschaft für Schwerionenforschung",
        "location": null,
        "details": null
      },
      "summary": "Roentgenium is a chemical element with symbol Rg and atomic number 111. It is an extremely radioactive synthetic element (an element that can be created in a laboratory but is not found in nature); the most stable known isotope, roentgenium-282, has a half-life of 2.1 minutes. Roentgenium was first created in 1994 by the GSI Helmholtz Centre for Heavy Ion Research near Darmstadt, Germany.",
      "sources": [
        "https://en.wikipedia.org/wiki/Roentgenium"
      ],
      "tags": [
        "unknown",
        "solid",
        "low",
        "d"
      ]
    },
    {
      "atomicNumber": 112,
      "symbol": "Cn",
      "name": "Copernicium",
      "category": "transition-metal",
      "block": "d",
      "group": 12,
      "period": 7,
      "atomicMass": 285,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d10",
      "standardState": "liquid",
      "density": 14,
      "meltingPoint": null,
      "boilingPoint": 3570,
      "electronegativity": null,
      "ionizationEnergy": null,
      "reactivity": "moderate",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Gesellschaft für Schwerionenforschung",
        "location": null,
        "details": null
      },
      "summary": "Copernicium is a chemical element with symbol Cn and atomic number 112. It is an extremely radioactive synthetic element that can only be created in a laboratory. The most stable known isotope, copernicium-285, has a half-life of approximately 29 seconds, but it is possible that this copernicium isotope may have a nuclear isomer with a longer half-life, 8.9 min.",
      "sources": [
        "https://en.wikipedia.org/wiki/Copernicium"
      ],
      "tags": [
        "transition-metal",
        "liquid",
        "moderate",
        "d"
      ]
    },
    {
      "atomicNumber": 113,
      "symbol": "Nh",
      "name": "Nihonium",
      "category": "unknown",
      "block": "p",
      "group": 13,
      "period": 7,
      "atomicMass": 286,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d10 7p1",
      "standardState": "solid",
      "density": 16,
      "meltingPoint": 700,
      "boilingPoint": 1430,
      "electronegativity": null,
      "ionizationEnergy": null,
      "reactivity": "low",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "RIKEN",
        "location": null,
        "details": null
      },
      "summary": "Nihonium is a chemical element with atomic number 113. It has a symbol Nh. It is a synthetic element (an element that can be created in a laboratory but is not found in nature) and is extremely radioactive; its most stable known isotope, nihonium-286, has a half-life of 20 seconds.",
      "sources": [
        "https://en.wikipedia.org/wiki/Ununtrium"
      ],
      "tags": [
        "unknown",
        "solid",
        "low",
        "p"
      ]
    },
    {
      "atomicNumber": 114,
      "symbol": "Fl",
      "name": "Flerovium",
      "category": "post-transition-metal",
      "block": "p",
      "group": 14,
      "period": 7,
      "atomicMass": 289,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d10 7p2",
      "standardState": "solid",
      "density": 14,
      "meltingPoint": 340,
      "boilingPoint": 420,
      "electronegativity": null,
      "ionizationEnergy": null,
      "reactivity": "low",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Joint Institute for Nuclear Research",
        "location": null,
        "details": null
      },
      "summary": "Flerovium is a superheavy artificial chemical element with symbol Fl and atomic number 114. It is an extremely radioactive synthetic element. The element is named after the Flerov Laboratory of Nuclear Reactions of the Joint Institute for Nuclear Research in Dubna, Russia, where the element was discovered in 1998.",
      "sources": [
        "https://en.wikipedia.org/wiki/Flerovium"
      ],
      "tags": [
        "post-transition-metal",
        "solid",
        "low",
        "p"
      ]
    },
    {
      "atomicNumber": 115,
      "symbol": "Mc",
      "name": "Moscovium",
      "category": "unknown",
      "block": "p",
      "group": 15,
      "period": 7,
      "atomicMass": 289,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d10 7p3",
      "standardState": "solid",
      "density": 13.5,
      "meltingPoint": 670,
      "boilingPoint": 1400,
      "electronegativity": null,
      "ionizationEnergy": null,
      "reactivity": "low",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Joint Institute for Nuclear Research",
        "location": null,
        "details": null
      },
      "summary": "Moscovium is the name of a synthetic superheavy element in the periodic table that has the symbol Mc and has the atomic number 115. It is an extremely radioactive element; its most stable known isotope, moscovium-289, has a half-life of only 220 milliseconds. It is also known as eka-bismuth or simply element 115.",
      "sources": [
        "https://en.wikipedia.org/wiki/Ununpentium"
      ],
      "tags": [
        "unknown",
        "solid",
        "low",
        "p"
      ]
    },
    {
      "atomicNumber": 116,
      "symbol": "Lv",
      "name": "Livermorium",
      "category": "unknown",
      "block": "p",
      "group": 16,
      "period": 7,
      "atomicMass": 293,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d10 7p4",
      "standardState": "solid",
      "density": 12.9,
      "meltingPoint": 709,
      "boilingPoint": 1085,
      "electronegativity": null,
      "ionizationEnergy": null,
      "reactivity": "low",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Joint Institute for Nuclear Research",
        "location": null,
        "details": null
      },
      "summary": "Livermorium is a synthetic superheavy element with symbol Lv and atomic number 116. It is an extremely radioactive element that has only been created in the laboratory and has not been observed in nature. The element is named after the Lawrence Livermore National Laboratory in the United States, which collaborated with the Joint Institute for Nuclear Research in Dubna, Russia to discover livermorium in 2000.",
      "sources": [
        "https://en.wikipedia.org/wiki/Livermorium"
      ],
      "tags": [
        "unknown",
        "solid",
        "low",
        "p"
      ]
    },
    {
      "atomicNumber": 117,
      "symbol": "Ts",
      "name": "Tennessine",
      "category": "unknown",
      "block": "p",
      "group": 17,
      "period": 7,
      "atomicMass": 294,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d10 7p5",
      "standardState": "solid",
      "density": 7.17,
      "meltingPoint": 723,
      "boilingPoint": 883,
      "electronegativity": null,
      "ionizationEnergy": null,
      "reactivity": "low",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Joint Institute for Nuclear Research",
        "location": null,
        "details": null
      },
      "summary": "Tennessine is a superheavy artificial chemical element with an atomic number of 117 and a symbol of Ts. Also known as eka-astatine or element 117, it is the second-heaviest known element and penultimate element of the 7th period of the periodic table. As of 2016, fifteen tennessine atoms have been observed: six when it was first synthesized in 2010, seven in 2012, and two in 2014.",
      "sources": [
        "https://en.wikipedia.org/wiki/Tennessine"
      ],
      "tags": [
        "unknown",
        "solid",
        "low",
        "p"
      ]
    },
    {
      "atomicNumber": 118,
      "symbol": "Og",
      "name": "Oganesson",
      "category": "unknown",
      "block": "p",
      "group": 18,
      "period": 7,
      "atomicMass": 294,
      "electronConfiguration": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d10 7p6",
      "standardState": "solid",
      "density": 4.95,
      "meltingPoint": null,
      "boilingPoint": 350,
      "electronegativity": null,
      "ionizationEnergy": null,
      "reactivity": "low",
      "oxidationStates": [],
      "discovery": {
        "year": null,
        "discoverer": "Joint Institute for Nuclear Research",
        "location": null,
        "details": null
      },
      "summary": "Oganesson is IUPAC's name for the transactinide element with the atomic number 118 and element symbol Og. It is also known as eka-radon or element 118, and on the periodic table of the elements it is a p-block element and the last one of the 7th period. Oganesson is currently the only synthetic member of group 18.",
      "sources": [
        "https://en.wikipedia.org/wiki/Oganesson"
      ],
      "tags": [
        "unknown",
        "solid",
        "low",
        "p"
      ]
    }
  ]
} as const;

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
