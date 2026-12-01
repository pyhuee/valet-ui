import { describe, expect, test } from "bun:test";
import { dragHasFiles } from "../src/app/file-drop";

describe("dragHasFiles", () => {
  test("is true only when the drag carries files", () => {
    expect(dragHasFiles(["text/plain", "Files"])).toBe(true);
    expect(dragHasFiles(["text/plain", "text/uri-list"])).toBe(false);
    expect(dragHasFiles([])).toBe(false);
    expect(dragHasFiles(undefined)).toBe(false);
  });
});
