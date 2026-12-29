# Project memory

## Product intent & audience

- Single-page promotional landing site for Counter-Strike 2, aimed at CS2 fans/gamers.
- Sections: hero, game modes, maps, weapons.
- Deliverable must work standalone and when deployed via GitHub Pages.

## Brand personality & voice

- Tactical, energetic, gamer-oriented tone; promotional/hype style fitting CS2 branding.

## Visual design & UX direction

- Dark tactical theme with orange accent (favicon is an inline orange crosshair SVG data URI).
- Smooth animations (framer-motion); responsive layout.
- Icons via lucide-react.

## Decisions, constraints & rationale

- Stack: Vite + React 18, TypeScript, Tailwind CSS; `@/` path alias for imports.
- framer-motion pinned to a React 18–compatible version (v15+ targets React 19).
- Build inlines all JS/CSS/fonts/images into a **single self-contained HTML file** — avoids blank screens when HTML is opened directly and makes relative paths safe on GitHub Pages in any subdirectory.
- No external asset URLs; favicon is inline to prevent 404s.
- GitHub Actions deploy workflow **must live at `.github/workflows/deploy.yml` in the repo root** — a copy under `.bolt/.github/...` is ignored by GitHub (root cause of "no Pages link" issue; now fixed by adding the workflow in the correct location). Workflow triggers on `main`/`master`, runs install, type-check, lint, build, publishes via Pages.
- Avoid installing extra UI/icon packages (global instructions in `.bolt/prompt` apply).

## Open questions & assumptions

- User needs to push the updated project; then verify the `Deploy to GitHub Pages` run succeeds in the Actions tab and the site URL appears in Settings → Pages. Await confirmation it's live at `username.github.io/repo-name`.
- Assume single-file inline build remains desired for both standalone use and GitHub Pages; confirm if a normal multi-asset deployment is preferred later.
- Earlier "blank screen" issue was the standalone-file problem, not a code bug; verified via type-check, lint, build, and a Node-side render test.
- No authentication or secure storage involved in this project.