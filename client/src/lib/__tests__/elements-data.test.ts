import { describe, expect, it } from "vitest";
import {
  elements,
  elementMetadata,
  getElementBySymbol,
  getElementByNumber,
  getElementByName,
} from "@/data/elements";

describe("element dataset", () => {
  it("contains exactly 118 elements", () => {
    expect(elements).toHaveLength(118);
  });

  it("has sequential atomic numbers from 1 to 118", () => {
    const atomicNumbers = elements.map((el) => el.atomicNumber);
    expect(atomicNumbers).toEqual(
      Array.from({ length: 118 }, (_, i) => i + 1)
    );
  });

  it("has unique symbols", () => {
    const symbols = elements.map((el) => el.symbol);
    const uniqueSymbols = new Set(symbols);
    expect(uniqueSymbols.size).toBe(118);
  });

  it("has unique names", () => {
    const names = elements.map((el) => el.name);
    const uniqueNames = new Set(names);
    expect(uniqueNames.size).toBe(118);
  });

  it("has valid categories for all elements", () => {
    const validCategories = Object.keys(elementMetadata.categories);
    elements.forEach((el) => {
      expect(validCategories).toContain(el.category);
    });
  });

  it("has valid states for all elements", () => {
    const validStates = Object.keys(elementMetadata.states);
    elements.forEach((el) => {
      expect(validStates).toContain(el.standardState);
    });
  });

  it("has valid reactivity levels for all elements", () => {
    const validLevels = Object.keys(elementMetadata.reactivity);
    elements.forEach((el) => {
      expect(validLevels).toContain(el.reactivity);
    });
  });

  it("has positive atomic masses", () => {
    elements.forEach((el) => {
      expect(el.atomicMass).toBeGreaterThan(0);
    });
  });

  it("has valid period numbers", () => {
    elements.forEach((el) => {
      expect(el.period).toBeGreaterThanOrEqual(1);
      expect(el.period).toBeLessThanOrEqual(7);
    });
  });

  it("has valid blocks", () => {
    const validBlocks = ["s", "p", "d", "f", "g", "unknown"];
    elements.forEach((el) => {
      expect(validBlocks).toContain(el.block);
    });
  });

  describe("lookup functions", () => {
    it("finds element by symbol", () => {
      const hydrogen = getElementBySymbol("H");
      expect(hydrogen?.atomicNumber).toBe(1);
      expect(hydrogen?.name).toBe("Hydrogen");

      const oxygen = getElementBySymbol("O");
      expect(oxygen?.atomicNumber).toBe(8);
      expect(oxygen?.name).toBe("Oxygen");
    });

    it("finds element by atomic number", () => {
      const carbon = getElementByNumber(6);
      expect(carbon?.symbol).toBe("C");
      expect(carbon?.name).toBe("Carbon");

      const gold = getElementByNumber(79);
      expect(gold?.symbol).toBe("Au");
      expect(gold?.name).toBe("Gold");
    });

    it("finds element by name", () => {
      const helium = getElementByName("Helium");
      expect(helium?.atomicNumber).toBe(2);
      expect(helium?.symbol).toBe("He");

      const uranium = getElementByName("Uranium");
      expect(uranium?.atomicNumber).toBe(92);
      expect(uranium?.symbol).toBe("U");
    });

    it("handles case-insensitive lookups", () => {
      const iron = getElementBySymbol("fe");
      expect(iron?.name).toBe("Iron");

      const silver = getElementByName("silver");
      expect(silver?.symbol).toBe("Ag");
    });

    it("returns undefined for invalid lookups", () => {
      expect(getElementBySymbol("Xx")).toBeUndefined();
      expect(getElementByNumber(999)).toBeUndefined();
      expect(getElementByName("Unobtainium")).toBeUndefined();
    });
  });

  describe("well-known elements", () => {
    it("has correct data for hydrogen", () => {
      const h = getElementBySymbol("H");
      expect(h?.atomicNumber).toBe(1);
      expect(h?.atomicMass).toBeCloseTo(1.008, 2);
      expect(h?.category).toBe("nonmetal");
      expect(h?.standardState).toBe("gas");
    });

    it("has correct data for carbon", () => {
      const c = getElementBySymbol("C");
      expect(c?.atomicNumber).toBe(6);
      expect(c?.atomicMass).toBeCloseTo(12.011, 2);
      expect(c?.category).toBe("nonmetal");
      expect(c?.block).toBe("p");
    });

    it("has correct data for iron", () => {
      const fe = getElementBySymbol("Fe");
      expect(fe?.atomicNumber).toBe(26);
      expect(fe?.category).toBe("transition-metal");
      expect(fe?.block).toBe("d");
    });

    it("has correct data for gold", () => {
      const au = getElementBySymbol("Au");
      expect(au?.atomicNumber).toBe(79);
      expect(au?.category).toBe("transition-metal");
    });

    it("identifies halogens correctly", () => {
      const fluorine = getElementBySymbol("F");
      const chlorine = getElementBySymbol("Cl");
      const bromine = getElementBySymbol("Br");

      expect(fluorine?.category).toBe("halogen");
      expect(chlorine?.category).toBe("halogen");
      expect(bromine?.category).toBe("halogen");
    });

    it("identifies noble gases correctly", () => {
      const helium = getElementBySymbol("He");
      const neon = getElementBySymbol("Ne");
      const argon = getElementBySymbol("Ar");

      expect(helium?.category).toBe("noble-gas");
      expect(neon?.category).toBe("noble-gas");
      expect(argon?.category).toBe("noble-gas");

      expect(helium?.reactivity).toBe("inert");
      expect(neon?.reactivity).toBe("inert");
      expect(argon?.reactivity).toBe("inert");
    });

    it("identifies alkali metals correctly", () => {
      const lithium = getElementBySymbol("Li");
      const sodium = getElementBySymbol("Na");
      const potassium = getElementBySymbol("K");

      expect(lithium?.category).toBe("alkali-metal");
      expect(sodium?.category).toBe("alkali-metal");
      expect(potassium?.category).toBe("alkali-metal");

      expect(lithium?.reactivity).toBe("very-high");
      expect(sodium?.reactivity).toBe("very-high");
      expect(potassium?.reactivity).toBe("very-high");
    });
  });
});
