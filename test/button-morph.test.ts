import { describe, expect, test } from "bun:test";
import { pairButtons } from "../src/app/button-morph";

const at = (node: string, x: number, look = node) => ({ node, x, w: 36, look });

describe("pairButtons", () => {
  test("the send and stop buttons turn into the request's buttons, rightmost first", () => {
    const stop = at("stop", -84);
    const send = at("send", -44);
    const deny = at("deny", -170);
    const always = at("always", -120);
    const allow = at("allow", -44);
    expect(pairButtons([stop, send], [deny, always, allow])).toEqual([
      [send, allow],
      [stop, always],
      [undefined, deny],
    ]);
  });

  test("a kept button pairs with itself and a rebuilt twin with its old self", () => {
    const send = at("send", -44);
    const oldAllow = at("allow-1", -120, "allow");
    const newAllow = at("allow-2", -84, "allow");
    const deny = at("deny", -200);
    expect(pairButtons([deny, oldAllow, send], [newAllow, send])).toEqual([
      [send, send],
      [oldAllow, newAllow],
      [deny, undefined],
    ]);
  });
});
