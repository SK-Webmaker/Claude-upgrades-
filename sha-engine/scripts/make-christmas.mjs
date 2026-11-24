#!/usr/bin/env node
/**
 * Christmas 2026 — five posts for the party season, Melbourne summer.
 *
 *   P1  Naughty or nice        the hair list, checked twice
 *   P2  December, decoded      an advent calendar of the days she is open
 *   P3  Summer in five shades  2026's trend colours as paint chips, with prices
 *   C1  Your 2026 Hair Wrapped six slides in the year-in-review format
 *   C2  Christmas at the beach five slides: chlorine, salt, sun, then gloss
 *   P4  The Christmas Bond     the promo: K18 on her with any December colour
 *
 * Southern hemisphere: Christmas is summer here, so it is pools and beaches,
 * not snow. Hours are Kairo's (Wed 11–6, Fri 11–7, Sat 9–5, Sun 11–4); the
 * calendar is computed from them, not typed. Prices from brand.json via svc().
 * Drawn hair only (lib/hair-art.mjs) — no photographs, no AI imagery.
 *
 * The promo was asked for by the operator (24 Nov), which invariant 7 allows.
 * It is a value-add, not money off: a K18 treatment ($45 in brand.json) with
 * any colour package. A price cut teaches her audience to wait for the next
 * one; a free bond repair on top of full-price colour sells the colour band
 * and her K18 certification at once. It is recorded in brand.json →
 * promotions, and Sha confirms it before the post goes up.
 *
 *   node scripts/make-christmas.mjs           # all cards
 *   node scripts/make-christmas.mjs xm-c1     # just files matching
 */
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { HAIR, strands, glints, drop } from './lib/hair-art.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PHOTOS = join(ROOT, 'content', 'photos');
const OUT = join(ROOT, 'content', 'cards');

const INK = '#12100E', CREAM = '#F6F1E9', GOLD = '#C08B3E', FIG = '#2F4032', CLAY = '#C9A88B', VIOLET = '#6A5B8C';
const BERRY = '#7E2630', ROSE = '#F2C9BC', SEA = '#2E6B73';
const FONTS = readFileSync(join(ROOT, 'assets', 'fonts', 'brand-fonts.css'), 'utf8');
const BRAND = JSON.parse(readFileSync(join(ROOT, 'config', 'brand.json'), 'utf8'));
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const chromiumPath = () => [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].find((p) => p && existsSync(p)) || undefined;

function svc(name) {
  const s = BRAND.positioning.services.find((x) => x.name === name);
  if (!s) throw new Error(`service not in brand.json: ${name}`);
  return s;
}
const price = (s) => `${s.from ? 'from ' : ''}$${s.price}`;
const art = (w, h, body, style = '') =>
  `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="position:absolute;left:0;top:0;overflow:visible;${style}">${body}</svg>`;
const lock = (w, h, ramp, seed, extra = {}) =>
  art(w, h, `<g transform="translate(${-w * 0.08} -20)">${strands({ w: w * 1.16, h: h + 60, seed, n: Math.round(w / 2.2), ramp, sway: 0.09, waves: 1.2, taper: 0.06, width: [1.3, 3.6], sheen: 0.75, ...extra })}</g>`);

/** Kairo's weekly hours, by JS day number (0 = Sunday). Closed days are absent. */
const HOURS = { 0: '11–4', 3: '11–6', 5: '11–7', 6: '9–5' };

/** 2026's summer shades — Wella AU's season list — drawn as hair ramps. */
const SHADE = {
  butter: [[0, '#8A6A3E'], [0.35, '#D6B477'], [0.75, '#F2DDA6'], [1, '#FFF4D6']],
  biscuit: [[0, '#5A3C22'], [0.4, '#A97E4E'], [0.8, '#D8B582'], [1, '#EAD1A4']],
  espresso: [[0, '#120B08'], [0.5, '#2E1C14'], [0.85, '#5A3B2C'], [1, '#8A6550']],
  copper: [[0, '#5A1E0C'], [0.4, '#B4471C'], [0.75, '#E67A3A'], [1, '#F6A86A']],
  white: [[0, '#B9B2A6'], [0.3, '#E4DED2'], [0.7, '#F7F4EE'], [1, '#FFFFFF']],
};

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='5'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")";
const base = (bg, fg = CREAM) => `${FONTS}
  *{margin:0;padding:0;box-sizing:border-box}
  html,body{width:1080px;height:1350px;overflow:hidden}
  body{position:relative;background:${bg};font-family:'Inter',sans-serif;-webkit-font-smoothing:antialiased;color:${fg}}
  .grain{position:absolute;inset:0;background-image:${GRAIN};opacity:.12;mix-blend-mode:multiply;pointer-events:none;z-index:50}
  .fr{font-family:'Fraunces',serif;font-weight:400;font-variation-settings:'opsz' 144;letter-spacing:-.035em;line-height:.9}
  .num{font-family:'Inter',sans-serif;font-weight:800;letter-spacing:-.05em;font-variant-numeric:tabular-nums;line-height:.86}
  .lbl{font-size:20px;letter-spacing:.3em;text-transform:uppercase;font-weight:800}
  .cta{position:absolute;left:0;right:0;bottom:0;height:128px;display:flex;align-items:center;justify-content:space-between;padding:0 64px;z-index:30}
  .cta b{font-size:36px;font-weight:800;letter-spacing:-.01em}
  .cta span{font-size:21px;font-weight:800;letter-spacing:.22em;text-transform:uppercase}
  .eye{position:absolute;left:64px;top:76px;display:flex;gap:18px;align-items:center;z-index:10}
  .eye i{width:90px;height:5px}
`;
const page = (css, body) => `<html><head><meta charset="utf-8"><style>${css}</style></head><body>${body}<div class="grain"></div></body></html>`;

/* A drawn bow, for the gift-tag moments. */
const bow = (x, y, s = 1, c = BERRY) => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M0,0 C-70,-60 -120,-10 -96,30 C-80,56 -30,30 0,0 Z" fill="${c}"/>
  <path d="M0,0 C70,-60 120,-10 96,30 C80,56 30,30 0,0 Z" fill="${c}"/>
  <path d="M-6,4 L-40,110 L-14,96 L-2,120 Z" fill="${c}" opacity=".9"/>
  <path d="M6,4 L40,110 L14,96 L2,120 Z" fill="${c}" opacity=".9"/>
  <circle cx="0" cy="2" r="20" fill="${c}"/><circle cx="-6" cy="-4" r="7" fill="#fff" opacity=".25"/></g>`;

/* ========================================================= P1 naughty/nice */
function naughtyNice() {
  const nice = [
    ['Heat protectant', 'every single time'],
    ['Rinsing lukewarm', 'hot water strips toner'],
    ['A silk pillowcase', 'less frizz, longer blow waves'],
    ['A gloss between colours', 'tone and shine, back in 45 min'],
    ['Booking before the rush', 'December fills from the weekends'],
  ];
  const naughty = [
    ['Box dye before the party', 'then asking me to fix it on the 23rd'],
    ['Purple shampoo daily', 'that is how blonde turns lilac'],
    ['Pool, no rinse first', 'dry hair drinks the chlorine'],
    ['Straightener on max', 'with no protectant, again'],
    ['Washing it the next day', 'after a fresh colour'],
  ];
  const col = (title, items, mark, tone) => `<div>
      <div style="display:flex;align-items:center;gap:16px;padding-bottom:18px;border-bottom:4px solid ${tone}">
        ${mark}<span class="fr" style="font-size:66px;color:${tone}">${title}</span></div>
      ${items.map(([a, b]) => `<div style="padding:30px 0 26px;border-bottom:2px dashed rgba(18,16,14,.18)">
        <div style="font-size:32px;font-weight:800;letter-spacing:-.015em;color:${INK}">${esc(a)}</div>
        <div style="font-size:24px;font-weight:600;color:rgba(18,16,14,.6);margin-top:6px;line-height:1.3">${esc(b)}</div></div>`).join('')}
    </div>`;
  const tick = `<svg width="46" height="46" viewBox="0 0 46 46"><circle cx="23" cy="23" r="22" fill="${FIG}"/><path d="M12,24 l8,8 l15,-17" fill="none" stroke="${CREAM}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const cross = `<svg width="46" height="46" viewBox="0 0 46 46"><circle cx="23" cy="23" r="22" fill="${BERRY}"/><path d="M15,15 l16,16 M31,15 l-16,16" stroke="${CREAM}" stroke-width="5" stroke-linecap="round"/></svg>`;
  return page(
    `${base(FIG)} body{background:radial-gradient(ellipse at 50% 20%,#3E5442,${FIG} 55%,#1E2B21)}`,
    `${art(1080, 1350, `<g transform="translate(760 30)">${glints({ w: 300, h: 220, seed: 12, n: 7, size: [8, 22] })}</g>`)}
    <div class="eye"><i style="background:${GOLD}"></i><span class="lbl" style="color:${CLAY}">Hair by Sha · checked twice</span></div>
    <h1 class="fr" style="position:absolute;left:64px;top:124px;font-size:118px;z-index:5">Naughty <span style="color:${GOLD}">or nice?</span></h1>
    <p style="position:absolute;left:64px;top:252px;font-size:29px;font-weight:600;color:rgba(246,241,233,.86)">Your hair has a list too.</p>
    <div style="position:absolute;left:48px;right:48px;top:330px;height:860px;background:${CREAM};border-radius:20px;box-shadow:0 24px 60px rgba(0,0,0,.35);overflow:hidden">
      <div style="position:absolute;left:0;right:0;top:0;height:16px;background:repeating-linear-gradient(90deg,${BERRY} 0 40px,${CREAM} 40px 56px,${FIG} 56px 96px,${CREAM} 96px 112px)"></div>
      <div style="position:absolute;left:52px;right:52px;top:58px;display:grid;grid-template-columns:1fr 1fr;gap:48px">
        ${col('Nice', nice, tick, FIG)}${col('Naughty', naughty, cross, BERRY)}
      </div>
    </div>
    ${art(1080, 1350, bow(940, 330, 0.62))}
    <div class="cta" style="background:${GOLD};color:${INK}"><b>Which list are you on?</b><span>Hair by Sha</span></div>`,
  );
}

/* ======================================================= P2 advent calendar */
function advent() {
  // December 2026, Monday-first. Doors are the days Kairo has her open.
  const first = new Date(Date.UTC(2026, 11, 1));
  const lead = (first.getUTCDay() + 6) % 7; // Tuesday → 1 blank cell
  const cells = [];
  for (let i = 0; i < lead; i++) cells.push(null);
  for (let d = 1; d <= 25; d++) cells.push(d);
  const open = (d) => HOURS[new Date(Date.UTC(2026, 11, d)).getUTCDay()];
  const doors = cells.filter((d) => d && d < 25 && open(d)).length;
  const lastW = Math.max(...cells.filter((d) => d && d < 25 && open(d)));
  const cw = 132, ch = 172, gap = 12, gx = (1080 - (cw * 7 + gap * 6)) / 2, gy = 470;
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const cell = (d, i) => {
    const x = gx + (i % 7) * (cw + gap), y = gy + Math.floor(i / 7) * (ch + gap);
    if (!d) return '';
    if (d === 25)
      return `<div style="position:absolute;left:${x}px;top:${y}px;width:${cw * 2 + gap}px;height:${ch}px;border-radius:16px;background:${BERRY};display:flex;align-items:center;gap:16px;padding:0 20px">
        ${art(70, 70, `<path d="M35,2 L44,26 L69,26 L49,41 L56,66 L35,51 L14,66 L21,41 L1,26 L26,26 Z" fill="${GOLD}"/>`, 'position:relative')}
        <div><div class="num" style="font-size:52px;color:${CREAM}">25</div><div class="lbl" style="font-size:15px;color:${ROSE};margin-top:6px">Christmas</div></div></div>`;
    const h = open(d);
    const tag = d === lastW ? 'Last one' : d === 19 || d === 20 ? 'Last wknd' : '';
    if (!h)
      return `<div style="position:absolute;left:${x}px;top:${y}px;width:${cw}px;height:${ch}px;border-radius:16px;border:3px dashed rgba(246,241,233,.2);padding:14px 16px">
        <div class="num" style="font-size:40px;color:rgba(246,241,233,.32)">${d}</div><div style="font-size:16px;font-weight:700;color:rgba(246,241,233,.32);margin-top:66px">closed</div></div>`;
    return `<div style="position:absolute;left:${x}px;top:${y}px;width:${cw}px;height:${ch}px;border-radius:16px;background:linear-gradient(160deg,#E7C27C,${GOLD} 60%,#9C6E2C);color:${INK};padding:14px 16px;box-shadow:inset 0 0 0 3px rgba(255,255,255,.25),0 8px 0 rgba(0,0,0,.28)">
        <div class="num" style="font-size:46px">${d}</div>
        <div style="position:absolute;right:12px;top:14px;width:22px;height:22px;border-radius:50%;background:${INK};opacity:.85"></div>
        <div style="position:absolute;left:16px;bottom:14px;font-size:19px;font-weight:800">${h}</div>
        ${tag ? `<div style="position:absolute;left:-6px;right:-6px;top:-14px;text-align:center"><span style="background:${BERRY};color:${CREAM};font-size:14px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;padding:5px 9px;border-radius:999px">${tag}</span></div>` : ''}
      </div>`;
  };
  return {
    doors,
    html: page(
      `${base(INK)} body{background:radial-gradient(ellipse at 50% 0%,#2C2420,${INK} 60%)}`,
      `<div class="eye"><i style="background:${GOLD}"></i><span class="lbl" style="color:${GOLD}">Your December calendar</span></div>
      <h1 class="fr" style="position:absolute;left:64px;top:124px;font-size:124px;z-index:5">December, <span style="color:${GOLD}">decoded.</span></h1>
      <p style="position:absolute;left:64px;top:262px;width:880px;font-size:31px;font-weight:600;line-height:1.36;color:rgba(246,241,233,.88)">
        <b style="color:${GOLD}">${doors} doors</b> before Christmas. Each gold one is a day I’m in the chair, with its hours. Pick yours before someone else does.</p>
      ${days.map((d, i) => `<div class="lbl" style="position:absolute;left:${gx + i * (cw + gap)}px;width:${cw}px;top:${gy - 42}px;text-align:center;font-size:16px;color:rgba(246,241,233,.6)">${d}</div>`).join('')}
      ${cells.map(cell).join('')}
      <div class="cta" style="background:${GOLD};color:${INK}"><b>DM me your door</b><span>Live times in Kairo</span></div>`,
    ),
  };
}

/* ======================================================= P3 summer shades */
function shades() {
  const chips = [
    ['Butter blonde', SHADE.butter, 'Balayage / Lived-in Blonde', 'Creamy, soft, grows out gently'],
    ['Biscuit blonde', SHADE.biscuit, 'Partial Blonde (Foils)', 'Warm bronde, caramel lights'],
    ['Iced espresso', SHADE.espresso, 'Full Colour', 'Rich brunette, cool shine'],
    ['Digital copper', SHADE.copper, 'Full Colour', 'Apricot to ember, very bright'],
    ['White blonde', SHADE.white, 'Blonde Transformation + K18', 'The New Year’s Eve one'],
  ];
  const w = 300, sh = 228, lh = 172;
  const chip = ([n, ramp, s, note], i) => {
    const sv = svc(s);
    const row = i < 3 ? 0 : 1, colI = i < 3 ? i : i - 3;
    const x = 60 + colI * (w + 30), y = 322 + row * (sh + lh + 26);
    return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${sh + lh}px;background:#fff;border-radius:6px;box-shadow:0 16px 40px rgba(0,0,0,.28);overflow:hidden">
      <div style="position:absolute;left:0;top:0;width:${w}px;height:${sh}px;background:#140d09;overflow:hidden">${lock(w, sh, ramp, 500 + i * 7)}</div>
      <div style="position:absolute;left:20px;right:18px;top:${sh + 16}px;color:${INK}">
        <div style="font-size:15px;font-weight:800;letter-spacing:.22em;color:rgba(18,16,14,.45)">SUMMER 2026 · 0${i + 1}</div>
        <div style="font-size:31px;font-weight:800;letter-spacing:-.02em;margin-top:6px">${esc(n)}</div>
        <div style="font-size:19px;font-weight:600;color:rgba(18,16,14,.62);margin-top:4px">${esc(note)}</div>
        <div style="font-size:21px;font-weight:800;color:${BERRY};margin-top:10px">${esc(price(sv))}</div>
      </div></div>`;
  };
  const x6 = 60 + 2 * (w + 30), y6 = 322 + sh + lh + 26;
  return page(
    `${base(CREAM, INK)} body{background:#EFE6D6}`,
    `<div class="eye"><i style="background:${BERRY}"></i><span class="lbl" style="color:${BERRY}">The colour report · summer</span></div>
    <h1 class="fr" style="position:absolute;left:64px;top:124px;font-size:116px">Summer, in <span style="color:${BERRY}">five shades.</span></h1>
    <p style="position:absolute;left:64px;top:250px;font-size:27px;font-weight:600;color:rgba(18,16,14,.7)">This season’s trend list, with what each one actually costs in my chair.</p>
    ${chips.map(chip).join('')}
    <div style="position:absolute;left:${x6}px;top:${y6}px;width:${w}px;height:${sh + lh}px;border-radius:6px;background:${FIG};color:${CREAM};padding:34px 30px">
      ${art(w, sh + lh, glints({ w: w - 20, h: 160, seed: 44, n: 5, size: [8, 20] }))}
      <div class="fr" style="font-size:60px;line-height:1;margin-top:36px">Which one’s yours?</div>
      <div style="font-size:23px;font-weight:600;line-height:1.4;margin-top:22px;color:${CLAY}">Comment the name. I’ll tell you if it suits your skin.</div>
    </div>
    <div class="cta" style="background:${INK};color:${CREAM}"><b>Comment your shade</b><span style="color:${GOLD}">Hair by Sha</span></div>`,
  );
}


/* ===================================================== P4 Christmas promo */
function promo() {
  const promoCfg = BRAND.promotions.find((p) => p.id === 'christmas-bond-2026');
  if (!promoCfg) throw new Error('christmas-bond-2026 missing from brand.json promotions');
  const k18 = svc('K18 Treatment');
  const pkgs = BRAND.positioning.services.filter((s) => s.category === 'colour package');
  const from = Math.min(...pkgs.map((s) => s.price));
  // A drawn gift: box, lid, ribbon, bow, with a lock of hair spilling out.
  const box = `<defs><linearGradient id="bx" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient></defs>
    <g transform="translate(590 520)">
      <rect x="0" y="40" width="420" height="380" rx="16" fill="${FIG}"/>
      <rect x="0" y="40" width="420" height="380" rx="16" fill="url(#bx)"/>
      <rect x="-22" y="-24" width="464" height="90" rx="14" fill="#3E5442"/>
      <rect x="180" y="-24" width="60" height="444" fill="${GOLD}"/>
      <rect x="180" y="-24" width="60" height="444" fill="url(#bx)"/>
      ${bow(210, -30, 1.05, GOLD)}
    </g>
    <g transform="translate(560 250)">${glints({ w: 480, h: 220, seed: 77, n: 7, size: [10, 28] })}</g>`;
  return page(
    `${base(BERRY)} body{background:radial-gradient(ellipse at 70% 45%,#9A3540,${BERRY} 55%,#4E161D)}
     .tag{position:absolute;left:740px;top:770px;width:290px;height:182px;background:${CREAM};color:${INK};border-radius:14px 40px 40px 14px;transform:rotate(8deg);padding:22px 26px;box-shadow:0 16px 40px rgba(0,0,0,.35);z-index:6}
     .tag:before{content:'';position:absolute;right:24px;top:50%;width:20px;height:20px;margin-top:-10px;border-radius:50%;background:${BERRY}}`,
    `${art(1080, 1350, box)}
    <div class="tag"><div class="lbl" style="font-size:15px;color:${BERRY}">To: your hair</div>
      <div class="num" style="font-size:70px;margin-top:12px">K18</div>
      <div style="font-size:21px;font-weight:800;margin-top:10px">on me · $${k18.price} value</div></div>
    <div class="eye"><i style="background:${GOLD}"></i><span class="lbl" style="color:${ROSE}">The Christmas gift · December only</span></div>
    <h1 class="fr" style="position:absolute;left:64px;top:128px;font-size:128px;z-index:5">The <span style="color:${GOLD}">Christmas</span><br>Bond.</h1>
    <div style="position:absolute;left:64px;top:430px;width:470px;z-index:5">
      <p style="font-size:34px;font-weight:700;line-height:1.38">Book any colour package for December and your K18 treatment is on me.</p>
      <p style="font-size:26px;font-weight:600;line-height:1.45;margin-top:26px;color:rgba(246,241,233,.82)">K18 repairs the bonds colour and heat break, so the colour you wear to every party goes in on stronger hair.</p>
      <div style="margin-top:36px;display:flex;flex-direction:column;gap:14px;align-items:flex-start">
        <span style="padding:16px 24px;border-radius:999px;background:${CREAM};color:${INK};font-size:25px;font-weight:800">Colour packages from $${from}</span>
        <span style="padding:16px 24px;border-radius:999px;border:3px solid ${GOLD};font-size:25px;font-weight:800">Wed · Fri · Sat · Sun</span>
      </div>
    </div>
    <div style="position:absolute;left:64px;right:64px;top:1000px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px;z-index:5">
      ${[['1', 'DM me “Bond”'], ['2', 'Pick a December date'], ['3', 'K18 goes in, on me']]
        .map(([n, t]) => `<div style="background:rgba(18,16,14,.35);border-radius:18px;padding:18px 20px;display:flex;gap:14px;align-items:center">
          <span class="num" style="font-size:44px;color:${GOLD}">${n}</span><span style="font-size:23px;font-weight:800;line-height:1.2">${t}</span></div>`)
        .join('')}
    </div>
    <div style="position:absolute;left:64px;right:64px;top:1150px;font-size:19px;font-weight:600;color:rgba(246,241,233,.62)">${esc(promoCfg.terms)}</div>
    <div class="cta" style="background:${GOLD};color:${INK}"><b>DM me to claim yours</b><span>Hair by Sha</span></div>`,
  );
}

/* ================================================= C1 Your 2026 Hair Wrapped */
const WR = 6;
const wdots = (k, c) =>
  `<div style="position:absolute;left:64px;right:64px;top:54px;display:flex;gap:10px;z-index:20">${Array.from({ length: WR }, (_, i) => `<i style="flex:1;height:7px;border-radius:7px;background:${c};opacity:${i <= k ? 1 : 0.3}"></i>`).join('')}</div>`;
const wtag = (c) => `<div class="lbl" style="position:absolute;left:64px;top:84px;font-size:18px;color:${c};z-index:20">Hair Wrapped · 2026</div>`;
const wcss = (bg, fg) => `${base(bg, fg)} .big{font-family:'Inter';font-weight:900;letter-spacing:-.06em;line-height:.82}`;

function wrapped(k) {
  const bal = svc('Balayage / Lived-in Blonde'), gloss = svc('Toner & Gloss'), full = svc('Full Colour');
  const blob = (x, y, r, c, o = 1) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${r}px;height:${r}px;border-radius:50%;background:${c};opacity:${o}"></div>`;
  const S = [
    () =>
      page(
        wcss(VIOLET, CREAM),
        `${blob(-220, 720, 900, '#E7C27C')}${blob(560, -260, 760, BERRY)}${blob(640, 820, 380, FIG)}
        <div style="position:absolute;left:-60px;right:-60px;top:640px;height:120px;background:${CREAM};transform:rotate(-8deg);display:flex;align-items:center;overflow:hidden">
          <div class="big" style="font-size:86px;color:${VIOLET};white-space:nowrap;letter-spacing:-.04em">YOUR YEAR IN HAIR · YOUR YEAR IN HAIR · YOUR YEAR IN HAIR ·</div></div>
        ${wdots(0, CREAM)}${wtag(CREAM)}
        <div style="position:absolute;left:64px;top:170px;z-index:5">
          <div class="big" style="font-size:210px;color:${CREAM}">Your</div>
          <div class="big" style="font-size:210px;color:#E7C27C">2026</div>
        </div>
        <div style="position:absolute;left:64px;top:840px;z-index:5">
          <div class="big" style="font-size:180px;color:${INK}">Hair</div>
          <div class="big" style="font-size:180px;color:${CREAM}">Wrapped</div>
          <div style="font-size:30px;font-weight:700;color:${INK};margin-top:26px">Swipe for your year. Probably.</div>
        </div>`,
      ),
    () =>
      page(
        wcss('#E7C27C', INK),
        `${blob(560, 760, 760, BERRY, 0.9)}${blob(-200, -200, 520, CREAM, 0.5)}
        ${wdots(1, INK)}${wtag(INK)}
        <div style="position:absolute;left:64px;top:190px;width:900px;font-size:44px;font-weight:800;letter-spacing:-.02em;line-height:1.15">You spent</div>
        <div class="big" style="position:absolute;left:52px;top:260px;font-size:300px">9,125</div>
        <div style="position:absolute;left:64px;top:568px;width:860px;font-size:44px;font-weight:800;letter-spacing:-.02em;line-height:1.15">minutes with a straightener this year.</div>
        <div style="position:absolute;left:64px;top:780px;width:520px;font-size:30px;font-weight:600;line-height:1.4">Twenty-five minutes a day is six whole days of heat. Give or take.</div>
        <div style="position:absolute;left:64px;right:64px;top:960px;background:${INK};color:${CREAM};border-radius:26px;padding:36px 40px">
          <div class="lbl" style="font-size:17px;color:${GOLD}">The fix</div>
          <div style="font-size:36px;font-weight:800;line-height:1.25;margin-top:12px">Heat protectant, every time. Not just on big nights.</div></div>`,
      ),
    () =>
      page(
        wcss(FIG, CREAM),
        `<div style="position:absolute;right:0;top:0;width:430px;height:1350px;background:#140d09;overflow:hidden">${lock(430, 1350, SHADE.butter, 611)}</div>
        ${art(1080, 1350, glints({ w: 420, h: 1100, seed: 61, n: 7, size: [10, 26] }), 'left:640px')}
        ${wdots(2, CREAM)}${wtag(CREAM)}
        <div style="position:absolute;left:64px;top:190px;width:560px">
          <div style="font-size:40px;font-weight:800;color:${CLAY}">Your top colour</div>
          <div class="big" style="font-size:150px;margin-top:26px;color:#F2DDA6">Butter</div>
          <div class="big" style="font-size:150px;color:#F2DDA6">blonde.</div>
          <div style="font-size:30px;font-weight:600;line-height:1.4;margin-top:40px">Number one on this summer’s trend list. Creamy, soft, and it grows out without a line.</div>
          <div class="lbl" style="font-size:17px;color:${CLAY};margin-top:56px">Runners-up</div>
          <div style="font-size:34px;font-weight:800;line-height:1.5;margin-top:12px">2. Biscuit blonde<br>3. Iced espresso<br>4. Digital copper</div>
        </div>`,
      ),
    () =>
      page(
        wcss(ROSE, INK),
        `${blob(-160, 860, 640, '#E7C27C', 0.8)}${blob(700, -160, 500, VIOLET, 0.35)}
        ${wdots(3, INK)}${wtag(INK)}
        <div style="position:absolute;left:64px;top:190px;font-size:40px;font-weight:800">Your top style, on repeat</div>
        <div class="big" style="position:absolute;left:58px;top:270px;font-size:200px;color:${BERRY}">The messy</div>
        <div class="big" style="position:absolute;left:58px;top:430px;font-size:200px;color:${BERRY}">bun.</div>
        <div style="position:absolute;left:64px;top:690px;width:600px;font-size:31px;font-weight:600;line-height:1.4">Same spot, same elastic, all year. That is where the breakage lives.</div>
        <div style="position:absolute;left:64px;top:900px;right:64px;background:${INK};color:${CREAM};border-radius:26px;padding:36px 40px">
          <div class="lbl" style="font-size:17px;color:${GOLD}">The fix</div>
          <div style="font-size:36px;font-weight:800;line-height:1.25;margin-top:12px">A claw clip, and move it around. No crease, no snapped ends at the same place.</div></div>`,
      ),
    () => {
      const eras = [
        ['The low-maintenance era', 'Balayage, every 10–14 weeks', price(bal), '#E7C27C'],
        ['The glossy era', 'Toner & gloss, between colours', price(gloss), ROSE],
        ['The brunette era', 'Full colour, rich and shiny', price(full), CLAY],
      ];
      return page(
        wcss(INK, CREAM),
        `${blob(620, -240, 700, VIOLET, 0.55)}
        ${wdots(4, CREAM)}${wtag(CREAM)}
        <div style="position:absolute;left:64px;top:190px;font-size:40px;font-weight:800;color:${CLAY}">Your 2027 era is…</div>
        <div class="big" style="position:absolute;left:58px;top:262px;font-size:156px">Pick one.</div>
        ${eras
          .map(
            ([t, d, p, c], i) => `<div style="position:absolute;left:64px;right:64px;top:${470 + i * 250}px;height:224px;border-radius:30px;background:${c};color:${INK};padding:34px 40px;transform:rotate(${[-1.5, 1, -0.6][i]}deg)">
            <div class="big" style="font-size:66px">${esc(t)}</div>
            <div style="font-size:28px;font-weight:700;margin-top:16px;color:rgba(18,16,14,.75)">${esc(d)}</div>
            <div class="num" style="position:absolute;right:40px;bottom:34px;font-size:54px">${esc(p)}</div></div>`,
          )
          .join('')}`,
      );
    },
    () =>
      page(
        wcss(GOLD, INK),
        `${blob(-240, -240, 760, '#E7C27C', 0.7)}${blob(620, 820, 700, BERRY, 0.92)}
        ${wdots(5, INK)}${wtag(INK)}
        <div class="big" style="position:absolute;left:58px;top:200px;font-size:170px">Start</div>
        <div class="big" style="position:absolute;left:58px;top:340px;font-size:170px">the era</div>
        <div class="big" style="position:absolute;left:58px;top:480px;font-size:170px;color:${CREAM}">early.</div>
        <div style="position:absolute;left:64px;top:700px;width:560px;font-size:32px;font-weight:700;line-height:1.4">The last weekend before Christmas is Saturday 19 and Sunday 20 December. The weekends go first.</div>
        <div style="position:absolute;left:64px;top:950px;display:flex;gap:16px">
          <div style="background:${INK};color:${CREAM};border-radius:22px;padding:26px 30px"><div class="lbl" style="font-size:15px;color:${GOLD}">Saturday</div><div class="num" style="font-size:66px;margin-top:10px">9–5</div></div>
          <div style="background:${INK};color:${CREAM};border-radius:22px;padding:26px 30px"><div class="lbl" style="font-size:15px;color:${GOLD}">Sunday</div><div class="num" style="font-size:66px;margin-top:10px">11–4</div></div>
        </div>
        <div style="position:absolute;left:64px;bottom:70px;background:${INK};color:${CREAM};border-radius:999px;padding:24px 40px;font-size:36px;font-weight:800">DM me to book →</div>`,
      ),
  ];
  return S[k]();
}

/* ================================================ C2 Christmas at the beach */
const BEACH = 5;
const bdots = (k, c) =>
  `<div style="position:absolute;right:64px;top:84px;display:flex;gap:10px;z-index:20">${Array.from({ length: BEACH }, (_, i) => `<i style="width:${i === k ? 44 : 14}px;height:14px;border-radius:14px;background:${c};opacity:${i <= k ? 1 : 0.35}"></i>`).join('')}</div>`;
const stripes = (a, b) => `repeating-linear-gradient(90deg,${a} 0 90px,${b} 90px 180px)`;

function beach(k) {
  const gloss = svc('Toner & Gloss');
  const tip = ({ bg, acc, n, kicker, title, body, ramp, seed, over }) =>
    page(
      `${base(bg)}`,
      `<div style="position:absolute;right:0;top:0;width:440px;height:1222px;background:#140d09;overflow:hidden">${lock(440, 1222, ramp, seed)}${over || ''}</div>
      ${bdots(k, acc)}
      <div class="lbl" style="position:absolute;left:64px;top:84px;color:${acc}">${esc(kicker)}</div>
      <div class="num" style="position:absolute;left:52px;top:150px;font-size:260px;color:transparent;-webkit-text-stroke:4px ${acc}">0${n}</div>
      <div style="position:absolute;left:64px;top:440px;width:520px">
        <h2 class="fr" style="font-size:118px">${title}</h2>
        <p style="font-size:33px;font-weight:600;line-height:1.42;margin-top:34px;opacity:.92">${esc(body)}</p>
      </div>
      <div class="cta" style="background:${acc};color:${INK}"><b>Save it for the holidays</b><span>${k + 1} / ${BEACH}</span></div>`,
    );
  const water = `<svg width="440" height="1222" viewBox="0 0 440 1222" style="position:absolute;left:0;top:0">${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M-20,${760 + i * 70} q55,-26 110,0 t110,0 t110,0 t110,0 t110,0" fill="none" stroke="#9FD6DB" stroke-width="6" opacity="${0.75 - i * 0.1}"/>`).join('')}<rect x="0" y="760" width="440" height="462" fill="#2E6B73" opacity=".35"/></svg>`;
  const sand = `<svg width="440" height="1222" viewBox="0 0 440 1222" style="position:absolute;left:0;top:0"><path d="M0,980 C120,940 300,1010 440,960 L440,1222 L0,1222 Z" fill="#E9CFA0" opacity=".92"/>${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 97) % 440}" cy="${1000 + ((i * 53) % 200)}" r="${2 + (i % 3)}" fill="#B89464"/>`).join('')}</svg>`;
  const sun = `<svg width="440" height="1222" viewBox="0 0 440 1222" style="position:absolute;left:0;top:0"><circle cx="330" cy="150" r="96" fill="#FFD27A"/>${Array.from({ length: 14 }, (_, i) => `<rect x="326" y="10" width="8" height="34" rx="4" fill="#FFD27A" transform="rotate(${i * (360 / 14)} 330 150)"/>`).join('')}<rect x="0" y="0" width="440" height="1222" fill="#FFB347" opacity=".14"/></svg>`;
  const S = [
    () =>
      page(
        `${base(SEA)} body{background:${SEA}}`,
        `<div style="position:absolute;left:0;right:0;top:0;height:420px;background:${stripes('#F2C9BC', CREAM)};transform:skewY(-4deg);transform-origin:0 0"></div>
        <div style="position:absolute;left:0;right:0;top:330px;height:120px;background:${stripes(BERRY, CREAM)};transform:skewY(-4deg);transform-origin:0 0;opacity:.9"></div>
        ${art(1080, 1350, `<g transform="translate(760 120)">${drop({ w: 150, c1: '#BFE8EC', c2: '#2E6B73' })}</g>`)}
        ${bdots(0, CREAM)}
        <div style="position:absolute;left:64px;top:560px;right:64px">
          <div class="lbl" style="color:#BFE8EC">An Australian Christmas</div>
          <h1 class="fr" style="font-size:132px;margin-top:24px">Chlorine. Salt. <span style="color:#FFD27A">Sun.</span></h1>
          <p style="font-size:35px;font-weight:600;line-height:1.4;margin-top:34px;max-width:24ch">Three ways your colour fades over the holidays, and the one-minute fix for each.</p>
        </div>
        <div class="cta" style="background:#FFD27A;color:${INK}"><b>Swipe for the survival kit →</b><span>1 / ${BEACH}</span></div>`,
      ),
    () => tip({ bg: '#1F4A50', acc: '#9FD6DB', n: 1, kicker: 'The pool', title: 'Wet it <em style="font-style:normal;color:#9FD6DB">first.</em>', body: 'Dry hair soaks up the first water it meets. Rinse with tap water before you dive in, and it drinks far less chlorine.', ramp: HAIR.blonde, seed: 701, over: water }),
    () => tip({ bg: '#6E4A2A', acc: '#E9CFA0', n: 2, kicker: 'The beach', title: 'Leave-in, <em style="font-style:normal;color:#E9CFA0">then salt.</em>', body: 'A leave-in conditioner is a barrier against salt and wind. Rinse the salt out the same day, not the next morning.', ramp: HAIR.honey, seed: 702, over: sand }),
    () => tip({ bg: BERRY, acc: '#FFD27A', n: 3, kicker: 'The sun', title: 'Hat, not <em style="font-style:normal;color:#FFD27A">hairspray.</em>', body: 'UV breaks colour down and pushes blonde brassy. A hat at lunch does more than any product in the bag.', ramp: SHADE.copper, seed: 703, over: sun }),
    () =>
      page(
        `${base(CREAM, INK)}`,
        `<div style="position:absolute;right:0;top:0;width:440px;height:1222px;background:#15100d;overflow:hidden">
          <div style="position:absolute;inset:0 0 50% 0;filter:saturate(.5) brightness(.8)">${lock(440, 611, HAIR.brassy, 704, { sheen: 0 })}</div>
          <div style="position:absolute;inset:50% 0 0 0">${lock(440, 611, SHADE.butter, 705, { sheen: 0.95 })}</div>
          <div style="position:absolute;left:0;right:0;top:596px;height:30px;background:${GOLD}"></div>
          <div class="lbl" style="position:absolute;left:22px;top:540px;color:${CREAM};font-size:16px">January</div>
          <div class="lbl" style="position:absolute;left:22px;top:640px;color:${INK};background:${CREAM};padding:6px 10px;border-radius:999px;font-size:16px">After a gloss</div>
          ${art(440, 1222, `<g transform="translate(300 470)">${drop({ w: 100, c1: '#E4D9F2', c2: '#5B4A86' })}</g>`)}
        </div>
        ${bdots(4, BERRY)}
        <div class="lbl" style="position:absolute;left:64px;top:84px;color:${BERRY}">And when you’re back</div>
        <div style="position:absolute;left:64px;top:170px;width:540px">
          <h2 class="fr" style="font-size:118px">Brassy by <span style="color:${BERRY}">January?</span></h2>
          <p style="font-size:33px;font-weight:600;line-height:1.42;margin-top:34px;color:rgba(18,16,14,.82)">A toner and gloss puts the tone and the shine back in ${gloss.minutes} minutes. Before you go, or the week you get home.</p>
          <div class="num" style="font-size:140px;color:${BERRY};margin-top:40px">$${gloss.price}</div>
          <div style="margin-top:34px;display:flex;flex-wrap:wrap;gap:12px">${['Wed 11–6', 'Fri 11–7', 'Sat 9–5', 'Sun 11–4'].map((t) => `<span style="padding:14px 22px;border-radius:999px;border:3px solid ${FIG};font-size:24px;font-weight:800">${t}</span>`).join('')}</div>
        </div>
        <div class="cta" style="background:${BERRY};color:${CREAM}"><b>DM me for a gloss</b><span>5 / ${BEACH}</span></div>`,
      ),
  ];
  return S[k]();
}

const ad = advent();
export const DOORS = ad.doors;
const CARDS = [
  { file: 'xm-p1-naughty-nice.png', html: naughtyNice },
  { file: 'xm-p2-december.png', html: () => ad.html },
  { file: 'xm-p3-summer-shades.png', html: shades },
  { file: 'xm-p4-christmas-bond.png', html: promo },
  ...Array.from({ length: WR }, (_, k) => ({ file: `xm-c1-${k + 1}.png`, html: () => wrapped(k) })),
  ...Array.from({ length: BEACH }, (_, k) => ({ file: `xm-c2-${k + 1}.png`, html: () => beach(k) })),
];

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const ONLY = process.argv[2];
  mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: chromiumPath() });
  const scratch = join(PHOTOS, '.xm-card.html');
  for (const c of CARDS.filter((c) => !ONLY || c.file.includes(ONLY))) {
    writeFileSync(scratch, c.html());
    const pg = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
    await pg.goto(`file://${scratch}`, { waitUntil: 'load' });
    await pg.evaluate(() => document.fonts.ready);
    writeFileSync(join(OUT, c.file), await pg.screenshot({ type: 'png' }));
    console.log('  ' + c.file);
    await pg.close();
  }
  await browser.close();
  rmSync(scratch, { force: true });
  console.log(`  advent doors before Christmas: ${DOORS}`);
}
