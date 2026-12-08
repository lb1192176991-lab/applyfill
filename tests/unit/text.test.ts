import { describe, expect, it } from "vitest";
import { normalizeText, questionKey } from "@/shared/text";

describe("normalizeText", () => {
  it("lowercases and collapses excessive whitespace", () => {
    expect(normalizeText("  Hello   WORLD ")).toBe("hello world");
  });

  it("returns an empty string for empty or blank input", () => {
    expect(normalizeText("")).toBe("");
    expect(normalizeText("   ")).toBe("");
    expect(normalizeText("\t\n")).toBe("");
  });

  it("replaces punctuation markers with spaces", () => {
    expect(normalizeText("First name* (required):")).toBe("first name required");
  });

  it("handles special characters without crashing", () => {
    expect(normalizeText("Q&A?")).toBe("q&a");
    expect(normalizeText("*important*")).toBe("important");
    expect(normalizeText("a  •  b")).toBe("a b");
  });

  it("keeps word characters and hyphens", () => {
    expect(normalizeText("Full-Stack Engineer")).toBe("full-stack engineer");
    expect(normalizeText("c++")).toBe("c++");
  });

  it("preserves accents and non-ASCII letters", () => {
    expect(normalizeText("Résumé")).toBe("résumé");
  });
});

describe("questionKey", () => {
  it("normalizes the question text", () => {
    expect(questionKey("  What is  YOUR Name? ")).toBe("what is your name");
  });

  it("falls back to just the question when no options are given", () => {
    expect(questionKey("Role")).toBe("role");
  });

  it("is stable across option order", () => {
    const a = questionKey("Role", ["Engineer", "Designer"]);
    const b = questionKey("Role", ["Designer", "Engineer"]);
    expect(a).toBe(b);
    expect(a).toBe("role::designer|engineer");
  });

  it("drops blank options", () => {
    expect(questionKey("Role", ["Engineer", "  ", ""])).toBe("role::engineer");
  });

  it("normalizes option case and whitespace", () => {
    expect(questionKey("Role", ["  ENGINEER "])).toBe("role::engineer");
  });

  it("distinguishes questions with different option sets", () => {
    const a = questionKey("Role", ["Engineer"]);
    const b = questionKey("Role", ["Designer"]);
    expect(a).not.toBe(b);
  });
});
