# NEXORA AI SERVER — Delivery Outcomes

## 1. Public bilingual landing page
- [ ] The homepage contains the title “Your Discord Server. Smarter.”, an explanatory subtitle, Add to Discord, Open Dashboard, and Explore Features actions.
- [ ] The homepage includes an animated dashboard preview, feature sections, security/reliability messaging, FAQ content, and footer links for Discord, Support, and Terms.
- [ ] The visual identity uses dark navy/black, electric blue, subtle cyan, glass surfaces, glow accents, responsive layout, and a custom NEXORA mark.

## 2. Navigable dashboard shell
- [ ] The dashboard has working navigation for Overview, My Servers, Server Settings, Moderation, Welcome System, Tickets, Auto Moderation, Protection, Suggestions, AI Assistant, Logs, and Bot Settings.
- [ ] The sidebar becomes a mobile navigation drawer and controls remain touch-friendly.
- [ ] The interface supports Arabic and English with a language switcher and proper RTL layout for Arabic.

## 3. Honest integration states
- [ ] The dashboard reads the existing `/api/health` endpoint and shows loading, connected, and error states for the core API.
- [ ] Server lists, member counts, permissions, bot installation, Discord profile details, and management mutations are not fabricated; the UI clearly identifies them as awaiting backend/API integration.
- [ ] Preview-only controls provide visible feedback and do not claim that a backend mutation succeeded.

## 4. Security and extensibility boundaries
- [ ] No bot token, API secret, or OAuth client secret is placed in frontend code.
- [ ] The app preserves the existing server/tRPC seams for future secure server-side procedures.
- [ ] The route manifest is served at `/manus-routes.json` and matches the implemented client routes.

## 5. Validation and delivery
- [ ] TypeScript diagnostics are clean for changed source files.
- [ ] The project builds successfully with the starter build command.
- [ ] The dev server is declared through Webdev runtime management and the main routes return HTTP 200.
