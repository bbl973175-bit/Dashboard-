# NEXORA Dashboard V1 — Mobile-friendly project

## What is included
- Arabic RTL React dashboard.
- 30 free starter template definitions in `server/data/templates.json`, grouped by category, each with channel and role suggestions.
- Discord OAuth2 login on the Express server (no separate NEXORA account).
- Guild permission checks (server owner, Manage Server, or Administrator).
- Template catalog endpoint and a preview endpoint that makes no Discord changes.
- A secure server-to-server apply proxy, ready for the NEXORA bot API.

## Easiest way to run
You do not need to understand the code. A Node.js host is required; this is not an Android APK and cannot run by simply opening the ZIP.
1. Upload/extract this folder into a Node.js hosting project.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and fill the Discord application values on the host's private environment settings.
4. In Discord Developer Portal, add the exact Redirect URL from `DISCORD_REDIRECT_URI`.
5. Run `npm run dev` for testing, or `npm run build` then `npm run server` after configuring static hosting for the built frontend.

## Environment variables
- `DISCORD_CLIENT_ID`, `DISCORD_CLIENT_SECRET`, `DISCORD_REDIRECT_URI`: Discord OAuth application values.
- `DISCORD_BOT_TOKEN`: bot token; server-side only.
- `SESSION_SECRET`: long random secret; server-side only.
- `NEXORA_API_URL`, `NEXORA_API_SECRET`: private URL and secret for the bot's API.

Never put bot tokens, client secrets, or API secrets in frontend code, `VITE_` variables, screenshots, or public repositories.

## Bot API contract still required for real application
The dashboard can display the 30 template definitions and generate a no-change preview. The actual apply proxy expects the bot to implement:

`POST /api/v1/guilds/:guild_id/templates/apply`

with `Authorization: Bearer <NEXORA_API_SECRET>` and JSON:
`{ "templateId": "...", "requestedBy": "...", "template": { ... } }`

The existing NEXORA API described in the earlier project work is read-only, so this endpoint is not present yet. Until it is implemented in the bot, the dashboard returns HTTP 501 and does not change any server. The dashboard does not claim that templates have been applied.

## Production hardening still needed
Use HTTPS, a persistent session store (not Express MemoryStore), secure cookie configuration, CSRF/Origin protection, rate limits, audit logs, and strict allow-lists for operations. Test on a private Discord test server first. Template apply must show a final confirmation and must never delete existing channels/roles by default.
