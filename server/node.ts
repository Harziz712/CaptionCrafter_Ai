import type { IncomingMessage, ServerResponse } from "node:http";
import { handleGenerate } from "./handler.js";

/** Lets a plain Node server answer /api/generate. */
export async function serveGenerate(
  req: IncomingMessage,
  res: ServerResponse,
  env: Record<string, string | undefined>,
) {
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
}
