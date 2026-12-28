import { describe, expect, it } from "vitest";
import { copiedPages, searchCopiedPages } from "../lib/search-pages";

describe("searchCopiedPages", () => {
  it("only searches the five copied pages", () => {
    expect(copiedPages.map((page) => page.href)).toEqual([
      "/",
      "/pdf-tools",
      "/edit-pdf",
      "/delete-text-from-pdf",
      "/replace-text-in-pdf",
    ]);
  });

  it("finds the matching copied page by its title", () => {
    expect(searchCopiedPages("delete text").map((page) => page.href)).toEqual([
      "/delete-text-from-pdf",
    ]);
  });

  it("returns every copied page for an empty query", () => {
    expect(searchCopiedPages(" ")).toHaveLength(5);
  });
});