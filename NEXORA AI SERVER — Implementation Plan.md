# NEXORA AI SERVER — Implementation Plan

## Implementation approach

Build a responsive React/Vite experience inside the managed web-db-user starter. The first delivery is a polished product MVP that is honest about backend readiness: the landing page is complete, the dashboard shell is fully navigable, `/api/health` is read from the real server, and all Discord/server-management actions surface explicit integration states instead of inventing endpoints or data. The existing Manus session infrastructure remains available for future auth work, but it is not mislabeled as Discord OAuth.

The application uses Wouter for page navigation, local state for preview-only controls, and the existing Express/tRPC foundation for future server procedures. No Discord server counts, members, permissions, or mutations are fabricated. When an action is not connected, the UI says so and gives a meaningful next step.

## Project structure

- `client/src/pages/Home.tsx`: bilingual public landing page, feature narrative, preview panel, FAQ, and CTA behaviors.
- `client/src/pages/Dashboard.tsx`: responsive application shell, sidebar/drawer navigation, live API health check, empty states, and integration-aware settings views.
- `client/src/App.tsx`: route map for public and dashboard pages.
- `client/src/index.css`: NEXORA visual system, dark navy/cyan palette, glass surfaces, responsive layout, RTL support, and motion.
- `public/manus-routes.json`: complete client route manifest for `/`, `/dashboard`, and dashboard subroutes.
- `server/routers.ts`, `drizzle/schema.ts`: preserved starter backend seams for future Discord OAuth/API procedures; no unsupported endpoints are introduced in this stage.

## Design

### Distinct style options

1. **Signal Noir / command-center minimalism** — 0.06
2. Neon cyberpunk arcade — 0.04
3. Soft SaaS glassmorphism — 0.07

Chosen: **Signal Noir / command-center minimalism**.

### Design movement

A restrained sci-fi operations console: the cinematic confidence of a mission-control UI with the editorial spacing and typography of premium developer tooling.

### Core principles

- Make system status legible before decoration.
- Use restraint: navy-black space, thin cyan signals, and a small number of high-contrast actions.
- Treat every unavailable integration as a designed state, not a broken placeholder.
- Preserve calm density on desktop and thumb-friendly clarity on mobile.

### Color philosophy

Near-black navy creates a quiet operational canvas; electric cyan is reserved for active signals, focus, and verified system health; cool blue-violet is used sparingly for secondary emphasis. The palette should feel technical and trustworthy rather than gamer-oriented.

### Layout paradigm

Use an asymmetric editorial landing page with a right-weighted product preview, then switch to a persistent left command rail for the dashboard. Sections are separated by wide breathing room and hairline dividers rather than card grids everywhere.

### Signature elements

- A custom NEXORA mark: a split hexagonal orbit glyph rendered with CSS.
- Hairline cyan “signal” rules and tiny uppercase status labels.
- Glass panels with a faint radial blue glow, never heavy blur for its own sake.

### Interaction philosophy

Actions should feel like commands: clear labels, immediate state feedback, no silent no-ops. Navigation is instant, while save and connection actions show pending, success, or awaiting-integration feedback.

### Animation

Use subtle 200–500ms ease-out transitions, slow ambient glow drift, and a single scan-line accent in the dashboard preview. Avoid bouncing or decorative motion that competes with status information. Respect reduced-motion preferences.

### Typography system

Use `Space Grotesk` for display and navigation labels, with `Manrope`/system fallback for body copy. Headlines are tight and confident; supporting text stays short with generous line-height. Arabic falls back to `Noto Sans Arabic`, `Tahoma`, and system sans-serif.

### Brand essence

NEXORA gives Discord communities a calm command center for automation, moderation, and smarter operations. Personality: precise, composed, forward-looking.

### Brand voice

Headlines are direct and outcome-led; CTAs sound like deliberate commands. Example lines: “Your Discord server. Smarter.” and “See what is connected before you change anything.”

### Wordmark & logo

The wordmark uses a custom orbit/hex glyph followed by `NEXORA`, with `AI SERVER` as a tracked utility label. The glyph is built from two offset angular strokes to imply a protected loop of automation.

### Signature brand color

`#55D6FF` — NEXORA Signal Cyan, used only for active signals, verified health, and primary focus moments.

## Scope boundaries

This stage does not claim Discord OAuth2, Discord bot installation, server listing, permissions validation, or settings persistence are live because the supplied backend only exposes health and starter auth scaffolding. Those seams are named in the UI and ready for future procedures once the existing NEXORA bot API contract and Discord credentials are provided.
