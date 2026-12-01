import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { type Asset, asset, serveAsset } from "./compress";

const SCRIPT = /^build\/pdf(?:\.worker)?\.min\.mjs$/;
const RESOURCE =
  /^(cmaps\/[\w-]+\.bcmap|standard_fonts\/[\w-]+\.(?:pfb|ttf)|iccs\/[\w-]+\.icc|wasm\/(?:jbig2|openjpeg|qcms_bg)\.wasm|wasm\/(?:jbig2|openjpeg)_nowasm_fallback\.js)$/;
const JS = "text/javascript; charset=utf-8";

export function pdfAssets(): (req: Request, name: string) => Promise<Response | undefined> {
  const dir = fileURLToPath(new URL("..", import.meta.resolve("pdfjs-dist")));
  const scripts = new Map<string, Promise<Asset>>();
  const headers = {
    "content-security-policy": "default-src 'none'; script-src 'self' 'wasm-unsafe-eval'; connect-src 'self'",
    "x-content-type-options": "nosniff",
  };

  return async (req, name) => {
    if (SCRIPT.test(name)) {
      let script = scripts.get(name);
      if (script === undefined) {
        script = Bun.file(join(dir, "legacy", name))
          .text()
          .then((text) => asset(JS, text));
        scripts.set(name, script);
      }
      return serveAsset(req, await script, headers);
    }
    if (!RESOURCE.test(name)) return;
    const file = Bun.file(join(dir, name));
    if (!(await file.exists())) return;
    const type = name.endsWith(".wasm")
      ? "application/wasm"
      : name.endsWith(".js")
        ? JS
        : "application/octet-stream";
    return new Response(file, {
      headers: { ...headers, "content-type": type, "cache-control": "no-cache" },
    });
  };
}
