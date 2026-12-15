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

## Orders backend — GATED FLOW (Dec 15, LIVE)
- Orders run on a **separate** Google Apps Script (DOOFEN Orders), **NOT** the
  live Dooftools payment server — keep them independent. Project id
  `1715JmDVls5UdDVUW9YgXE0g2qTBFXLmCjge3kTA74-d5aitw5eiMF4cj`; /exec deployment
  id `AKfycbyXx_Gra7WT_9_bknv9_YaKczjGcXyiiqBfrDk4yflQYnvJK7f1XpAgKgsC0iXQ7sSxPQ`.
- **Code is HELD until the owner approves** (buyer never sees it on submit):
  - `hdd_submit` creates the row **status WAITING** and returns `{ok,ref:code}`
    (ref = the order code; value is just a reference, not a secret).
  - **QR Ph: the order is created ONLY when the buyer uploads the receipt**
    (Dec 15). On Place Order the website does **not** call `hdd_submit`; it just
    shows the **"Pay with QR Ph"** screen (small QR, scan + pay exact + **📷
    UPLOAD RECEIPT**) and holds the order locally (`status:'PENDING'`, empty
    `ref`, full `payload` saved, cart cleared). Tapping **SUBMIT RECEIPT** then
    runs `hdd_submit` (creates the row — first time it reaches the Controller)
    immediately followed by `hdd_receipt` (attaches the image), then moves to
    **"Waiting for confirmation"**. So **QR orders never show in the Controller
    until a receipt is in.** If the submit succeeds but the receipt POST fails,
    the saved `ref` lets a retry attach to the same order (no duplicate).
  - **COD** calls `hdd_submit` on Place Order (as before) and goes straight to
    **"Waiting for confirmation"** — no receipt step. The page **polls
    `mode=track&code=ref` every ~6s** and reveals the order code only when status
    becomes **APPROVED**; shows a declined screen on **REJECTED**. (VIEW MY ORDER
    banner resumes QR-pending buyers to the pay/upload screen.)
  - Order ref is saved on the device (`doofen_order_v1`); a **VIEW MY ORDER**
    banner/button on checkout.html + hdd.html lets the buyer return to it.
  - COD is gated the same as QR Ph (both wait for approve).
  - On submit the **cart is cleared**; the confirmed screen has a **DONE · BACK
    TO SHOP** button (`finishOrder()`) that clears the saved order + cart and
    returns to hdd.html, so the buyer ends at home after approval.
  - Confirmed-screen heading is **payment-aware** (Dec 15): QR Ph → "Payment
    Confirmed!", COD → "Order Confirmed!" (no payment yet on COD). The "COPY
    ORDER AGAIN" button (confirmed screen) and the "OPEN OUR FACEBOOK PAGE"
    button on the **waiting** screen were removed; FB button stays on the
    confirmed and rejected screens.
  - Address form: **no email field** (removed Dec 15).
- **Admin modes** (owner-only, `pw=ORDERS_ADMIN_KEY`): `admin_orders_list`,
  `admin_orders_set` (code,status), `admin_orders_del`. Public: `track` (by code).
- **DOOFEN Controller → ORDERS tab** (in `DOOFEN_Admin.html`, OTA via Drive):
  WAITING orders show **✓ APPROVE** (→ APPROVED, releases code to buyer) + **✕
  Reject** (→ REJECTED); after approve, a fulfilment status select
  (Preparing → Out for delivery → Delivered). FCM push alerts on new orders.
  Owner can also approve manually by setting the Status cell (col C) in the
  DOOFEN Orders Sheet (Orders tab) to APPROVED/REJECTED.
  - **Speed (Dec 15):** Controller ORDERS tab **auto-refreshes every 5s** while
    open (silent `admin_orders_list`, re-renders only on change) so new orders +
    status changes appear without manual pull-to-refresh; **APPROVE/Reject now
    re-renders the card instantly** (ordSet calls ordRender on the optimistic
    update). Apps Script isn't true real-time (~a few seconds per round-trip);
    for truly instant push-refresh we'd need the 'hdd' FCM to refresh the app
    (Android rebuild) or a realtime backend (Firebase).
- **In-app receipt upload (Dec 15)** — replaces the old "send receipt on FB"
  step; mirrors the Dooftools buy.html payment flow:
  - QR Ph pay screen now says *"upload a screenshot of your receipt"* with a
    **📷 UPLOAD RECEIPT** button. On pick: image → FileReader → canvas downscale
    to max 1600px JPEG (q0.8) → preview + **SUBMIT RECEIPT**.
  - SUBMIT posts `mode=hdd_receipt&ref=<code>&mime=image/jpeg&data=<base64>` to
    the DOOFEN Orders web app. Only **after** a successful upload does the page
    flip to **"Waiting for confirmation"** (buyer isn't put in waiting before
    paying). COD skips this (no receipt).
  - Apps Script `hddReceipt_()` saves the image to a private Drive folder
    *"DOOFEN Order Receipts"* and writes the file link into the new **Receipt**
    column (col V) of the Orders sheet. Deployed as **web app v4**.
  - **DOOFEN Controller → ORDERS tab** now shows **🧾 VIEW RECEIPT** on each
    card (opens the uploaded image); QR orders with no receipt yet show
    *"No receipt uploaded yet"*. So owner can check the proof of payment before
    tapping ✓ APPROVE.
  - **One-time Drive authorization (done Dec 15):** because `hddReceipt_` is the
    first thing in the DOOFEN Orders script to use `DriveApp`, the owner had to
    authorize the Drive scope once (Apps Script editor → Run `AUTHDRIVE` helper →
    Review permissions → Advanced → Go to DOOFEN Orders (unsafe) → Allow, signed
    in as doofen12182004@gmail.com, **in a normal browser** — the in-app browser
    pane can't open Google's permission popup). After that, receipt saving works
    (web app now **v5**). Verified live: `hdd_receipt` returns `{ok:true}` and the
    Receipt column fills with the Drive link. The inert `AUTHDRIVE` helper can
    stay; it's only used to trigger that authorization.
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
