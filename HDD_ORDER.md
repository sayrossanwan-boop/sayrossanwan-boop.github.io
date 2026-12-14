# DOOFEN Gaming Store — HDD Order & Website (Core Notes)

Core reference for this project. Read this first when returning to the DOOFEN
Gaming Store website / HDD-selling work. Keep it short — core only.

## Standing rules (ALWAYS)
- **3D shadowing** on UI elements (buttons, badges, cards, modals) — layered
  shadows, not flat.
- **English** for all customer-facing UI text and copy.
- Chat/explanations to the owner (Hannie) stay in Tagalog/Taglish.

## Project basics
- Site: **doofengaming.com** — the DOOFEN Gaming Store (sells games pre-loaded
  on external hard drives, FREE nationwide shipping via J&T).
- Repo: **sayrossanwan-boop/sayrossanwan-boop.github.io** (GitHub Pages),
  plain static **HTML/CSS/JS**, no build step. `.nojekyll` present.
- Deploy: `git add` → `git commit` → `git push origin main`. GitHub Pages
  auto-publishes in ~1-2 min.
- IMPORTANT: the workspace proxy **blocks doofengaming.com** (403), so verify
  the live site through the **browser tool**, not curl/shell.

## Catalog (single source of truth)
- **`data/catalog.js`** — holds `GAMES` (102 titles), `CAPACITIES`, helpers
  (`coverChain`, `nextCover`, `esc`, `$`, etc.). Edit games here; both
  `hdd.html` and `cart.html` load it.
- Game shape: `{title, gb, plat, genre, steam:"<appid>", img:"<url>"}`.
- Order: **GTA VI first** (220 GB), the rest **alphabetical**. GTA V is split
  into **Legacy** (95 GB) and **Enhanced** (110 GB).
- Covers: Steam CDN `library_600x900.jpg` (+ header/capsule fallback). Games
  with no Steam cover use a **Wikipedia 250px** `img` URL (400px fails for
  non-free art). All 102 games have a working cover.
- Cache-bust: bump `catalog.js?v=N` in `hdd.html` + `cart.html` after edits so
  browsers reload it.

## Pages
- **hdd.html** — Shop / "Build Your Drive" (main page): drive picker, game grid,
  cart, checkout, order tracking, and the **PC Checker pop-up**.
- **cart.html** — dedicated cart page (localStorage key `doofen_cart_v1`).
- **guides.html** — placeholder ("coming soon").
- **pc-checker.html** — older standalone full-page checker (orphaned; the home
  pop-up is the main one now).
- Bottom nav (5 tabs): Shop · Guides · My orders · Support (FB Messenger) · My Cart.

## Orders backend
- Orders run on a **separate** Google Apps Script (DOOFEN Orders), **NOT** the
  live Dooftools payment server — keep them independent.
- `ORDER_API` in hdd.html POSTs the order; customer gets an **order code**.
- Tracking: customer types the code on hdd.html → status timeline
  (NEW → CONFIRMED → PREPARING → DELIVERY → DELIVERED).
- Controller app has an **ORDERS tab** + **FCM push** for new orders.
- Secrets (KEY, ADMIN_KEY, FCM_SA, SHEET_ID, webhooks, tokens) are **never** put
  in chat, URLs, or the public website repo. Owner pastes credentials himself.

## PC Checker (on hdd.html)
- Pop-up modal, **clean minimal** design, **English**, **3D shadows**.
- Auto-shows **once per visit** (sessionStorage `doofen_pc_seen`); re-open via the
  floating **🖥️ PC Checker** button (FAB). Closeable (X / skip / tap outside).
- Inputs: **GPU dropdown** + **CPU dropdown** (detailed models, themed), **RAM**,
  **free storage**. Specs saved in localStorage `doofen_pc_v1`.
- On **CHECK ALL GAMES**: closes modal → goes to Shop → tags **every game card**
  with a verdict badge:
  - 🟢 SMOOTH · 🔵 PLAYABLE · 🟡 LAGGY · 🔴 WON'T RUN / WON'T FIT
- A results bar shows the specs + color legend + **Change** / **Clear**.
- Logic: **GTA VI uses owner-given specs** (no official minimum yet: GPU 6-8 GB
  VRAM / RTX 2060-4060 class, 16 GB RAM, 6c/12t AVX2, ~220 GB). Other games are
  **estimated** from install size (GB) + genre — a guide, not a guarantee.

## Owner
- Hannie Lou San Juan — runs DOOFEN GAMING STORE. Prefers Tagalog/Taglish chat,
  honest input but owner makes final decisions.
