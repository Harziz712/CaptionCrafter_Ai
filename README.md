# CaptionCrafter

Describe a post and get three captions, each with a different opening. A highlighter shows the part followers see before they tap "more", so you can fix the line that matters most.

![CaptionCrafter with a caption whose first 125 characters are highlighted](docs/screenshot.png)

## What it does

- Writes three openings for every post: a question, a story and a bold claim
- Moves the highlight as you type or switch between 10 platforms
- Rewrites a caption to be shorter, stronger, less salesy or end with a question, with undo
- Writes in 10 languages, including Nigerian Pidgin, Yoruba, Hausa and Igbo
- Counts characters against each platform's limit, using X's own rules for links and emoji
- Saves drafts in your browser, with no account needed
- Works on phones, by keyboard, and in light or dark mode

Cut-off points are estimates. Platforms change them, and they vary by device. To adjust them, edit `shared/options.ts`.

## Run it

You need Node 22 or newer and a [Gemini API key](https://aistudio.google.com/apikey).

```bash
git clone https://github.com/Harziz712/CaptionCrafter_Ai.git
cd CaptionCrafter_Ai
npm install
cp .env.example .env.local   # then paste in your key
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the app and its API |
| `npm test` | Runs the tests |
| `npm run lint` | Checks the code style |
| `npm run build` | Type-checks and builds for production |
| `npm start` | Runs the built app, as Render does |

## How it fits together

```
src/      React interface
shared/   Platforms, tones and types used by both sides
server/   Checks requests, builds the prompt, calls Gemini
api/      Vercel function that wraps server/
tests/    Unit tests for the text logic and the API
```

The browser never sees the API key. It calls `/api/generate`, and the server adds the key. Never give the key a `VITE_` prefix, because Vite publishes those values to every visitor.

## Deploy

Never commit your key. Add it in your host's dashboard instead.

**Render:** create a **Web Service**, not a Static Site, because the API needs a running server.

| Setting | Value |
| --- | --- |
| Build command | `npm ci --include=dev && npm run build` |
| Start command | `npm start` |
| Environment variable | `GEMINI_API_KEY` |

**Vercel:** import the repo and add `GEMINI_API_KEY` under Environment Variables.

If captions fail, visitors see a short, neutral message. The real reason is in your server log.

The built-in rate limit is 12 requests a minute per visitor, counted per server instance. Before heavy traffic, move it to a shared store and set a spending limit on your Google account.

## Built with

React 19, TypeScript, Vite, Tailwind CSS 4, Radix UI, Gemini and Vitest.

Made by [HarziizDev](https://github.com/Harziz712).
