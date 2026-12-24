import type { Connect, Plugin } from "vite";
import { serveGenerate } from "./node.js";

/** Serves /api/generate during `npm run dev` and `npm run preview`. */
export function localApi(env: Record<string, string | undefined>): Plugin {
  const attach = (middlewares: Connect.Server) => {
    middlewares.use("/api/generate", (req, res, next) => {
      serveGenerate(req, res, env).catch(next);
    });
  };

  return {
    name: "local-api",
    configureServer: (server) => attach(server.middlewares),
    configurePreviewServer: (server) => attach(server.middlewares),
  };
}
