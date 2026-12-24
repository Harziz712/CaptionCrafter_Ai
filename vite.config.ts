import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, loadEnv } from "vite"
import { localApi } from "./server/vitePlugin"

export default defineConfig(({ mode }) => ({
  // The empty prefix loads GEMINI_API_KEY for the server only. Vite still
  // exposes nothing to the browser unless its name starts with VITE_.
  plugins: [react(), tailwindcss(), localApi(loadEnv(mode, process.cwd(), ""))],
}))
