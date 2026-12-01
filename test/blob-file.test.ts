import { describe, expect, test } from "bun:test";
import { attachmentFile, blobKind, MAX_BLOB_TEXT_BYTES, textLike } from "../src/app/blob-file";
import { DOCX_MIME, PDF_MIME } from "../src/file-types";

const part = (name: string, mime: string) => ({ type: "file" as const, blobId: "blb_1", name, mime });

describe("blobKind", () => {
  test("uses the declared media type for media and binary files", () => {
    expect(blobKind("audio/mpeg", "voice.mp3")).toBe("audio");
    expect(blobKind("video/mp4", "clip.mp4")).toBe("video");
    expect(blobKind("application/zip", "report.zip")).toBe("binary");
  });

  test("recognizes PDF attachments by MIME or extension", () => {
    expect(blobKind(PDF_MIME, "report")).toBe("pdf");
    expect(blobKind("application/octet-stream", "Report.PDF")).toBe("pdf");
  });

  test("recognizes Word attachments by MIME or extension", () => {
    expect(blobKind(DOCX_MIME, "report")).toBe("docx");
    expect(blobKind("application/octet-stream", "Report.DOCX")).toBe("docx");
    expect(blobKind("application/zip", "report.docx")).toBe("docx");
  });

  test("treats text mime types, source extensions and generic blobs as text candidates", () => {
    expect(textLike("text/plain", "notes")).toBe(true);
    expect(textLike("application/json", "data.json")).toBe(true);
    expect(textLike("application/octet-stream", "main.ts")).toBe(true);
    expect(textLike("application/octet-stream", "notes")).toBe(true);
    expect(textLike("application/zip", "report.zip")).toBe(false);
  });
});

describe("attachmentFile", () => {
  test("decodes a text attachment as a viewer file", async () => {
    const file = await attachmentFile(part("notes.md", "text/markdown"), new Blob(["# Hello\n"]));
    expect(file).toMatchObject({
      path: "notes.md",
      rel: "notes.md",
      root: "Attachment",
      kind: "text",
      mime: "text/markdown",
      size: 8,
      text: "# Hello\n",
    });
  });

  test("a generic blob with NUL bytes stays binary", async () => {
    const file = await attachmentFile(
      part("data.bin", "application/octet-stream"),
      new Blob([new Uint8Array([1, 0, 2])]),
    );
    expect(file.kind).toBe("binary");
    expect(file.text).toBeUndefined();
    expect(file.size).toBe(3);
  });

  test("text over the preview limit is refused", async () => {
    const big = new Blob(["x".repeat(MAX_BLOB_TEXT_BYTES + 1)]);
    const err = await attachmentFile(part("big.txt", "text/plain"), big).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(Error);
    expect((err as Error).message).toBe("This file is too large to preview");
  });
});
