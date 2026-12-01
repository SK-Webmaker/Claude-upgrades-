# What Sha tells the system

`/start` reads this file, then asks the weekly questions in chat and writes the
answers back here. You never have to fill it in by hand — but you can, and
anything already here is used as-is.

---

## Standing context

Last updated: **14 Aug 2026**

**Days that need filling**
> The important one. If Wednesdays and Thursdays are dead, posts get written to
> drive bookings *onto those days* — "two Wednesday spots left this week" beats
> a generic "book now", and it fills the gap that actually costs money.
> Write the day names, or "none" if the week is evenly booked.

**Wednesday and Thursday.** No count given, so posts say "Wednesday and Thursday
are the quiet ones this week" rather than naming a number of open slots.

**Services she wants more of**
> Chair time is not equal. A balayage is 3.5 hours at $340; a blow wave is 45
> minutes at $55. If she wants the colour work, the posts should sell colour.

**No preference — she wants the days filled, whatever fills them.** Content
still points at the $240–$420 colour band, because `brand.json` `priceAnchor`
says that is where the money is and a Wednesday filled with a $45 toner is worth
a fraction of the same Wednesday filled with a $340 balayage. Revisit if she
says otherwise.

**Services she does not want asked for**
> (e.g. "no more extensions", "no kids' cuts")

**Nothing excluded.**

**Anything coming up**
> A holiday, a price change, a new product line, a wedding or race-day push.

**Nothing.** No price changes, no time away.

**On camera**
> Config says `face_and_voice`. If that is wrong the video guides change — the
> talking-head format is one of the strongest available and it needs her face.

**Confirmed — face and voice both.** `face_and_voice` in `config/brand.json` is
correct. Talking-head guides are on the table.

---

## Weekly answers

`/start` asks these each week and appends the answers below. Newest first.

The published/not-published check is now automatic — `node src/cli.js posted`
matches the captions the system wrote against what is actually on the account,
so nobody has to remember. The questions are for what the API cannot see.

### Extensions launch — 2026-11-30

- **New services (operator, 1 Dec):** Sha now fits **tape-in** and **weft**
  extensions. She wants to be known for offering both.
- **Delivered:** five posts, 3–12 Dec — announcement, "Look closely" (weft row
  called out), a six-slide tape-or-weft comparison, "Extensions, from a
  colourist", and a five-rule care card. Plus two video guides (a row reveal on
  a consenting client; tape-or-weft to camera).
- **Photographs:** licensed Unsplash stock in `content/photos/stock/` (credits
  in its README). No faces, and never captioned as her work — they show the
  method. **Swap in her own extension clients, with consent, as soon as she has
  them.** The tape method is a drawn cross-section (no free tape photo exists).
- **Sent 1 Dec** to Sha from yewankiri@gmail.com via the Composio Gmail
  connector (no `.env` in the session) — "Your extensions launch posts — tape &
  weft (3–12 Dec)".
- **Prices:** none printed. New installs are quoted at consultation; brand.json
  only has Move-up/Refit $300 and Removal $100. Add install prices to
  brand.json if she sets them.

### Christmas campaign — 2026-11-23

- **Operator's word (24 Nov):** Christmas posts, researched and trend-based, at
  least five, a mix of posts and carousels — and **a Christmas promo**, which
  the operator asked for (invariant 7 allows it when asked).
- **Promo:** "The Christmas Bond" — K18 ($45) on her with any colour package
  for a 1–24 December appointment, one per client. A value-add, not money off,
  so colour prices stay intact. Recorded in `brand.json` → promotions with
  status *proposed — Sha confirms before it is posted*. Do not extend or repeat
  it without being asked.
- **Delivered:** the promo (27 Nov), an advent calendar of her real December
  hours (13 open days before Christmas), naughty-or-nice hair list, a "Hair
  Wrapped" year-in-review carousel, summer 2026's five trend shades with prices,
  and a beach/pool survival carousel. Summer Christmas throughout.
- **Sent 24 Nov** to Sha from yewankiri@gmail.com (the account that sends her
  weekly emails), through the Composio Gmail connector because `.env` was
  missing — subject "Your Christmas posts — 6 posts, 2 videos (27 Nov – 16 Dec)".
- **No live read:** the session's `.env` was not present, so the account could
  not be checked. Run `node scripts/check-creds.mjs` and `node src/cli.js
  posted` at the next /start.

### Week of 2026-10-12

- **Asked (5 Oct):** days to fill — **Saturday and Sunday**. From the chair —
  nothing this week. Avoid — nothing. Resend week 8 with corrected Sunday
  hours — **no, the operator will tell her**.
- **Brief:** really eye-catching, educational and very entertaining.
- **Live read:** 186 followers, flat for a third check. Engagement 3.33%, grade
  C (from 3.92%). Week 8 not yet posted on the evening of its first day.
- **Delivered — "Race week" (Caulfield Cup Sat 17 Oct):** race-day countdown
  reel, salon client bingo, a six-slide "which blonde are you?" quiz, a
  myth-or-fact game-show reel, a race-day form guide, and a Sunday-reset ticket
  posted race night. All drawn, all Kairo hours, every CTA points at the weekend.

### Week of 2026-10-05

- **Hours, 5 Oct — from Kairo's settings:** Wed 11am–6pm, Fri 11am–7pm,
  Sat 9am–5pm, Sun 11am–4pm; **closed Mon, Tue and Thu**. The website had Tue
  and Thu open and was corrected the same day (Lovable `src/data/site.ts` and
  `public/llms.txt`). Week 8 had "Sundays 10–2" baked into two cards and both
  reels, a "Thursdays are calm" CTA, and a book-the-15th (a Thursday) race-day
  line — all re-rendered to the Kairo hours. Never promote a closed day.

- **Operator's word:** the posts have been working and Sha has been enjoying
  them. Asked for one or two entertaining, doom-scroll educational reels with
  transitions, and three to four posts on education, services and price points,
  with a **"come for Sha"** focus — come to her because she does it, not for a
  haircut. No blank space anywhere, in the video or the posts.
- **What the account said:** followers flat at 186. 0 of 17 authored posts from
  weeks 6-7 went up; she posted five of her own. **Seven of her ten best reels
  have her on camera.** The brief and the data agree — sell the person.
- **Delivered:** 2 finished reels built frame by frame (a five-fact did-you-know,
  and "Come for Sha"), plus 4 posts: Book Sha, the price staircase, the Stella
  review, and a 5-slide "what happens in Sha's chair" carousel. Fewer pieces on
  purpose.
- **New engine:** `scripts/make-week8-reels.mjs` renders every frame through a
  `render(t)` function — kinetic words, counters, whip / iris / slice / drop
  transitions, a stories-style progress bar, animated grain. Use it for any
  future reel; `--preview` renders one still per scene for a fast check.
- **Revision, 29 Sep — no photographs.** The operator said the pictures felt
  dated, and the brunette waves (ig-01) had been used far too often. The Google
  Drive library was connected but the upload never arrived, so every photo was
  replaced with drawn design elements from `scripts/lib/hair-art.mjs`: strands
  with a root-to-end gradient, a shade-book swatch fan, gold foils, a gloss drop.
  Drawn, not AI-generated, so invariant 2 holds. Added a fourth single — "Dull
  by week six?", the $45 gloss — so the week is one post a day: carousel, four
  singles, two reels. When the Drive photos do land, check them for client
  faces and the Hair Hut poster before any are used.

### Week of 2026-09-07

- **Sha's ask:** better posts that bring in more clients, more educational
  reels, and a harder push on Sunday 10am-2pm. **Seven posts minimum for seven
  days**, plus two or three add-ons. Mix of single posts, carousels and reels,
  **at least two reels**, high quality and cinematic, **9:16 for reels**, and any
  text or promo must fill the frame rather than leaving dead space.
- **Days needing filling:** **Wednesday and Thursday, and Sunday.** Both.
- **Delivered:** 9 posts — 4 reels, 3 carousels, 2 singles. First carousels this
  account has ever run.
- **The finding that shaped the week:** week 4 scored 1.12% (F) and 1.68% (D),
  both posted as stills. Week 3's photography posts went up as reels and scored
  4.42% and 3.31%. Three separate visual systems have now failed as flat stills.
  **It is the medium, not the design.** Week 5 is video-led as a result, and
  single stills are on notice.
- **Design direction:** photography-led and full-bleed, type set into the image
  rather than on a coloured panel. Reels composed for Instagram's real safe area
  — the bottom 350px and right 180px are covered by the app's own UI.

### Week of 2026-08-31

- **Days needing filling:** not the weekdays this time — **Sundays**. The whole
  week is pointed at the Sunday of 6 September and at making the single Sunday
  slot feel as limited as it genuinely is.
- **Call to action changed:** operator asked for **DM for Sunday appointments**
  rather than a link click. Every Sunday post this week asks for a DM. This is
  the one deliberate change being tested.
- **Last week:** "everything was good." 2 of 4 posts went up, both as reels,
  scoring 8 and 6 likes (4.42% and 3.31%) against 1 and 1 the week before.
- **Music — the constraint is lifted.** Operator says Sha can use trending
  music and should not be held to the Meta Sound Collection. See CLAUDE.md §2:
  the API still reports `accountType: BUSINESS`, so the guidance is now "try the
  trending track, and if it will not attach that is the account type" rather
  than "do not suggest one". Her own voice is still the safest and strongest
  audio she has.
- **Look:** operator asked for a completely new visual system to keep the feed
  fresh. Week 4 is the **ticket system** — cream stock, perforated tear line,
  serial number, red rubber stamp. `scripts/make-tickets.mjs`.

### Week of 2026-08-24

- **Days needing filling:** Wednesday, Thursday **and Friday**. Both Wed/Thu and
  Thu/Fri were selected, so Thursday is the constant and all three get named.
- **Filmed any guides:** No — and explicitly *not* because the guides were wrong.
  She ran out of time. Third week running that no video has been filmed.
- **Posted:** 2 of 3. `w2-spring` ($340 lived-in blonde) never went up.
- **New photos:** yes, being sent. Until they land, the gallery scrape from her
  own website is the library.
- **Promotion (operator's call):** $250 half foil + toner + treatment + blow dry,
  **limited time**. Recorded in `brand.json` → `promotions`. Invariant 7 allows it
  because it was explicitly asked for; it is not to be extended or repeated
  unprompted.
- **Focus requested:** blow waves, hard, all week.

### Week of 2026-08-17

- **Days needing filling:** Wednesday and Thursday.
- **Filmed any guides:** No — same reason none of the posts went up.
- **From the chair:** Nothing this week.
- **Anything to avoid:** Nothing. No price change, not away.
- **Why week 1 did not go up:** *the answer that mattered.* Three reasons, in her
  words: still figuring out how the system would work, **the tone felt off**, and
  **she never saw them**. Two of those are ours, not hers. The captions read as
  written copy rather than as her talking, and the finished files sat in the repo
  instead of arriving on her phone.

  What changed in response, week 2: every caption is written in speech —
  contractions, first person, addressed to one reader — and the images are sent
  directly to her rather than left in `content/cards/`. The formats were **not**
  discarded: the audience never saw them, so they are unrun, not failed.

### Week of 2026-08-10

- **Days needing filling:** _not asked — the run predated the question set_
- **Filmed any guides:** _not asked_
- **From the chair:** _not asked_
- **Anything to avoid:** _not asked_

---

## History

Append a dated line each week rather than overwriting, so patterns show up.

- **14 Aug 2026** — system moved into Claude Code, dashboard retired. Week 1
  pack produced: price transparency, purple shampoo myth, four-things list.
  23 published captions still carrying defects, none fixed yet.
- **14 Aug 2026** — week 2 run. Live read restored: Composio key accepted,
  176 followers, 7.48% average engagement, grade B — unchanged from the 14 Aug
  baseline because **0 of week 1's 3 posts were published**. Standing context
  filled in for the first time. Week 2 pack produced: mid-week quiet-day post,
  lived-in blonde at $340 before spring, four things winter did. Three video
  guides, two of them talking-head now that face and voice are confirmed.
  Still 23 published captions carrying defects, none fixed yet.
- **23 Aug 2026** — week 3 run, and the first week with real published numbers.
  Both cards that went up scored **1 like each — 0.56%, grade F**. The live read
  settles the format question: **video 8.11% across 22 posts, images 1.11%
  across 3**, and those three images are the only stills on the account. Cards
  retired; every post this week is built on her own photography. Pulled 15 real
  photos off hairbyshacamberwell.com to make that possible. Followers 176 to 180
  against a predicted 183. Caption defects 23 to 22 — one fixed.
