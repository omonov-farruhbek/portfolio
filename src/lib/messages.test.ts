import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, test } from "vitest";

type Messages = { [key: string]: string | Messages };

function load(locale: string): Messages {
  const file = join(process.cwd(), "messages", `${locale}.json`);
  return JSON.parse(readFileSync(file, "utf8")) as Messages;
}

function flatKeys(obj: Messages, prefix = ""): string[] {
  return Object.entries(obj).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return typeof value === "string" ? [path] : flatKeys(value, path);
  });
}

describe("messages", () => {
  test.each(["uz", "ru"])("%s has exactly the en key set", (locale) => {
    expect(flatKeys(load(locale)).sort()).toEqual(flatKeys(load("en")).sort());
  });

  test("no message is empty", () => {
    for (const locale of ["uz", "ru", "en"]) {
      const values = flatKeys(load(locale)).map((key) =>
        key.split(".").reduce<string | Messages>((node, part) => (node as Messages)[part], load(locale)),
      );
      expect(values.every((value) => typeof value === "string" && value.trim().length > 0)).toBe(true);
    }
  });

  test("uz copy uses no ASCII apostrophe", () => {
    expect(JSON.stringify(load("uz"))).not.toMatch(/[a-z]'[a-z]/i);
  });
});
