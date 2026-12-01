import { describe, expect, it } from "vitest";
import {
  GENERAL_INTEREST,
  interestSources,
  plaqueInterestSchema,
  plaqueModels,
} from "./interest";

describe("Plaque interest records", () => {
  it.each(plaqueModels)("accepts the catalogue model %s", (productName) => {
    expect(plaqueInterestSchema.parse({ productName, source: "catalog" })).toEqual({
      productName,
      source: "catalog",
    });
  });

  it("records general WhatsApp enquiries without inventing a plaque model", () => {
    expect(
      plaqueInterestSchema.parse({ productName: GENERAL_INTEREST, source: "contact" }),
    ).toEqual({ productName: GENERAL_INTEREST, source: "contact" });
  });

  it("rejects a model that is not offered on the page", () => {
    expect(() =>
      plaqueInterestSchema.parse({ productName: "Modelo inexistente", source: "catalog" }),
    ).toThrow();
  });

  it("accepts every contact button location used on the page", () => {
    for (const source of interestSources) {
      expect(
        plaqueInterestSchema.parse({ productName: GENERAL_INTEREST, source }).source,
      ).toBe(source);
    }
  });
});
