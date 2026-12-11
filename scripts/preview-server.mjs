import { createServer } from "node:http";
import { createReadStream, promises as fs } from "node:fs";
import { dirname, extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");
const src = resolve(root, "src");
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end();
    return;
  }
  try {
    const pathname = decodeURIComponent(
      new URL(request.url, "http://localhost").pathname,
    );
    const isSource = pathname.startsWith("/src/");
    const base = isSource ? src : dist;
    const relative = isSource
      ? pathname.slice(5)
      : pathname.slice(1) || "index.html";
    let candidate = resolve(base, relative);
    // Support links cached from the previous preview server's clean URLs.
    if (isSource && !extname(candidate)) candidate += ".html";
    const file = await fs.realpath(candidate);
    const realBase = await fs.realpath(base);
    if (!file.startsWith(realBase + sep) || !(await fs.stat(file)).isFile())
      throw new Error("Not found");
    response.writeHead(200, {
      "X-Preview-Server": "1",
      "Content-Type":
        types[extname(file).toLowerCase()] || "application/octet-stream",
    });
    if (request.method === "HEAD") {
      response.end();
    } else {
      createReadStream(file)
        .on("error", () => response.destroy())
        .pipe(response);
    }
  } catch {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
  }
}).listen(3000, "127.0.0.1", () => {
  console.log("Preview: http://localhost:3000/");
});
