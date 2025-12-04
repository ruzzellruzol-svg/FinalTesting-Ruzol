import { countryExtractor, countryListLookup } from "./language_spoken";

describe("language_spoken tests", () => {
  it("converts array of country data objects to array of countries", () => {
    const inputObject = [
      { name: "Argentina", capital: "Buenos Aires" },
      { name: "Belize", capital: "Belmopan" },
      { name: "Bolivia", capital: "Sucre" }
    ];

    const expectedValue = ["Argentina", "Belize", "Bolivia"];

    const actualValue = countryExtractor(inputObject);

    expect(actualValue).toEqual(expectedValue);
    expect(actualValue[0]).toBe("Argentina");
    expect(actualValue).toContain("Belize");
    expect(actualValue[2] === "Bolivia").toBe(true);
    expect(actualValue[3]).toBeUndefined();
  });

  it("tests countryListLookup async functionality", async () => {
    const result = await countryListLookup("en");
    expect(Array.isArray(result)).toBe(true);
  });
});
