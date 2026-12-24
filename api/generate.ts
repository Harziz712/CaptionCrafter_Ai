import { handleGenerate } from "../server/handler.js";

/** Vercel function. Other hosts can call handleGenerate the same way. */
export const POST = (request: Request) => handleGenerate(request, process.env);
