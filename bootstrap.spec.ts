import { describe, expect, it } from "vitest";
import fc from "fast-check";
import { faker } from "@faker-js/faker";
const A_CODE = "A".charCodeAt(0);
const B_CODE = "B".charCodeAt(0);
const Z_CODE = "Z".charCodeAt(0);

const range = (start: number, end: number) =>
  Array.from({ length: end - start }).map((_, index) => start + index);

const diamond = (letter: string) => {
  return "";
};

const anyLetter = () => faker.string.alpha({ length: 1, casing: "upper" });

const getLines = (diamond: string) => diamond.split("\n").filter(Boolean);

const arbitraryLetter = fc
  .integer({ min: A_CODE, max: Z_CODE })
  .map(String.fromCharCode);

fc.configureGlobal({ numRuns: 100 });

describe("diamond", () => {
  it("should accept only strings of length 1", () => {
    expect(() => diamond("AA")).toThrow();
  });

  it("should accept only strings of length 1 (property based testing example)", () => {
    fc.assert(
      fc.property(fc.string({ minLength: 2 }), (input) => {
        expect(() => diamond(input)).toThrow();
      })
    );
  });
});
