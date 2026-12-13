import { describe, expect, it } from "vitest";
import { translate } from "./translations";

describe("English/Norwegian interface translations", () => {
  it("keeps English copy unchanged", () => {
    expect(translate("en", "Get Started")).toBe("Get Started");
  });
  it("uses Norwegian Bokmål for navigation", () => {
    expect(translate("nb", "Get Started")).toBe("Kom i gang");
    expect(translate("nb", "Dashboard")).toBe("Oversikt");
  });
  it("interpolates free report counts without changing the limit", () => {
    expect(translate("nb", "{count} of 2 free reports remaining", { count: 2 })).toBe("2 av 2 gratis rapporter igjen");
    expect(translate("en", "{count} free report remaining", { count: 1 })).toBe("1 free report remaining");
  });
  it("preserves unknown analysis content", () => {
    expect(translate("nb", "Original competitor claim")).toBe("Original competitor claim");
  });
});