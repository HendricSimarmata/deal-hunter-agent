# Deal Hunter Agent — Cognizant Open Agentic Web submission draft

Deadline: **11 Jan 2027, 23:00 WIB**. Status 2026-12-14: site built and
validated locally; repo + GitHub Pages deploy, own-voice video, and Devpost
form still pending. Replace the two placeholders only with verified URLs:
`https://hendricsimarmata.github.io/deal-hunter-agent/`, `[YOUTUBE_URL]`.

## Project name

Deal Hunter Agent

## Tagline

An open agentic website that hunts free tiers and discounts — and always
shows the renewal price and the catch.

## What it does

Deal Hunter Agent helps anyone find free tiers and standing discounts for
internet services — AI tools, cloud, hosting, databases, SaaS and dev
tools — without the usual trap: every answer shows the renewal price,
eligibility, and the catch, checked against a curated catalog of 48
evergreen offers (no seasonal sales that expire before judging).

Visitors can ask instantly with no account and no API key: the
deterministic "Instant hunter" answers from the catalog, shortlists deals,
compares them, warns about renewals and expiring offers. Bringing your own
model key (Otari/OpenRouter connect, or any OpenAI-compatible provider) is
optional, for free-form chat with the full agent network.

## How it meets the Open Agentic Web spec (MVP Profile 0.3)

- Public `agent-manifest.json` naming the `deal_hunter` network and front
  agent, with BYOK router metadata and an action registry.
- Public agent network (`deal_hunter.network.json`, built from
  `deal_hunter.hocon`): two agents — `deal_hunter` (search, compare,
  expiring, shortlist) and `renewal_watchdog` (renewal traps, irreversible
  shortlist clear) — executed in the visitor's browser by the reference
  runtime from cognizant-ai-labs/agentic-web.
- `website_*` tools with read/write/irreversible levels; the irreversible
  clear-shortlist action requires a browser confirmation dialog.
- Peer calling by URL with a consent card: a second agent site,
  "Student Deals Peer", ships in `peer/` and is called from the front
  agent after visitor consent.
- Public agent files served over HTTPS with
  `Access-Control-Allow-Origin: *`, so other agent sites can load and run
  this network. Only public catalog reads are shared with caller sites —
  no visitor data, no writes.
- Validated with the spec's own tooling (`build_network.mjs --check` for
  both networks, `check_partner.mjs`, plus unit tests) and browser-tested
  with zero errors.

## Built with

JavaScript, HTML/CSS, Neuro SAN-style agent network (HOCON), the
agentify-website reference runtime, GitHub Pages.

## Judge testing steps

1. Open https://hendricsimarmata.github.io/deal-hunter-agent/. In "Ask the Deal Hunter", tap "Free AI tools?",
   "Student discounts", "Cloud credits for startups/NGO" — answers come
   from the catalog with renewal prices and traps, no key needed.
2. Shortlist two deals (☆), ask "compare my shortlist", then clear it and
   note the confirmation dialog.
3. Optional BYOK: open "AI model settings", connect Otari/OpenRouter or
   paste a key, ask a free-form question; ask a student question and
   approve the Student Deals Peer consent card to see the peer call.
4. Machine-readable surface: `agent-manifest.json`,
   `deal_hunter.network.json` and `links.json` are public and
   CORS-enabled.

## Links

- Live site: https://hendricsimarmata.github.io/deal-hunter-agent/
- Demo video (under 2 min, presenter's own voice): [YOUTUBE_URL]
- Repo: https://github.com/HendricSimarmata/deal-hunter-agent (to be created)

## Screenshots (in `screenshots/`)

1. `01-landing.png` — landing + instant hunter
2. `02-chat-answer.png` — catalog answer with renewal prices
3. `03-consent-peer.png` — peer consent card
4. `04-shortlist.png` — shortlist

## Honesty notes — do not claim otherwise

- Otari is optional in this build. Only fill the Devpost Otari fields
  (account email + problem faced) if Hendric actually uses Otari; the
  free-credit voucher was first-100-registrants only and receipt is
  unconfirmed.
- Catalog checked 2026-12-14; the site tells visitors to confirm on the
  vendor page. Re-check headline offers before submitting in January.
- AI assistance disclosure, if asked: built with Muse's help
  (code, catalog curation, screenshots), reviewed by Hendric; demo video
  narrated by Hendric himself as the rules require.

## Final checklist

- [ ] Hendric creates public repo `deal-hunter-agent` (empty, no README)
      and adds it to Muse's GitHub App access
- [ ] Push source, enable GitHub Pages, verify live URL + peer URL +
      CORS on agent files
- [ ] Hendric records under-2-minute video from `VIDEO_SCRIPT.md`,
      uploads public to YouTube, sends link
- [ ] Fill Devpost from this draft, show Hendric the full summary,
      submit only after his approval, before 11 Jan 2027 23:00 WIB
- [ ] Keep site free and public through judging (winners ~19 Jan 2027)
