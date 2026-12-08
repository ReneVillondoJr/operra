<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Component organization

- Keep UI components split into focused files. Do not combine unrelated page sections into one component; use small, focused components so each part is easy to update.

## Module organization

- Keep module types in a dedicated `schema.ts` or `types/` file, separate from UI and behavior.
- Keep hooks, data, and service logic in their own `hooks/`, `data/`, and `services/` files rather than combining them in page components.
- Split page sections into focused files under `components/`.
- Use the module's `index.tsx` as the final page composition and entry point.
