import type { IncomingMessage, ServerResponse } from "node:http";
import type { Connect, Plugin } from "vite";
import { handleGenerate } from "./handler.js";

/** Serves /api/generate during `npm run dev` and `npm run preview`. */
export function localApi(env: Record<string, string | undefined>): Plugin {
  const serve = async (req: IncomingMessage, res: ServerResponse) => {
    const chunks: Buffer[] = [];
    for await (const chunk of req) chunks.push(chunk as Buffer);

    const headers = new Headers();
    for (const [name, value] of Object.entries(req.headers)) {
      if (typeof value === "string") headers.set(name, value);
    }
    const hasBody = req.method !== "GET" && req.method !== "HEAD";
    const response = await handleGenerate(
      new Request("http://localhost/api/generate", {
        method: req.method,
        headers,
        body: hasBody ? Buffer.concat(chunks).toString("utf8") : undefined,
      }),
      env,
    );

    res.statusCode = response.status;
    response.headers.forEach((value, name) => res.setHeader(name, value));
    res.end(await response.text());
  };

  const attach = (middlewares: Connect.Server) => {
    middlewares.use("/api/generate", (req, res, next) => {
      serve(req, res).catch(next);
    });
  };

  return {
    name: "local-api",
    configureServer: (server) => attach(server.middlewares),
    configurePreviewServer: (server) => attach(server.middlewares),
  };
}
