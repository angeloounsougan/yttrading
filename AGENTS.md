# AGENTS.md

This project is a French landing page for Y.L Trading, a private trading education community. It is intentionally small: one public route, a full-screen animated chart canvas, a WhatsApp call to action, an about section, and a trading risk warning.

## Architecture

- `src/routes/__root.tsx` defines the document shell, French language attribute, metadata, and global stylesheet import.
- `src/routes/index.tsx` contains the complete homepage route and the canvas animation lifecycle.
- `src/styles.css` contains the global visual system, responsive layout, and button states.
- `src/router.tsx` creates the TanStack Router instance from the generated route tree.
- `public/` stores static assets. The current page does not depend on custom uploaded assets.

## Technology

- TanStack Start with React 19
- TanStack Router file-based routes
- Vite 7
- Tailwind CSS 4 import support, with custom CSS used for this page
- Netlify deployment through `netlify.toml`

## Conventions

- Keep the site focused on the single landing page unless a new route is explicitly requested.
- Prefer CSS classes in `src/styles.css` for page-level styling.
- Keep UI copy in French.
- Preserve the risk disclaimer when changing marketing copy.
- The WhatsApp invite URL is defined once in `src/routes/index.tsx`.
- Do not add persistence or backend functionality unless requested.

## Local Commands

- `npm run dev` starts the Vite dev server.
- `npm run build` creates the production build.

Automated validation is handled by the Netlify pipeline for agent-created changes.
