# KAHLANI — pre-launch landing (static)

One static page, no build step: hero + countdown, Mailchimp sign-up popup over the
moving chain pattern, KAHLANI + You Instagram strip, footer with FAQ / Privacy / Terms panels.

## Files
- `index.html` — the whole page (styles + scripts inline)
- `kitslake.js` — chain-pattern hover effect behind the popup
- `hero.jpg` — hero image (web-sized)
- `KAHLANI-logotype_off-white.svg` — logo

## Config (all in `index.html`)
- `LAUNCH` — countdown target, GMT
- Mailchimp form `action` + `gdpr[…]` checkbox IDs — from Mailchimp → Embedded form code
- `FEED_URL` — Behold.so JSON feed for the Instagram strip (empty band until set)

## Still to do
- FAQ / Privacy Policy / Terms text (placeholders in the side panels)
- Script font: design uses Old Fashion Script (Monotype, paid webfont licence); Monsieur La Doulaise stands in

## Local preview
`python3 -m http.server 8000` → http://localhost:8000

## Deploy
Vercel → import this repo → Framework preset "Other" → Deploy. Every push to `main` redeploys.
