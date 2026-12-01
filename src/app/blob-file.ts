import { DOCX_MIME, type FileKind, PDF_MIME, type ProjectFile } from "../file-types";
import * as api from "./api";
import { langFor } from "./highlight";
import type { PartData } from "./types";

export type BlobData = Extract<PartData, { type: "file" }>;
export type ViewerFileKind = FileKind | "binary";

/** The viewer's file record. Project files come from `/file`; attachments are synthesized from their blob. */
export interface ViewerFile extends Omit<ProjectFile, "kind"> {
  kind: ViewerFileKind;
}

export const MAX_BLOB_TEXT_BYTES = 1024 * 1024;
const SNIFF_BYTES = 8000;

const TEXT_APPLICATION =
  /^application\/(?:json|xml|javascript|x-javascript|typescript|x-typescript|yaml|x-yaml|x-sh|x-ndjson|x-www-form-urlencoded|toml|x-toml)$/;
const STRUCTURED_TEXT = /\+(?:json|xml)$/;
const TEXT_EXTENSIONS = new Set(["txt", "text", "log", "csv", "tsv", "diff", "patch"]);

const mimeType = (mime: string): string => mime.split(";", 1)[0]?.trim().toLowerCase() ?? "";

/** Whether a blob is worth decoding as text. Generic blobs are sniffed for NUL bytes, as project files are. */
export function textLike(mime: string, name: string): boolean {
  const type = mimeType(mime);
  if (type.startsWith("text/") || TEXT_APPLICATION.test(type) || STRUCTURED_TEXT.test(type)) return true;
  if (langFor(name) !== null) return true;
  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  return TEXT_EXTENSIONS.has(ext) || type === "" || type === "application/octet-stream";
}

/** The viewer kind for a blob, from its declared type. */
export function blobKind(mime: string, name: string): ViewerFileKind {
  const type = mimeType(mime);
  if (type.startsWith("image/")) return "image";
  if (type.startsWith("audio/")) return "audio";
  if (type.startsWith("video/")) return "video";
  if (type === DOCX_MIME || /\.docx$/i.test(name)) return "docx";
  if (type === PDF_MIME || /\.pdf$/i.test(name)) return "pdf";
  return textLike(type, name) ? "text" : "binary";
}

/** The viewer record for an attachment's already-fetched blob. Binary blobs keep their metadata but no text. */
export async function attachmentFile(d: BlobData, blob: Blob): Promise<ViewerFile> {
  const mime = mimeType(d.mime) || "application/octet-stream";
  const base = { path: d.name, rel: d.name, root: "Attachment", size: blob.size, mime };
  const kind = blobKind(mime, d.name);
  if (kind !== "text") return { ...base, kind };
  if (blob.size > MAX_BLOB_TEXT_BYTES) throw new Error("This file is too large to preview");
  const bytes = new Uint8Array(await blob.arrayBuffer());
  if (bytes.subarray(0, SNIFF_BYTES).includes(0)) return { ...base, kind: "binary" };
  return { ...base, size: bytes.length, kind: "text", text: new TextDecoder().decode(bytes) };
}

/** Makes an attachment's viewer record, fetching its bytes only when they may be shown as text. */
export async function readAttachment(d: BlobData): Promise<ViewerFile> {
  const mime = mimeType(d.mime) || "application/octet-stream";
  const kind = blobKind(mime, d.name);
  if (kind !== "text") return { path: d.name, rel: d.name, root: "Attachment", size: 0, mime, kind };
  return attachmentFile(d, await api.readBlob(d.blobId));
}
