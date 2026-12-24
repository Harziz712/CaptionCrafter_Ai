import { createServer } from "node:http";
import sirv from "sirv";
import { serveGenerate } from "./node.js";

/** Production server: the built site and its API on one port. */
const site = sirv("dist", {
  setHeaders: (res, path) => {
    // Files in assets/ have a new name whenever they change.
    const cache = path.startsWith("/assets/") ? "public, max-age=31536000, immutable" : "no-cache";
    res.setHeader("Cache-Control", cache);
  },
});

const port = Number(process.env.PORT) || 3000;

createServer((req, res) => {
  const path = (req.url ?? "/").split("?")[0];
  if (path === "/api/generate") {
    serveGenerate(req, res, process.env).catch((error) => {
      console.error(error);
      if (!res.headersSent) res.statusCode = 500;
      res.end();
    });
    return;
  }
  site(req, res, () => {
    res.statusCode = 404;
    res.end("Not found");
  });
}).listen(port, "0.0.0.0", () => console.log(`CaptionCrafter is running on port ${port}`));
