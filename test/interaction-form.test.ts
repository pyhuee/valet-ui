import { describe, expect, test } from "bun:test";
import { formFields, formValues } from "../src/app/views/interaction-form";

const schema = {
  type: "object",
  required: ["channel", "version"],
  properties: {
    channel: { type: "string", title: "Channel", enum: ["stable", "beta"], default: "beta" },
    version: { type: "string", description: "Semver, without the v" },
    tag: { type: "boolean", title: "Tag the commit" },
    count: { type: "integer" },
    ratio: { type: ["number", "null"] },
    size: {
      oneOf: [
        { const: "s", title: "Small" },
        { const: "l", title: "Large" },
      ],
    },
    extra: { type: "object" },
  },
};

describe("formFields", () => {
  test("one field per property, typed from the schema", () => {
    const fields = formFields(schema);
    expect(fields.map((f) => `${f.key}:${f.kind}:${f.required}`)).toEqual([
      "channel:choice:true",
      "version:text:true",
      "tag:boolean:false",
      "count:integer:false",
      "ratio:number:false",
      "size:choice:false",
      "extra:json:false",
    ]);
    expect(fields[0]).toMatchObject({ label: "Channel", initial: "beta" });
    expect(fields[1]).toMatchObject({ label: "version", hint: "Semver, without the v" });
    expect(fields[5]?.choices).toEqual([
      { value: "s", label: "Small" },
      { value: "l", label: "Large" },
    ]);
  });

  test("enumNames label the choices, and a schema without properties has no fields", () => {
    const [f] = formFields({ properties: { p: { enum: [1, 2], enumNames: ["One", "Two"] } } });
    expect(f?.choices).toEqual([
      { value: 1, label: "One" },
      { value: 2, label: "Two" },
    ]);
    expect(formFields({ type: "object" })).toEqual([]);
  });
});

describe("formValues", () => {
  const fields = formFields(schema);

  test("converts each field to its type and leaves empty optional ones out", () => {
    expect(
      formValues(fields, {
        channel: 1,
        version: " 0.14.2 ",
        tag: true,
        count: "3",
        ratio: "",
        size: -1,
        extra: '{"a":[1]}',
      }),
    ).toEqual({ values: { channel: "beta", version: " 0.14.2 ", tag: true, count: 3, extra: { a: [1] } } });
  });

  test("names the first problem: a missing required field, a bad number, broken JSON", () => {
    expect(formValues(fields, { channel: -1, version: "1" })).toEqual({ error: "Choose Channel" });
    expect(formValues(fields, { channel: 0, version: "" })).toEqual({ error: "version is required" });
    expect(formValues(fields, { channel: 0, version: "1", count: "2.5" })).toEqual({
      error: "count must be a whole number",
    });
    expect(formValues(fields, { channel: 0, version: "1", ratio: "abc" })).toEqual({
      error: "ratio must be a number",
    });
    expect(formValues(fields, { channel: 0, version: "1", extra: "{" })).toEqual({
      error: "extra must be valid JSON",
    });
  });
});
