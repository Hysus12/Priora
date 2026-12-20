import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { extname, join } from "node:path";

const root = fileURLToPath(new URL("./public/", import.meta.url));
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml"
};

const server = createServer(async (req, res) => {
  const { pathname } = new URL(req.url, "http://localhost");
  if (pathname === "/api/contact") {
    req.resume();
    res.writeHead(503, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ error: "No email transport in local preview" }));
  }
  if (!["GET", "HEAD"].includes(req.method)) {
    return res.writeHead(405, { Allow: "GET, HEAD" }).end();
  }
  if (/^\/(en|zh)(\/(about|contact|proof|product))?$/.test(pathname)) {
    return res.writeHead(308, { Location: pathname + "/" }).end();
  }
  const file = pathname.endsWith("/") ? pathname + "index.html" : pathname;
  const type = types[extname(file)];
  if (!type || !/^\/[a-zA-Z0-9_/-]+\.[a-z]+$/.test(file)) {
    return res.writeHead(404).end();
  }
  try {
    const data = await readFile(join(root, file));
    res.writeHead(200, { "Content-Type": type, "X-Content-Type-Options": "nosniff" });
    res.end(data);
  } catch {
    res.writeHead(404).end();
  }
});
server.listen(Number(process.env.PORT || 3000), "127.0.0.1", () => {
  console.log("Priora preview http://127.0.0.1:" + server.address().port);
});
