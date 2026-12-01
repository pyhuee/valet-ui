export const DOCX_MIME = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
export const MAX_RAW_FILE_BYTES = 64 * 1024 * 1024;

export type FileKind = "text" | "image" | "audio" | "video" | "docx";

export interface ProjectFile {
  /** Absolute, symlink-resolved path. */
  path: string;
  /** Slash-separated path from the project folder. */
  rel: string;
  /** The project folder's name. */
  root: string;
  size: number;
  kind: FileKind;
  /** Files whose bytes come from the raw route. */
  mime?: string;
  /** Text files only. */
  text?: string;
}
