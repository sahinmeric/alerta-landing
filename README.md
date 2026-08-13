# Alerta — engineering case study

Public case-study page for **Alerta**, a residential door-security system for
apartment buildings in Colombia: Zigbee contact sensors → custom ESP32 +
CC2652P hub firmware → multi-tenant Python backend → Telegram alerts with
resident confirmation and automatic guard escalation.

**Live:** https://sahinmeric.github.io/alerta-landing/

The product source repository is private. This repo contains only the
case-study page — no credentials, no protocol internals, no backend code.

## The interactive demo

The alert flow on the page is a **client-side simulation** of the production
escalation logic (sensor debounce → tenant resolution → persisted alert →
resident confirm / auto-escalate on timeout). It contacts no server. The real
escalation timeout is configurable per apartment; the demo compresses it to 20
seconds so it resolves while you're watching.

## Stack

Vite · React 18 · TypeScript · Tailwind CSS. No UI library, no router — it's
one page.

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run preview  # serve the built output
```

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds and
publishes to GitHub Pages. Requires **Settings → Pages → Source: GitHub
Actions** to be set once on the repo.

`vite.config.ts` sets `base: "/alerta-landing/"` to match the Pages subpath —
if the repo is ever renamed, that value has to change with it or every asset
404s.
