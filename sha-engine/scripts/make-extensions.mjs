#!/usr/bin/env node
/**
 * Extensions launch — tape and weft, now in Sha's chair.
 *
 *   E1  Now in my chair        the announcement, full-bleed photograph
 *   E2  Look closely           the weft row under a lifted top section, called out
 *   E3  Tape or weft?          six-slide guide: each method, side by side, which is you
 *   E4  From a colourist       the reason to book extensions with her specifically
 *   E5  The care card          five rules that make extensions last
 *
 * Photographs: licensed Unsplash stock in content/photos/stock (see its
 * README for credits). None shows a face, and none is captioned as her work —
 * they show the method. Swap in her own client photos, with consent, when she
 * has them. The tape method has no free photograph, so it is a drawn
 * cross-section instead — which explains it better than a photo would.
 *
 * Facts are from the comparison guides in the pack's references. No prices:
 * new installs are quoted at consultation (hair is bought per client), and
 * brand.json has no install price, so none is printed.
 *
 *   node scripts/make-extensions.mjs          # all cards
 *   node scripts/make-extensions.mjs ext-e3   # just files matching
 */
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { HAIR, strands } from './lib/hair-art.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PHOTOS = join(ROOT, 'content', 'photos');
const OUT = join(ROOT, 'content', 'cards');
const INK = '#12100E', CREAM = '#F6F1E9', GOLD = '#C08B3E', FIG = '#2F4032', CLAY = '#C9A88B', SAND = '#EFE6D6';
const FONTS = readFileSync(join(ROOT, 'assets', 'fonts', 'brand-fonts.css'), 'utf8');
const chromiumPath = () => [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].find((p) => p && existsSync(p)) || undefined;
const art = (w, h, body, style = '') =>
  `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="position:absolute;left:0;top:0;overflow:visible;${style}">${body}</svg>`;

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='5'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")";
const base = (bg, fg = CREAM) => `${FONTS}
  *{margin:0;padding:0;box-sizing:border-box}
  html,body{width:1080px;height:1350px;overflow:hidden}
  body{position:relative;background:${bg};font-family:'Inter',sans-serif;-webkit-font-smoothing:antialiased;color:${fg}}
  .grain{position:absolute;inset:0;background-image:${GRAIN};opacity:.09;mix-blend-mode:multiply;pointer-events:none;z-index:50}
  .fr{font-family:'Fraunces',serif;font-weight:400;font-variation-settings:'opsz' 144;letter-spacing:-.035em;line-height:.92}
  .lbl{font-size:19px;letter-spacing:.3em;text-transform:uppercase;font-weight:800}
  .ph{position:absolute;overflow:hidden}
  .ph img{width:100%;height:100%;object-fit:cover;display:block;filter:saturate(.94) contrast(1.04) sepia(.06)}
  .cta{position:absolute;left:0;right:0;bottom:0;height:120px;display:flex;align-items:center;justify-content:space-between;padding:0 64px;z-index:30}
  .cta b{font-size:34px;font-weight:800;letter-spacing:-.01em}
  .cta span{font-size:19px;font-weight:800;letter-spacing:.24em;text-transform:uppercase}
  .eye{display:flex;gap:16px;align-items:center}
  .eye i{width:70px;height:4px;display:block}
  .chip{display:inline-block;padding:14px 24px;border-radius:999px;font-size:24px;font-weight:800}
`;
const page = (css, body) => `<html><head><meta charset="utf-8"><style>${css}</style></head><body>${body}<div class="grain"></div></body></html>`;
const photo = (src, { x = 0, y = 0, w = 1080, h = 1350, pos = '50% 50%', style = '' } = {}) =>
  `<div class="ph" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${style}"><img src="stock/${src}" style="object-position:${pos}"></div>`;

/* ============================================================ E1 announce */
function announce() {
  return page(
    base(INK),
    `${photo('apply-blonde.jpg', { pos: '58% 30%' })}
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(18,16,14,.55) 0%,rgba(18,16,14,0) 20%,rgba(18,16,14,0) 42%,rgba(18,16,14,.82) 66%,${INK} 84%)"></div>
    <div class="eye" style="position:absolute;left:64px;top:72px"><i style="background:${GOLD}"></i><span class="lbl" style="color:${CREAM}">New at Hair by Sha</span></div>
    <div style="position:absolute;left:64px;right:64px;top:690px">
      <div class="lbl" style="color:${GOLD}">Now in my Camberwell chair</div>
      <h1 class="fr" style="font-size:150px;margin-top:22px">Tape &amp; weft<br><span style="color:${GOLD}">extensions.</span></h1>
      <p style="font-size:29px;font-weight:600;line-height:1.42;margin-top:28px;max-width:30ch;color:rgba(246,241,233,.9)">Length and fullness, fitted by a colourist — matched to your colour, not just your length.</p>
    </div>
    <div class="cta" style="background:${GOLD};color:${INK}"><b>Book an extensions consult</b><span>DM me</span></div>`,
  );
}

/* ============================================================ E2 look closely */
function lookClosely() {
  // The weft row sits under the lifted top section; the callout circles it.
  return page(
    base(INK),
    `${photo('wavy-blonde.jpg', { pos: '36% 50%' })}
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(18,16,14,.5) 0%,rgba(18,16,14,0) 24%,rgba(18,16,14,0) 56%,rgba(18,16,14,.8) 76%,${INK} 92%)"></div>
    <div style="position:absolute;left:64px;top:72px">
      <div class="eye"><i style="background:${GOLD}"></i><span class="lbl" style="color:${CREAM}">Weft extensions</span></div>
      <h1 class="fr" style="font-size:112px;margin-top:26px">Look<br><span style="color:${GOLD}">closely.</span></h1>
    </div>
    ${art(1080, 1350, `
      <ellipse id="ring" cx="CX" cy="CY" rx="RX" ry="RY" fill="none" stroke="${GOLD}" stroke-width="5"/>
      <path id="lead" d="" fill="none" stroke="${GOLD}" stroke-width="4"/>`)}
    <div id="tag" style="position:absolute;padding:14px 22px;background:${CREAM};color:${INK};border-radius:999px;font-size:23px;font-weight:800">The weft row</div>
    <div style="position:absolute;left:64px;right:64px;top:1000px">
      <p class="fr" style="font-size:58px;line-height:1.04">Lift the top section and there it is.<br><span style="color:${GOLD}">Let it down and it disappears.</span></p>
    </div>
    <div class="cta" style="background:${GOLD};color:${INK}"><b>Invisible is the whole point</b><span>DM me</span></div>`,
  );
}

/* ============================================================ E3 carousel */
const OF = 6;
const dots = (k, c) =>
  `<div style="position:absolute;right:64px;top:80px;display:flex;gap:9px;z-index:20">${Array.from({ length: OF }, (_, i) => `<i style="width:${i === k ? 40 : 13}px;height:13px;border-radius:13px;background:${c};opacity:${i <= k ? 1 : 0.35}"></i>`).join('')}</div>`;
const facts = (rows, fg, acc) =>
  rows
    .map(
      ([k, v]) => `<div style="display:grid;grid-template-columns:230px 1fr;gap:20px;padding:19px 0;border-top:2px solid ${fg === INK ? 'rgba(18,16,14,.14)' : 'rgba(246,241,233,.16)'}">
        <div class="lbl" style="font-size:16px;color:${acc};padding-top:6px">${k}</div>
        <div style="font-size:28px;font-weight:700;line-height:1.3">${v}</div></div>`,
    )
    .join('');

/** Tape-in, in cross-section: two panels sandwich a fine slice of her hair. */
function tapeDiagram() {
  const W = 952, H = 520;
  const nat = `<g transform="translate(466 64)">${strands({ w: 20, h: 440, seed: 901, n: 22, ramp: HAIR.caramel, sway: 0.02, waves: 0.4, taper: 0, width: [1, 2], sheen: 0.3, body: 0.2 })}</g>`;
  const ext = (x, seed) => `<g transform="translate(${x} 190)">${strands({ w: 74, h: 320, seed, n: 70, ramp: HAIR.honey, sway: 0.05, waves: 0.6, taper: 0.2, width: [1.2, 2.6], sheen: 0.6 })}</g>`;
  const panel = (x) => `<rect x="${x}" y="100" width="22" height="104" rx="6" fill="#E9D3A6" stroke="${INK}" stroke-width="3"/><rect x="${x + (x < 470 ? 14 : 2)}" y="104" width="6" height="96" rx="3" fill="${GOLD}" opacity=".8"/>`;
  const label = (x, y, tx, ty, text, anchor = 'start') =>
    `<path d="M${x},${y} L${tx},${ty}" stroke="${INK}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="5" fill="${INK}"/>
     <text x="${tx + (anchor === 'start' ? 12 : -12)}" y="${ty + 9}" text-anchor="${anchor}" font-family="Inter" font-weight="800" font-size="25" fill="${INK}">${text}</text>`;
  return art(
    W,
    H,
    `<path d="M240,64 Q476,20 712,64" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
     <text x="726" y="58" font-family="Inter" font-weight="800" font-size="20" letter-spacing="4" fill="rgba(18,16,14,.5)">SCALP</text>
     ${ext(384, 902)}${ext(494, 903)}${nat}
     ${panel(436)}${panel(498)}
     <path d="M372,152 L420,152" stroke="${GOLD}" stroke-width="5" marker-end="url(#ar)"/><path d="M580,152 L536,152" stroke="${GOLD}" stroke-width="5" marker-end="url(#ar)"/>
     <defs><marker id="ar" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="${GOLD}"/></marker></defs>
     <path d="M612,64 L640,64 M626,64 L626,100 M612,100 L640,100" stroke="${INK}" stroke-width="2.5"/>
     <text x="652" y="90" font-family="Inter" font-weight="700" font-size="21" fill="rgba(18,16,14,.65)">a little gap at the root</text>
     ${label(440, 130, 330, 200, 'Extension panel', 'end')}
     ${label(476, 330, 360, 430, 'A fine slice of your hair', 'end')}
     ${label(516, 180, 640, 250, 'Extension panel')}`,
  );
}

function e3(k) {
  const S = [
    () =>
      page(
        base(INK),
        `${photo('two-tones.jpg', { pos: '50% 40%' })}
        <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(18,16,14,.6) 0%,rgba(18,16,14,0) 26%,rgba(18,16,14,0) 48%,rgba(18,16,14,.85) 70%,${INK} 88%)"></div>
        ${dots(0, CREAM)}
        <div class="eye" style="position:absolute;left:64px;top:72px"><i style="background:${GOLD}"></i><span class="lbl" style="color:${CREAM}">The extensions guide</span></div>
        <div style="position:absolute;left:64px;right:64px;top:820px">
          <h1 class="fr" style="font-size:156px">Tape <span style="color:${GOLD}">or</span> weft?</h1>
          <p style="font-size:31px;font-weight:600;line-height:1.4;margin-top:26px;color:rgba(246,241,233,.9)">How each one works, who it suits, and how to choose. Swipe.</p>
        </div>
        <div class="cta" style="background:${GOLD};color:${INK}"><b>Swipe →</b><span>1 / ${OF}</span></div>`,
      ),
    () =>
      page(
        base(SAND, INK),
        `${dots(1, INK)}
        <div style="position:absolute;left:64px;top:72px"><div class="lbl" style="color:${GOLD}">Method 01</div>
          <h2 class="fr" style="font-size:118px;margin-top:16px">Tape-in</h2></div>
        <div style="position:absolute;left:64px;top:270px;width:952px;height:520px;background:${CREAM};border-radius:22px">${tapeDiagram()}</div>
        <div style="position:absolute;left:64px;right:64px;top:820px">${facts(
          [
            ['How', 'Thin panels sandwich a fine slice of your hair'],
            ['Fitting', 'About one to two hours, full head'],
            ['Best for', 'Fine to medium hair'],
            ['Feels', 'Flat and light — the panels lie close'],
          ],
          INK,
          GOLD,
        )}</div>
        <div class="cta" style="background:${INK};color:${CREAM}"><b>Light, flat, quick to fit</b><span style="color:${GOLD}">2 / ${OF}</span></div>`,
      ),
    () =>
      page(
        base(INK),
        `${photo('hands-apply.jpg', { x: 0, y: 0, w: 1080, h: 640, pos: '45% 50%' })}
        <div style="position:absolute;left:0;right:0;top:420px;height:220px;background:linear-gradient(180deg,rgba(18,16,14,0),${INK})"></div>
        ${dots(2, CREAM)}
        <div style="position:absolute;left:64px;top:560px"><div class="lbl" style="color:${GOLD}">Method 02</div>
          <h2 class="fr" style="font-size:118px;margin-top:16px">Weft</h2></div>
        <div style="position:absolute;left:64px;right:64px;top:780px">${facts(
          [
            ['How', 'A row of hair sewn onto a row of small beads'],
            ['Fitting', 'Longer than tape — placed row by row'],
            ['Best for', 'Medium to thick hair, and big volume'],
            ['Feels', 'Snug for a day or two, then forgotten'],
          ],
          CREAM,
          GOLD,
        )}</div>
        <div class="cta" style="background:${GOLD};color:${INK}"><b>No adhesive, the most volume</b><span>3 / ${OF}</span></div>`,
      ),
    () => {
      const rows = [
        ['Attaches with', 'Adhesive panels', 'Beads and thread'],
        ['Fitting time', '1–2 hours', 'Longer, row by row'],
        ['Suits', 'Fine to medium', 'Medium to thick'],
        ['Volume', 'Natural fullness', 'The most, fewest rows'],
        ['Move-ups', 'Every 6–8 weeks', 'Every 6–10 weeks'],
        ['Watch for', 'Oils near the tape', 'Brushing round the row'],
      ];
      return page(
        base(CREAM, INK),
        `${dots(3, INK)}
        <div style="position:absolute;left:64px;top:72px"><div class="lbl" style="color:${GOLD}">Side by side</div>
          <h2 class="fr" style="font-size:104px;margin-top:16px">The honest<br>comparison.</h2></div>
        <div style="position:absolute;left:64px;right:64px;top:400px">
          <div style="display:grid;grid-template-columns:250px 1fr 1fr;gap:0;font-size:27px;font-weight:700">
            <div></div>
            <div style="padding:20px 24px;background:${INK};color:${CREAM};border-radius:18px 0 0 0" class="fr"><span style="font-size:48px">Tape</span></div>
            <div style="padding:20px 24px;background:${GOLD};color:${INK};border-radius:0 18px 0 0" class="fr"><span style="font-size:48px">Weft</span></div>
            ${rows
              .map(
                ([k, a, b], i) => `<div class="lbl" style="font-size:15px;color:rgba(18,16,14,.55);padding:38px 0 0;border-top:2px solid rgba(18,16,14,.12)">${k}</div>
              <div style="padding:30px 24px;border-top:2px solid rgba(18,16,14,.12);background:${i % 2 ? 'transparent' : 'rgba(18,16,14,.04)'}">${a}</div>
              <div style="padding:30px 24px;border-top:2px solid rgba(18,16,14,.12);background:${i % 2 ? 'transparent' : 'rgba(192,139,62,.10)'}">${b}</div>`,
              )
              .join('')}
          </div>
        </div>
        <div class="cta" style="background:${INK};color:${CREAM}"><b>Both reuse good hair</b><span style="color:${GOLD}">4 / ${OF}</span></div>`,
      );
    },
    () => {
      const card = (title, items, bg, fg, acc) => `<div style="background:${bg};color:${fg};border-radius:26px;padding:50px 46px 46px">
          <div class="lbl" style="font-size:16px;color:${acc}">Choose</div>
          <div class="fr" style="font-size:88px;margin-top:12px">${title}</div>
          ${items.map((t) => `<div style="display:flex;gap:16px;align-items:flex-start;margin-top:26px"><span style="width:13px;height:13px;border-radius:50%;background:${acc};margin-top:14px;flex:none"></span><span style="font-size:32px;font-weight:700;line-height:1.3">${t}</span></div>`).join('')}
        </div>`;
      return page(
        base(SAND, INK),
        `${dots(4, INK)}
        <div style="position:absolute;left:64px;top:72px"><div class="lbl" style="color:${GOLD}">Which one is you?</div></div>
        <div style="position:absolute;left:64px;right:64px;top:140px;display:flex;flex-direction:column;gap:26px">
          ${card('Tape if…', ['your hair is fine or thinning', 'you want it light and flat to the head', 'you want the quicker fitting'], INK, CREAM, GOLD)}
          ${card('Weft if…', ['your hair is medium to thick', 'you want serious volume and length', 'you would rather skip adhesive'], CREAM, INK, GOLD)}
          <div style="border:3px solid ${GOLD};border-radius:26px;padding:30px 46px;display:flex;align-items:center;gap:24px">
            <span class="fr" style="font-size:64px;color:${GOLD}">?</span>
            <span style="font-size:29px;font-weight:700;line-height:1.35">Somewhere in between? That is exactly what the consultation is for.</span></div>
        </div>
        <div class="cta" style="background:${INK};color:${CREAM}"><b>Still torn? Keep swiping</b><span style="color:${GOLD}">5 / ${OF}</span></div>`,
      );
    },
    () =>
      page(
        base(INK),
        `${photo('comb-brown.jpg', { x: 0, y: 0, w: 1080, h: 700, pos: '50% 40%' })}
        <div style="position:absolute;left:0;right:0;top:480px;height:220px;background:linear-gradient(180deg,rgba(18,16,14,0),${INK})"></div>
        ${dots(5, CREAM)}
        <div style="position:absolute;left:64px;right:64px;top:640px">
          <h2 class="fr" style="font-size:104px">Not sure? <span style="color:${GOLD}">Ask me.</span></h2>
          <p style="font-size:30px;font-weight:600;line-height:1.45;margin-top:26px;color:rgba(246,241,233,.88);max-width:31ch">At the consultation I look at your density, your colour and how you wear your hair — then tell you which method suits, and what it costs, before any hair is ordered.</p>
          <div style="margin-top:30px;display:flex;gap:12px;flex-wrap:wrap">${['Wed 11–6', 'Fri 11–7', 'Sat 9–5', 'Sun 11–4'].map((t) => `<span class="chip" style="border:3px solid ${GOLD};color:${CREAM};font-size:22px;padding:12px 20px">${t}</span>`).join('')}</div>
        </div>
        <div class="cta" style="background:${GOLD};color:${INK}"><b>DM me “extensions”</b><span>6 / ${OF}</span></div>`,
      ),
  ];
  return S[k]();
}

/* ============================================================ E4 colourist */
function colourist() {
  const pts = [
    ['Matched', 'Hair chosen against your roots, mids and ends — not one shade off a card.'],
    ['Blended', 'Colour and a cut so the join between yours and theirs disappears.'],
    ['Looked after', 'Move-ups booked with your colour, by the same person, in one chair.'],
  ];
  return page(
    base(CREAM, INK),
    `${photo('colour-bundle.jpg', { x: 0, y: 0, w: 1080, h: 560, pos: '62% 70%' })}
    <div class="eye" style="position:absolute;left:64px;top:64px"><i style="background:${INK}"></i><span class="lbl" style="color:${INK}">Why book them with me</span></div>
    <div style="position:absolute;left:64px;right:64px;top:600px">
      <h1 class="fr" style="font-size:112px">Extensions,<br>from a <span style="color:${GOLD}">colourist.</span></h1>
      <div style="margin-top:34px">
        ${pts
          .map(
            ([t, d], i) => `<div style="display:grid;grid-template-columns:70px 1fr;gap:18px;padding:18px 0;border-top:2px solid rgba(18,16,14,.12)">
            <div style="font-family:Inter;font-weight:800;font-size:40px;color:${GOLD};letter-spacing:-.04em">0${i + 1}</div>
            <div><div style="font-size:30px;font-weight:800">${t}</div><div style="font-size:24px;font-weight:600;line-height:1.4;color:rgba(18,16,14,.7);margin-top:4px">${d}</div></div></div>`,
          )
          .join('')}
      </div>
    </div>
    <div class="cta" style="background:${INK};color:${CREAM}"><b>Book an extensions consult</b><span style="color:${GOLD}">20+ years in colour</span></div>`,
  );
}

/* ============================================================ E5 care card */
function care() {
  const rules = [
    ['Brush from the ends up', 'Hold the hair at the root so nothing pulls on the bond.'],
    ['Keep oils off the bonds', 'Conditioner and oil go mid-lengths to ends only.'],
    ['Dry the roots fully', 'Never go to bed with the bonds wet.'],
    ['Plait it for bed', 'A loose plait, and silk if you have it.'],
    ['Keep your move-ups', 'Every six to eight weeks keeps them sitting right.'],
  ];
  return page(
    base(INK),
    `${photo('comb-brown.jpg', { x: 0, y: 0, w: 430, h: 1230, pos: '38% 50%' })}
    <div style="position:absolute;left:430px;top:0;width:650px;height:1230px;background:${INK}"></div>
    <div style="position:absolute;left:490px;right:56px;top:72px">
      <div class="eye"><i style="background:${GOLD}"></i><span class="lbl" style="color:${GOLD}">Save this</span></div>
      <h1 class="fr" style="font-size:92px;margin-top:24px">Extension care,<br><span style="color:${GOLD}">in five rules.</span></h1>
      <div style="margin-top:34px">
        ${rules
          .map(
            ([t, d], i) => `<div style="display:grid;grid-template-columns:56px 1fr;gap:12px;padding:18px 0;border-top:2px solid rgba(246,241,233,.14)">
            <div style="font-weight:800;font-size:34px;color:${GOLD};letter-spacing:-.04em">${i + 1}</div>
            <div><div style="font-size:28px;font-weight:800">${t}</div><div style="font-size:22px;font-weight:600;line-height:1.38;color:rgba(246,241,233,.72);margin-top:4px">${d}</div></div></div>`,
          )
          .join('')}
      </div>
    </div>
    <div class="cta" style="background:${GOLD};color:${INK}"><b>Tape &amp; weft, now in my chair</b><span>DM me</span></div>`,
  );
}

const CARDS = [
  { file: 'ext-e1-announce.png', html: announce },
  { file: 'ext-e2-look-closely.png', html: lookClosely, callout: true },
  ...Array.from({ length: OF }, (_, k) => ({ file: `ext-e3-${k + 1}.png`, html: () => e3(k) })),
  { file: 'ext-e4-colourist.png', html: colourist },
  { file: 'ext-e5-care.png', html: care },
];

/* Where the weft row sits in wavy-blonde.jpg, as a fraction of the image.
   Measured on the source; the page maps it through object-fit:cover. */
const ROW = { fx: 0.515, fy: 0.272, frx: 0.088, fry: 0.05, rot: 21 };

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const ONLY = process.argv[2];
  mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: chromiumPath() });
  const scratch = join(PHOTOS, '.ext-card.html');
  for (const c of CARDS.filter((c) => !ONLY || c.file.includes(ONLY))) {
    writeFileSync(scratch, c.html());
    const pg = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
    await pg.goto(`file://${scratch}`, { waitUntil: 'load' });
    await pg.evaluate(() => Promise.all([...document.images].map((i) => i.decode().catch(() => {}))).then(() => document.fonts.ready));
    if (c.callout) {
      await pg.evaluate((R) => {
        const img = document.querySelector('.ph img');
        const W = 1080, H = 1350, iw = img.naturalWidth, ih = img.naturalHeight;
        const s = Math.max(W / iw, H / ih), dw = iw * s, dh = ih * s;
        const [px, py] = getComputedStyle(img).objectPosition.split(' ').map((v) => parseFloat(v) / 100);
        const ox = (W - dw) * px, oy = (H - dh) * py;
        const cx = ox + R.fx * dw, cy = oy + R.fy * dh, rx = R.frx * dw, ry = R.fry * dh;
        const ring = document.getElementById('ring');
        ring.setAttribute('cx', cx); ring.setAttribute('cy', cy); ring.setAttribute('rx', rx); ring.setAttribute('ry', ry); ring.setAttribute('transform', `rotate(${R.rot} ${cx} ${cy})`);
        const tag = document.getElementById('tag');
        const tw = tag.offsetWidth, th = tag.offsetHeight;
        const tx = Math.max(64, cx - rx - 120 - tw), ty = cy + ry + 70;
        tag.style.left = tx + 'px'; tag.style.top = ty + 'px';
        document.getElementById('lead').setAttribute('d', `M${cx - rx * 0.85},${cy + ry * 0.9} L${tx + tw + 8},${ty + th / 2}`);
      }, ROW);
    }
    writeFileSync(join(OUT, c.file), await pg.screenshot({ type: 'png' }));
    console.log('  ' + c.file);
    await pg.close();
  }
  await browser.close();
  rmSync(scratch, { force: true });
}
