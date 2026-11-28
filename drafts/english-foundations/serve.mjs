import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
const root = fileURLToPath(new URL("./", import.meta.url));
const publicRoot = fileURLToPath(new URL("../../public/", import.meta.url));
const types = {
  ".html": "text/html; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".woff2": "font/woff2",
};
export const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");
    const base = url.pathname.startsWith("/fonts/") ? publicRoot : root;
    const filename = path.resolve(base, "." + decodeURIComponent(url.pathname));
    if (
      filename !== path.resolve(base) &&
      !filename.startsWith(path.resolve(base) + path.sep)
    )
      throw Error("path");
    const resolved = (await stat(filename)).isDirectory()
      ? path.join(filename, "index.html")
      : filename;
    const body = await readFile(resolved);
    res.writeHead(200, {
      "Content-Type":
        types[path.extname(resolved)] || "application/octet-stream",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end("Not found");
  }
});
if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
)
  server.listen(Number(process.env.EF_PREVIEW_PORT) || 4331, "127.0.0.1", () =>
    console.log(
      "English Foundations draft: http://127.0.0.1:" + server.address().port,
    ),
  );
