import { describe, expect, it } from "vitest";
import { resolveLanguage, siteLanguages, translatorCookie, translatorLanguages, languageLabel } from "@/lib/site-language";

describe("site language switch", () => {
  it("offers English plus seventeen translated languages, each with its own code", () => {
    expect(siteLanguages).toHaveLength(18);
    expect(siteLanguages[0]).toMatchObject({ label: "ENG", code: "en" });
    expect(new Set(siteLanguages.map((l) => l.code)).size).toBe(18);
    expect(translatorLanguages.split(",")).toHaveLength(17);
    expect(translatorLanguages).not.toContain("en");
  });

  it("falls back to English for anything not in the menu", () => {
    expect(resolveLanguage("fr")).toBe("fr");
    expect(resolveLanguage("zh-CN")).toBe("zh-CN");
    expect(resolveLanguage("xx")).toBe("en");
    expect(resolveLanguage(null)).toBe("en");
    expect(languageLabel("zh-CN")).toBe("ZH");
  });

  it("asks the translator to go from English to the chosen language", () => {
    expect(translatorCookie("nl")).toBe("/en/nl");
  });
});
