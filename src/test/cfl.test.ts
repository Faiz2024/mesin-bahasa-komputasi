import { describe, expect, it } from "vitest";
import { cflDerivation, cflStackTrace } from "@/lib/cfl";

describe("CFL aⁿbⁿ", () => {
  it("derives aaabbb using the context-free production", () => {
    expect(cflDerivation(3)).toEqual(["S", "aSb", "aaSbb", "aaaSbbb", "aaabbb"]);
  });
  it("accepts the empty word for n = 0", () => {
    expect(cflDerivation(0)).toEqual(["S", "ε"]);
    expect(cflStackTrace("").accepted).toBe(true);
  });
  it("accepts matching a and b counts and pops the stack", () => {
    const result = cflStackTrace("aaabbb");
    expect(result.accepted).toBe(true);
    expect(result.rows.map((row) => row.stack)).toEqual(["Z", "AZ", "AAZ", "AAAZ", "AAZ", "AZ", "Z"]);
  });
  it("rejects unmatched counts", () => {
    expect(cflStackTrace("aab").accepted).toBe(false);
    expect(cflStackTrace("abb").accepted).toBe(false);
  });
  it("rejects out-of-order or outside-alphabet symbols", () => {
    expect(cflStackTrace("abab").accepted).toBe(false);
    expect(cflStackTrace("acb").accepted).toBe(false);
  });
});