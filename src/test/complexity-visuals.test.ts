import { describe, expect, it } from "vitest";
import { evaluateSat, growthValue } from "@/lib/complexity-visuals";

describe("Pertumbuhan kompleksitas", () => {
  it("menghitung fungsi untuk input 10 dan 20", () => {
    expect(growthValue("log", 16)).toBe(4);
    expect(growthValue("linear", 10)).toBe(10);
    expect(growthValue("quadratic", 10)).toBe(100);
    expect(growthValue("exponential", 10)).toBe(1024);
    expect(growthValue("exponential", 20)).toBe(1048576);
  });
});

describe("Verifikasi SAT (A ∨ B) ∧ (¬A ∨ C)", () => {
  it("memeriksa seluruh delapan penugasan", () => {
    const assignments = [
      [false, false, false, false], [false, false, true, false],
      [false, true, false, true], [false, true, true, true],
      [true, false, false, false], [true, false, true, true],
      [true, true, false, false], [true, true, true, true],
    ] as const;
    for (const [a, b, c, expected] of assignments) {
      expect(evaluateSat(a, b, c).satisfied).toBe(expected);
    }
    expect(evaluateSat(false, false, false)).toEqual({ first: false, second: true, satisfied: false });
  });
});