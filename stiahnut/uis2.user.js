// ==UserScript==
// @name         UIS 2
// @namespace    https://github.com/gavostar/uis2
// @version      1.3.0
// @description  Prehľadný vzhľad pre UIS Ekonomickej univerzity v Bratislave. Neoficiálne, zadarmo.
// @author       double_g.__
// @homepageURL  https://github.com/gavostar/uis2
// @icon         data:image/png;base64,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
// @match        https://is.euba.sk/auth/*
// @match        https://is.euba.sk/
// @match        https://is.euba.sk/?*
// @match        https://is.euba.sk/system/login.pl*
// @run-at       document-start
// @inject-into  content
// @grant        none
// @updateURL    https://raw.githubusercontent.com/gavostar/uis2/main/stiahnut/uis2.meta.js
// @downloadURL  https://raw.githubusercontent.com/gavostar/uis2/main/stiahnut/uis2.user.js
// ==/UserScript==

(function boot() {
'use strict';
const UIS2_VERSION = '1.3.0';
globalThis.UIS2_BOOT = `(${boot})()`;
const CSS = `
/* UIS2 – vzhľad podľa AiS2. Všetko platí len pod triedou .po-on. */
html.po-loading { background: linear-gradient(#0069cb 56px, #f0f0f0 56px); }
html.po-loading.po-frame { background: #fff; }
html.po-loading body { opacity: 0; }

html.po-on {
  --blue: #0069cb;
  --blue-d: #0054a4;
  --red: #e5392f;
  --green: #2e7d32;
  --ink: #26282c;
  --muted: #63676e;
  --line: #dcdee2;
  --soft: #f2f3f5;
  --top: 56px;
  --side: 236px;
  background: #f0f0f0;
}
html.po-on body {
  margin: 0; background: #f0f0f0; color: var(--ink);
  font: 15px/1.5 Roboto, "Helvetica Neue", Arial, sans-serif;
}

/* Pôvodný rám preč */
html.po-on #header, html.po-on .wholepage > nav, html.po-on #menu-popup,
html.po-on #automatic-go-to-container { display: none !important; }
html.po-on .wholepage { margin: 0; padding: 0; width: auto; max-width: none; min-width: 0; }
html.po-on #stranka { display: block; margin: 0; padding: 24px; box-sizing: border-box; }
html.po-on:not(.po-embed) #stranka { padding: calc(var(--top) + 24px) 28px 48px calc(var(--side) + 28px); }
html.po-lock { overflow: hidden; }

/* ---------- hlavička ---------- */
.po-top, .po-nav, .po-view, .po-pagehead, .po-layer, .po-crumbs { box-sizing: border-box; font-family: Roboto, "Helvetica Neue", Arial, sans-serif; }
:is(.po-top, .po-nav, .po-view, .po-pagehead, .po-layer) * { box-sizing: border-box; }
.po-top {
  position: fixed; inset: 0 0 auto; height: var(--top); z-index: 900; display: flex; align-items: center; gap: 12px;
  padding: 0 14px; background: var(--blue); color: #fff; box-shadow: 0 2px 6px rgb(0 0 0 / .25);
}
.po-top a { color: #fff; text-decoration: none; }
.po-logo { font-size: 21px; font-weight: 800; letter-spacing: .02em; }
.po-logo small { margin-left: 6px; font-size: 12px; font-weight: 500; opacity: .85; }
.po-user { display: flex; align-items: center; gap: 9px; font-size: 14px; font-weight: 600; }
.po-user img { width: 34px; height: 34px; border-radius: 50%; object-fit: cover; object-position: top; background: #fff; }
.po-top .po-iconbtn { color: #fff; }
.po-top .po-burger { display: none; }

.po-i { width: 20px; height: 20px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.po-i-dots { stroke-width: 3.6; }

/* ---------- ľavé menu ---------- */
.po-nav { position: fixed; top: var(--top); bottom: 0; left: 0; width: var(--side); z-index: 800; overflow-y: auto; padding: 10px 0 24px; background: #f7f7f7; border-right: 1px solid var(--line); }
.po-nav h2 { margin: 16px 16px 4px; font-size: 12px; font-weight: 700; color: var(--muted); }
.po-nav a { display: flex; align-items: center; gap: 13px; min-height: 40px; padding: 6px 14px 6px 13px; border-left: 4px solid transparent; color: #44474c; font-size: 14.5px; text-decoration: none; }
.po-nav a:hover { background: #ebecee; }
.po-nav a.po-active { background: #dbe8f6; border-left-color: var(--blue); color: #003f7c; font-weight: 600; }
.po-shade { display: none; }

/* ---------- obsah ---------- */
.po-pagehead, .po-view { max-width: 1120px; margin: 0 auto; }
.po-pagehead { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 16px; }
.po-pagehead h1 { margin: 0; font-size: 26px; font-weight: 700; color: var(--ink); text-wrap: balance; }
html.po-has-view:not(.po-original) #stranka main { display: none; }
html.po-original .po-view { display: none; }

.po-view { color: var(--ink); font-size: 15px; line-height: 1.5; }
.po-view :is(h2, h3, p, ul) { margin: 0; padding: 0; background: none; border: 0; }
.po-view a, .po-crumbs a { color: var(--blue-d); text-decoration: none; }
.po-view a:hover { text-decoration: underline; }
.po-muted { color: var(--muted); font-size: 13.5px; }
.po-empty { padding: 6px 0; color: var(--muted); }
.po-view > .po-muted { margin-top: 18px; }
.po-crumbs { display: flex; gap: 16px; margin: 0 0 12px; font-size: 14px; }

.po-panel, .po-study, .po-grade, .po-subject, .po-day-items, .po-tile, .po-week > section {
  background: #fff; border: 1px solid var(--line); border-radius: 10px; box-shadow: 0 1px 3px rgb(0 0 0 / .1);
}
.po-panel { margin-bottom: 16px; }
.po-panel summary { display: flex; align-items: center; gap: 10px; padding: 14px 18px; cursor: pointer; font-size: 16px; font-weight: 600; list-style: none; }
.po-panel summary::-webkit-details-marker { display: none; }
.po-panel summary > span:first-child { flex: 1; }
.po-panel[open] .po-i-down { transform: rotate(180deg); }
.po-panel-body { padding: 0 18px 16px; }
.po-count { min-width: 24px; padding: 1px 7px; border-radius: 12px; background: var(--red); color: #fff; font-size: 12px; font-weight: 700; text-align: center; }
.po-two { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr)); gap: 16px; align-items: start; }
.po-more { display: inline-block; margin-top: 12px; font-weight: 600; }

.po-alert { margin-bottom: 16px; padding: 13px 18px; border-radius: 10px; background: #ffa600; color: #2b2000; }
.po-alert a { color: inherit; text-decoration: underline; }
.po-alert.po-info { background: #dcebfb; color: #003f7c; }
.po-alert.po-error { background: #fbdedb; color: #7a1510; }

/* domov */
.po-next { list-style: none; }
.po-next li { display: flex; align-items: center; gap: 12px; padding: 9px 0; border-top: 1px solid #ececef; }
.po-next li:first-child { border-top: 0; }
.po-next li > div { flex: 1; min-width: 0; }
.po-next a { font-weight: 600; }
.po-study { margin-bottom: 16px; padding: 12px; }
.po-study header { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 52px; padding: 6px 10px 6px 18px; border-radius: 8px; background: var(--blue); color: #fff; }
.po-study header h2 { font-size: 16.5px; font-weight: 600; color: #fff; }
.po-quick { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 10px; margin-top: 12px; }
.po-quick a { display: flex; align-items: center; gap: 11px; padding: 13px 14px; border: 1px solid var(--line); border-radius: 8px; font-weight: 600; }
.po-quick a:hover { background: #eef5fc; text-decoration: none; }
.po-all { columns: 3 230px; column-gap: 28px; }
.po-all section { break-inside: avoid; margin-bottom: 18px; }
.po-all h3 { font-size: 14px; }
.po-all ul { list-style: none; }
.po-all li { margin: 0; padding: 2px 0; }

/* ovládanie */
.po-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 38px; padding: 0 15px; border: 1px solid #c9ccd2; border-radius: 6px; background: #fff; color: var(--ink); font: 600 14px/1.2 Roboto, Arial, sans-serif; white-space: nowrap; cursor: pointer; }
.po-btn .po-i { width: 17px; height: 17px; stroke-width: 2.6; color: var(--blue); }
.po-btn-main { background: var(--blue); border-color: var(--blue); color: #fff; }
.po-btn-main.po-btn-danger { background: #c62820; border-color: #c62820; }
.po-btn:disabled { opacity: .6; cursor: progress; }
.po-btn-in { color: var(--green); }
.po-btn-in .po-i { color: var(--green); }
.po-btn-off { border-color: transparent; background: var(--soft); color: var(--muted); }
.po-static { cursor: default; }
.po-iconbtn { display: inline-grid; place-items: center; width: 40px; height: 40px; flex: none; padding: 0; border: 0; border-radius: 50%; background: transparent; color: #4a4d52; cursor: pointer; }
.po-red { background: var(--red); color: #fff; }
.po-menuwrap { position: relative; flex: none; }
.po-menu { position: absolute; top: calc(100% + 4px); right: 0; z-index: 50; min-width: 230px; padding: 6px 0; border-radius: 6px; background: #fff; box-shadow: 0 4px 18px rgb(0 0 0 / .28); }
.po-menu[hidden] { display: none; }
.po-menuwrap .po-menu > :is(a, button) { display: block; width: 100%; padding: 10px 16px; border: 0; background: none; color: var(--ink); font: 400 14.5px/1.35 Roboto, Arial, sans-serif; text-align: left; text-decoration: none; cursor: pointer; }
/* Stavy tlačidiel. UIS má globálne pravidlá button:hover / :focus / :active s bielym textom a modrým
   pozadím. Farby preto určujeme v každom stave sami, cez premenné, aby text ostal vždy čitateľný. */
.po-btn { --c: var(--ink); --bg: #fff; --bd: #c9ccd2; --bg-h: #eef5fc; --bd-h: var(--blue); }
.po-btn-in { --c: var(--green); }
.po-btn-off { --c: var(--muted); --bg: var(--soft); --bd: transparent; }
.po-btn-main { --c: #fff; --bg: var(--blue); --bd: var(--blue); --bg-h: var(--blue-d); --bd-h: var(--blue-d); }
.po-btn-main.po-btn-danger { --bg: #c62820; --bd: #c62820; --bg-h: #a31f18; --bd-h: #a31f18; }
.po-static { --bg-h: var(--bg); --bd-h: var(--bd); }
.po-chip { --c: var(--ink); --bg: #fff; --bd: #b9bdc4; --bg-h: #eef0fb; --bd-h: #3f51b5; }
.po-chip[aria-pressed="true"] { --c: #fff; --bg: #3f51b5; --bd: #3f51b5; --bg-h: #34449c; --bd-h: #34449c; }
.po-iconbtn { --c: #4a4d52; --bg: transparent; --bd: transparent; --bg-h: rgb(127 127 127 / .2); --bd-h: transparent; }
:is(.po-top, .po-dialog-head) .po-iconbtn { --c: #fff; --bg-h: rgb(255 255 255 / .2); }
.po-iconbtn.po-red { --c: #fff; --bg: var(--red); --bg-h: #c62820; }
.po-menuwrap .po-menu > :is(a, button) { --c: var(--ink); --bg: transparent; --bd: transparent; --bg-h: #eef1f5; --bd-h: transparent; }
.po-menuwrap .po-menu > .po-current { --c: var(--blue-d); }
html.po-on :is(.po-btn, .po-chip, .po-iconbtn, .po-menu > :is(a, button)), html.po-on :is(.po-btn, .po-chip, .po-iconbtn, .po-menu > :is(a, button)):is(:focus, :disabled) { background: var(--bg); border-color: var(--bd); color: var(--c); box-shadow: none; text-shadow: none; }
html.po-on :is(.po-btn, .po-chip, .po-iconbtn, .po-menu > :is(a, button)):active { background: var(--bg-h); border-color: var(--bd-h); color: var(--c); }
@media (hover: hover) { html.po-on :is(.po-btn, .po-chip, .po-iconbtn, .po-menu > :is(a, button)):hover { background: var(--bg-h); border-color: var(--bd-h); color: var(--c); } }
@media (hover: none) { html.po-on :is(.po-btn, .po-chip, .po-iconbtn, .po-menu > :is(a, button)):hover:not(:active) { background: var(--bg); border-color: var(--bd); color: var(--c); } }
html.po-on :is(.po-top, .po-nav, .po-view, .po-pagehead, .po-layer) :is(a, button, select, input, summary):focus-visible { outline: 2px solid var(--blue); outline-offset: 2px; }
html.po-on .po-top > :is(a, button):focus-visible, html.po-on :is(.po-top, .po-dialog-head) .po-iconbtn:focus-visible { outline-color: #fff; }

.po-view :is(select, input) { height: 38px; max-width: 100%; margin: 0; padding: 0 10px; border: 1px solid #b9bdc4; border-radius: 6px; background: #fff; color: var(--ink); font: 14.5px Roboto, Arial, sans-serif; }
.po-picker, .po-toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-bottom: 18px; }
.po-grow { flex: 1; }
.po-chip { display: inline-flex; align-items: center; gap: 7px; min-height: 36px; padding: 0 15px; border: 1px solid #b9bdc4; border-radius: 18px; background: #fff; color: var(--ink); font: 600 13.5px Roboto, Arial, sans-serif; cursor: pointer; }
.po-chip .po-i { display: none; width: 15px; height: 15px; stroke-width: 3; }
.po-chip[aria-pressed="true"] { background: #3f51b5; border-color: #3f51b5; color: #fff; }
.po-chip[aria-pressed="true"] .po-i { display: block; }
.po-links { display: flex; flex-wrap: wrap; gap: 8px 22px; margin-top: 22px !important; font-size: 14px; }

/* skúšky */
.po-day { display: grid; grid-template-columns: 128px minmax(0, 1fr); gap: 16px; margin-bottom: 14px; }
.po-day > h2 { padding-top: 16px; font-size: 15px; font-weight: 600; font-variant-numeric: tabular-nums; }
.po-day > h2 small { display: block; color: var(--muted); font-size: 13px; font-weight: 400; }
.po-exam { display: grid; grid-template-columns: auto minmax(0, 1fr) auto 138px 40px; align-items: center; gap: 14px; padding: 13px 10px 13px 16px; }
.po-exam + .po-exam { border-top: 1px solid #ececef; }
.po-exam h3 { font-size: 15px; font-weight: 600; line-height: 1.35; }
.po-view .po-exam h3 a { color: var(--ink); }
.po-exam p { font-size: 13.5px; }
.po-time { padding: 2px 8px; border-radius: 5px; background: #17181a; color: #fff; font-size: 13px; font-weight: 700; font-variant-numeric: tabular-nums; }
.po-mine .po-time { background: var(--green); }
.po-seats { color: var(--green); font-size: 14px; font-weight: 600; font-variant-numeric: tabular-nums; }
.po-seats.po-full { color: #c62820; }

/* predmety */
.po-section { display: flex; justify-content: space-between; margin: 24px 0 10px !important; font-size: 17px; font-weight: 700; }
.po-section small { color: var(--muted); font-size: 14px; font-weight: 500; }
.po-subject { display: grid; grid-template-columns: minmax(0, 1fr) auto 40px; align-items: center; gap: 14px; margin-bottom: 10px; padding: 13px 10px 13px 18px; }
.po-subject h3 { font-size: 15.5px; font-weight: 600; }
.po-badges { display: flex; flex-wrap: wrap; gap: 6px; }
.po-badge { padding: 3px 9px; border-radius: 6px; background: #666c75; color: #fff; font-size: 12.5px; font-weight: 700; white-space: nowrap; }
.po-badge.po-soft { background: #e9ebee; color: #484c53; font-weight: 500; }
.po-badge.po-result { background: var(--green); }
.po-tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; }
.po-tile { display: flex; flex-direction: column; padding: 13px 18px; }
.po-tile strong { font-size: 25px; line-height: 1.25; font-variant-numeric: tabular-nums; }
.po-tile span { color: var(--muted); font-size: 13.5px; }
section + .po-panel { margin-top: 24px; }

/* hodnotenie */
.po-grade { margin-bottom: 14px; padding: 15px 20px; }
.po-grade h3 { margin-bottom: 6px; font-size: 16.5px; font-weight: 700; }
.po-grade h3 small { color: var(--muted); font-size: 14.5px; font-weight: 500; }
.po-table { width: 100%; border-collapse: collapse; font-size: 14.5px; }
.po-table td { padding: 7px 4px; border: 0; border-top: 1px solid #ececef; background: none; }
.po-table tr:first-child td { border-top: 0; }
.po-table td:last-child { text-align: right; font-weight: 600; font-variant-numeric: tabular-nums; }
.po-view .po-table tfoot td { border-top: 1px solid #8a8e95; font-weight: 700; }

/* rozvrh */
.po-week { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 12px; align-items: start; }
.po-week > section { padding: 12px; }
.po-week h2 { margin-bottom: 8px; font-size: 16px; font-weight: 700; }
.po-week .po-today { border-color: var(--blue); box-shadow: 0 0 0 1px var(--blue); }
.po-lesson { margin-bottom: 8px; padding: 9px 12px; border-radius: 7px; background: #e6f3fa; }
.po-lesson.po-lecture { background: #dff3dc; }
.po-lesson h3 { font-size: 14.5px; font-weight: 600; line-height: 1.35; }
.po-view .po-lesson h3 a { color: var(--ink); }
.po-lesson p { font-size: 13.5px; }
.po-lesson small { color: #4d5157; font-size: 12.5px; }

/* načítavanie */
.po-bar { height: 3px; overflow: hidden; border-radius: 2px; background: #d7e6f6; }
.po-bar::after { content: ""; display: block; width: 35%; height: 100%; background: var(--blue); animation: po-run 1.1s infinite ease-in-out; }
@keyframes po-run { from { transform: translateX(-100%); } to { transform: translateX(300%); } }
@media (prefers-reduced-motion: reduce) { .po-bar::after { width: 100%; animation: none; opacity: .5; } }

/* okná */
.po-layer { position: fixed; inset: 0; z-index: 1000; display: grid; place-items: center; padding: 20px; background: rgb(0 0 0 / .5); color: var(--ink); }
.po-dialog { width: 100%; border-radius: 10px; background: #fff; box-shadow: 0 12px 44px rgb(0 0 0 / .35); outline: 0; }
.po-dialog h2 { margin: 0; font-size: 18px; font-weight: 700; }
.po-dialog-page { display: flex; flex-direction: column; max-width: 1020px; height: min(860px, 100%); overflow: hidden; }
.po-dialog-head { display: flex; align-items: center; gap: 4px; padding: 8px 10px 8px 20px; background: var(--blue); color: #fff; }
.po-dialog-head h2 { flex: 1; min-width: 0; color: #fff; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.po-dialog-head .po-iconbtn { color: #fff; }
.po-dialog-page iframe { flex: 1; width: 100%; border: 0; }
.po-dialog-page.po-ready > .po-bar { display: none; }
.po-dialog-ask { max-width: 440px; padding: 22px 24px; }
.po-ask-body { margin: 12px 0 22px; font-size: 15px; line-height: 1.5; }
.po-ask-body p { margin: 0 0 4px; }
.po-ask-actions { display: flex; justify-content: flex-end; gap: 10px; }

/* ---------- pôvodný obsah v novom vzhľade ---------- */
html.po-on #stranka main { display: block; box-sizing: border-box; max-width: 1400px; margin: 0 auto; padding: 24px 28px; overflow-x: auto; border: 1px solid var(--line); border-radius: 10px; background: #fff; box-shadow: 0 1px 3px rgb(0 0 0 / .1); }
html.po-embed, html.po-embed body { background: #fff; }
html.po-embed #stranka { padding: 0; }
html.po-embed #stranka main { padding: 20px 24px; border: 0; border-radius: 0; box-shadow: none; }
html.po-embed table.portal_menu:first-of-type { display: none; }
html.po-on main #titulek h1 { font-size: 22px; font-weight: 700; }
html.po-on main .uisseparator { display: none; }
html.po-on main table .zahlavi, html.po-on main table thead :is(th, td) { background: var(--blue); }
html.po-on main table.portal_menu { display: block; width: auto; margin: 14px 0; }
html.po-on main table.portal_menu tbody, html.po-on main table.portal_menu tr { display: flex; flex-wrap: wrap; gap: 6px; }
html.po-on main table.portal_menu td { display: block; width: auto !important; height: auto !important; padding: 0 !important; border: 0 !important; background: none !important; box-shadow: none !important; }
html.po-on main table.portal_menu td.portal_menu_hole { display: none !important; }
html.po-on main table.portal_menu td a { display: block; margin: 0; padding: 7px 13px; border-radius: 17px; background: #e9ebee; color: #33363b; text-decoration: none; }
html.po-on main table.portal_menu td.active a { background: var(--blue); color: #fff; }
html.po-on main input:is([type="submit"], [type="button"]) { min-height: 36px; padding: 0 15px; border: 1px solid var(--blue); border-radius: 6px; background: #fff; color: var(--blue-d); font-weight: 600; cursor: pointer; }

/* ---------- UIS2: jednotné stránky ---------- */
html.po-on .po-hide { display: none !important; }
.po-menu hr { height: 0; margin: 6px 0; border: 0; border-top: 1px solid var(--line); opacity: 1; }
.po-menu-head { padding: 6px 16px 2px; color: var(--muted); font-size: 12.5px; font-weight: 700; }
.po-menuwrap .po-menu > .po-current { font-weight: 700; color: var(--blue-d); }
.po-menuwrap .po-menu > .po-current::after { content: "✓"; float: right; }
.po-author { display: flex; align-items: center; gap: 16px; margin-bottom: 16px; padding: 12px 18px; border-radius: 10px; overflow: hidden; transition: height .35s ease, margin .35s ease, padding .35s ease, opacity .25s ease; }
.po-author p { flex: 1; min-width: 0; margin: 0; }
.po-author-count { flex: none; display: grid; place-items: center; width: 34px; height: 34px; border: 2px solid currentColor; border-radius: 50%; font-size: 15px; font-weight: 700; font-variant-numeric: tabular-nums; }
.po-author.po-author-gone { height: 0 !important; margin-bottom: 0; padding-top: 0; padding-bottom: 0; border-width: 0; opacity: 0; }
@media (prefers-reduced-motion: reduce) { .po-author { transition: none; } }
.po-author a { font-weight: 700; text-decoration: underline; }

.po-click { cursor: pointer; }
.po-lesson.po-click:hover { box-shadow: 0 0 0 2px var(--blue); }
.po-exam.po-click:hover, .po-subject.po-click:hover { background: #f5f9fd; }
/* UIS dáva každému tlačidlu vlastné pozadie, rámik a prechod. */
.po-linkbtn, .po-linkbtn:is(:hover, :active, :focus) { margin: 0; background: none !important; border: 0 !important; box-shadow: none !important; color: inherit !important; text-shadow: none; }
.po-facts .po-linkbtn:is(:hover, :active, :focus), .po-facts .po-linkbtn { color: var(--blue-d) !important; }
:is(.po-top, .po-nav, .po-view, .po-pagehead, .po-layer) :is(button, a, input, select) { transition: none !important; }
.po-linkbtn { padding: 0; border: 0; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; }
.po-facts .po-linkbtn { color: var(--blue-d); text-decoration: underline; }
.po-lesson .po-room { font-weight: 700; }
.po-nextday { margin: 12px 0 8px !important; font-size: 14.5px; }
.po-period { display: flex; flex-wrap: wrap; gap: 4px 18px; margin-bottom: 16px !important; padding: 12px 18px !important; border-radius: 10px; background: #e9ebee !important; color: #33363b; }
.po-period.po-running { background: #dff3dc !important; }

.po-dialog-info { height: auto; max-width: 760px; max-height: min(860px, 100%); }
/* Výkon: posúvané plochy majú vlastnú vrstvu, dlhé zoznamy sa kreslia až keď sú blízko. */
.po-top, .po-nav { contain: layout paint style; will-change: transform; }
.po-top:has(.po-menu:not([hidden])) { contain: none; }
.po-nav { overscroll-behavior: contain; }
.po-day, .po-grade, .po-subject { content-visibility: auto; contain-intrinsic-size: auto 110px; }
.po-day:has(.po-menu:not([hidden])), .po-subject:has(.po-menu:not([hidden])) { content-visibility: visible; }

.po-check { display: flex; align-items: flex-start; gap: 12px; padding: 11px 0; border-bottom: 1px solid #ececef; font-size: 15px; font-weight: 600; cursor: pointer; }
.po-check input { width: 19px; height: 19px; margin: 2px 0 0; accent-color: var(--blue); }
.po-check small { display: block; color: var(--muted); font-size: 13.5px; font-weight: 400; }
.po-dialog-ask .po-muted { margin: 14px 0 18px; }
.po-period { align-items: center; }

.po-dialog-body { overflow-y: auto; padding: 20px 24px 24px; font-size: 15px; line-height: 1.55; }
.po-dialog-body h3 { margin: 22px 0 6px; font-size: 16px; font-weight: 700; }
.po-dialog-body p { margin: 0 0 6px; overflow-wrap: anywhere; }
.po-dialog-body a { color: var(--blue-d); }
.po-dialog-body ul { margin: 8px 0; padding-left: 20px; }
.po-dialog-body summary { cursor: pointer; font-weight: 600; }
.po-more-details { margin: 20px 0 12px; }
.po-lessoninfo { padding: 14px 18px; border-radius: 8px; background: #e6f3fa; }
.po-lessoninfo.po-lecture { background: #dff3dc; }
.po-facts { display: grid; grid-template-columns: 170px minmax(0, 1fr); gap: 7px 16px; margin: 0; }
.po-facts dt { color: #4d5157; }
.po-facts dd { margin: 0; font-weight: 600; overflow-wrap: anywhere; }

.po-points { table-layout: fixed; }
.po-points col.po-c { width: 120px; }
.po-points th { padding: 4px; color: var(--muted); font-size: 13px; font-weight: 500; text-align: left; }
.po-points :is(th, td):not(:first-child), .po-points tfoot td:last-child { text-align: center !important; font-variant-numeric: tabular-nums; }
.po-points tbody tr:first-child td { border-top: 1px solid #ececef; }
.po-points .po-low { color: #c62820; }
.po-points .po-low small { display: block; font-size: 12px; }

html.po-on:not(.po-embed) #stranka main.po-tidy { max-width: 1120px; }
html.po-on main.po-tidy { color: var(--ink); font: 15px/1.5 Roboto, "Helvetica Neue", Arial, sans-serif; }
html.po-on main.po-tidy > p:empty { display: none; }
html.po-on main.po-tidy :is(td, th, input, select, textarea, small, .small) { font-family: inherit; }
html.po-on main.po-tidy a { color: var(--blue-d); }
html.po-on main .po-h2 { display: block; margin: 20px 0 10px; font-size: 17px; font-weight: 700; color: var(--ink); }
html.po-on main.po-tidy #titulek { margin: 0 0 14px; padding: 0; font-size: 14px; }
html.po-on main table.po-wide { width: 100%; }
html.po-on main.po-tidy #titulek > div, html.po-on main.po-tidy #titulek > div * { font-size: 14px !important; }
html.po-on main.po-tidy #titulek > div { margin: 0; line-height: 2.6; }
html.po-on main.po-tidy p:empty { margin: 0; }
html.po-on main table.portal_menu td :is(b, a) { font-size: 14px; line-height: 1.4; }
html.po-on main table.portal_menu tr { align-items: center; }
html.po-on main table.portal_menu td { position: static !important; margin: 0 !important; transform: none !important; }
html.po-on main .portal_menu_order { display: none !important; }
html.po-on main #titulek :is(div, select, b) { font-size: 14px; }
html.po-on main .po-quick { margin: 0 0 18px; }
html.po-on main .po-quick a { text-decoration: none; }
html.po-on main .po-emptybox { margin: 8px 0 18px; padding: 14px 18px; border-radius: 8px; background: var(--soft); }
html.po-on main .po-help { margin-top: 28px; padding-top: 14px; border-top: 1px solid var(--line); color: var(--muted); }
html.po-on main .po-help summary { cursor: pointer; font-size: 14px; font-weight: 600; }
html.po-on main .po-help :is(div, span) { width: auto; max-width: 75ch; font-size: 14px; text-align: left; }
html.po-on main .po-help > div { margin-top: 10px; }

html.po-on main table.po-data { width: 100%; margin: 8px 0 20px; border-collapse: collapse; border: 0; font-size: 14.5px; }
html.po-on main table.po-data :is(.zahlavi, thead th, thead td) { padding: 9px 10px; border: 0; border-bottom: 2px solid var(--blue); background: #eef5fc; color: #003f7c; font-size: 13.5px; font-weight: 700; text-align: left; }
html.po-on main table.po-data .zahlavi a { color: inherit; }
html.po-on main table.po-data tbody td:not(.zahlavi) { height: auto; padding: 9px 10px; border: 0; border-bottom: 1px solid #ececef; background: #fff; font-size: 14.5px; }
html.po-on main table.po-data tbody tr:hover td:not(.zahlavi) { background: #f5f9fd; }
html.po-on main table.po-kv { width: 100%; margin: 4px 0 16px; border-collapse: collapse; }
html.po-on main table.po-kv td { padding: 9px 4px; border: 0; border-bottom: 1px solid #ececef; background: none; font-size: 15px; }
html.po-on main table.po-kv td:first-child { width: 260px; color: var(--muted); }

html.po-on main .uis_msg.po-msg { box-sizing: border-box; display: flex; width: 100%; max-width: none; margin: 10px 0 16px; border-radius: 8px; }
html.po-on main .uis_msg.po-msg-calm { padding: 13px 18px; border: 0; background: var(--soft); color: var(--ink); }
html.po-on main .uis_msg.po-msg-calm * { color: inherit; font-weight: 400; }
html.po-on main .uis_msg.po-msg-calm .uf-icon { display: none; }

html.po-on main :is(input[type="text"], input[type="search"], input:not([type]), select, textarea) { box-sizing: border-box; min-height: 38px; max-width: 100%; padding: 6px 10px; border: 1px solid #b9bdc4; border-radius: 6px; background-color: #fff; color: var(--ink); font-size: 14.5px; }
html.po-on main select:not([multiple], [size]) { appearance: none; padding-right: 32px; background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' fill='none' stroke='%2344474c' stroke-width='2'%3E%3Cpath d='M2 4l5 5 5-5'/%3E%3C/svg%3E") no-repeat right 11px center; }
html.po-on main input[type="checkbox"], html.po-on main input[type="radio"] { accent-color: var(--blue); }
html.po-on main .po-search input.uisSearchInput { width: min(420px, 100%); }
html.po-on main .po-search :is(td, label) { line-height: 2; }
html.po-on main table.po-mail { width: 100%; }
html.po-on main table.po-mail > tbody > tr > td:first-child { width: 230px; padding-right: 24px; vertical-align: top; }
html.po-on main table.po-mail > tbody > tr > td { vertical-align: top; }

.po-reenable { position: fixed; right: 16px; bottom: 16px; z-index: 900; padding: 10px 16px; border: 0; border-radius: 20px; background: #0069cb; color: #fff; font: 600 14px Roboto, Arial, sans-serif; cursor: pointer; }
.po-reenable:is(:hover, :focus, :active) { background: #0054a4; color: #fff; }

/* ---------- mobil a úzke okno ---------- */
@media (max-width: 900px) {
  html.po-on:not(.po-embed) #stranka { padding: calc(var(--top) + 16px) 14px 40px; }
  .po-top .po-burger { display: inline-grid; }
  .po-user span { display: none; }
  .po-nav { width: min(290px, 84vw); visibility: hidden; transform: translateX(-100%); transition: transform .18s, visibility .18s; }
  .po-nav a { min-height: 46px; }
  .po-nav-open .po-nav { visibility: visible; transform: none; }
  .po-nav-open .po-shade { display: block; position: fixed; inset: var(--top) 0 0; z-index: 700; background: rgb(0 0 0 / .45); }
  .po-day { grid-template-columns: minmax(0, 1fr); gap: 6px; }
  .po-day > h2 { padding-top: 6px; }
  .po-day > h2 small { display: inline; margin-left: 8px; }
  .po-exam { grid-template-columns: auto minmax(0, 1fr) 40px; gap: 8px 12px; align-items: start; }
  .po-exam > .po-seats { grid-column: 1; grid-row: 2; align-self: center; }
  .po-exam > .po-btn { grid-column: 2; grid-row: 2; justify-self: start; min-height: 44px; }
  .po-exam > .po-menuwrap { grid-column: 3; grid-row: 1; }
  .po-subject { grid-template-columns: minmax(0, 1fr) 40px; }
  .po-badges { grid-column: 1; grid-row: 2; }
  .po-subject > .po-menuwrap { grid-column: 2; grid-row: 1; }
  .po-pagehead h1 { font-size: 22px; }
  html.po-on main table.po-mail > tbody > tr > td { display: block; width: auto !important; padding: 0 0 16px; }
  html.po-on main table.po-mail :is(table, .uis_msg) { width: 100%; max-width: 100%; }
  html.po-on main table.po-mail :is(td, div, b, a) { white-space: normal; overflow-wrap: anywhere; }
  .po-facts { grid-template-columns: minmax(0, 1fr); gap: 0; }
  .po-facts dd { margin-bottom: 10px; }
  .po-points col.po-c { width: 74px; }
  html.po-on main table.po-kv td:first-child { width: 42%; }
  .po-layer { padding: 0; }
  .po-dialog-page { height: 100%; border-radius: 0; }
  .po-dialog-ask { width: calc(100% - 28px); }
  html.po-on #stranka main { padding: 16px; }
}
@media (prefers-reduced-motion: reduce) { .po-nav { transition: none; } }
@media print { .po-top, .po-nav, .po-pagehead .po-btn { display: none; } html.po-on #stranka { padding: 0 !important; } }
/* iPhone pri písaní do poľa s menším písmom sám priblíži stránku. */
@media (hover: none) and (max-width: 1024px) {
  html.po-on :is(.po-view, .po-layer, main) :is(input, select, textarea) { font-size: 16px !important; }
  .po-btn, .po-chip, .po-iconbtn { min-height: 44px; }
  .po-iconbtn { width: 44px; }
  .po-chip { border-radius: 22px; }
}

/* ---------- úvodná stránka is.euba.sk ---------- */
html.po-on.po-public:not(.po-embed) #stranka { padding: calc(var(--top) + 24px) 28px 48px; }
html.po-public #stranka main { box-sizing: border-box; max-width: 1120px; margin: 0 auto; overflow-x: auto; }
.po-langs { display: flex; gap: 2px; }
html.po-on .po-langs button, html.po-on .po-langs button:is(:hover, :focus, :active) { min-width: 40px; min-height: 36px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: #fff; font: 600 14px/1 Roboto, Arial, sans-serif; cursor: pointer; }
html.po-on .po-langs button:hover { background: rgb(0 0 0 / .14); }
html.po-on .po-langs button[aria-pressed="true"] { background: #fff; color: #0054a4; }
html.po-on .po-langs button:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
.po-login { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 18px 28px; margin-bottom: 16px; padding: 28px; border-radius: 10px; background: var(--blue); color: #fff; }
.po-login h2 { font-size: 28px; line-height: 1.2; font-weight: 700; color: #fff; }
.po-login p { margin-top: 6px; font-size: 16px; color: #fff; }
.po-login .po-login-btn, .po-login .po-login-btn:hover { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 54px; padding: 0 30px; border-radius: 8px; background: #ffa600; color: #1d1600; font-size: 18px; font-weight: 700; text-decoration: none; }
.po-login .po-login-btn:hover { background: #ffb833; }
.po-login a:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
.po-login-more { grid-column: 1 / -1; display: flex; flex-wrap: wrap; gap: 6px 24px; list-style: none; }
.po-login-more a { display: inline-block; padding: 4px 0; color: #fff; text-decoration: underline; text-underline-offset: 3px; }
.po-news { display: flex; align-items: center; gap: 16px; }
.po-news img { width: 52px; height: 52px; flex: none; object-fit: contain; }
.po-groups { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.po-group { padding: 18px 20px 10px; background: #fff; border: 1px solid var(--line); border-radius: 10px; box-shadow: 0 1px 3px rgb(0 0 0 / .1); }
.po-group h2 { display: flex; align-items: center; gap: 11px; margin-bottom: 8px; font-size: 18px; font-weight: 700; color: var(--ink); }
.po-group h2 .po-i { color: var(--blue); }
.po-group ul { list-style: none; }
.po-group li { border-top: 1px solid var(--line); }
.po-group li a { display: flex; align-items: center; min-height: 44px; padding: 8px 0; overflow-wrap: anywhere; }
.po-group .po-strong { font-weight: 600; }
@media (max-width: 900px) {
  html.po-on.po-public:not(.po-embed) #stranka { padding: calc(var(--top) + 16px) 14px 40px; }
  .po-login { grid-template-columns: minmax(0, 1fr); padding: 22px 18px; }
  .po-login h2 { font-size: 24px; }
  .po-login-more { flex-direction: column; }
  .po-login-more a { min-height: 40px; padding: 8px 0; }
  .po-groups { grid-template-columns: minmax(0, 1fr); }
  html.po-on .po-langs button { min-width: 44px; min-height: 44px; }
}

/* ==================== verzia 1.0 ==================== */
html.po-on { --card: #fff; --hair: #e8eaee; --hover: #eef5fc; --link: #0054a4; --tint: #e4f0fc; --tint-ink: #003f7c; --lec: #e0f3dd; --sem: #e4f0fb; --shadow: 0 1px 2px rgb(20 35 60 / .08); background: #f3f5f8; }
html.po-on body { background: #f3f5f8; }

/* hlavička a hľadanie */
html.po-on .po-top { justify-content: space-between; box-shadow: none; }
html.po-on .po-find, html.po-on .po-find:is(:hover, :focus, :active) { display: flex; align-items: center; gap: 10px; flex: 0 1 440px; min-width: 0; height: 38px; margin: 0 auto; padding: 0 12px; border: 0; border-radius: 8px; background: rgb(0 0 0 / .18); color: #fff; font: 14.5px Roboto, Arial, sans-serif; text-align: left; box-shadow: none; cursor: pointer; }
html.po-on .po-find:hover { background: rgb(0 0 0 / .28); }
.po-find span { flex: 1; }
.po-find kbd { padding: 0; border: 0; background: none; color: #fff; font: 12.5px Roboto, Arial, sans-serif; }
.po-find .po-i { width: 18px; height: 18px; }
.po-layer:has(.po-dialog-search) { place-items: start center; padding-top: 72px; }
.po-dialog-search { max-width: 600px; overflow: hidden; }
.po-searchbar { display: flex; align-items: center; gap: 10px; padding: 8px 8px 8px 18px; border-bottom: 1px solid var(--line); }
html.po-on .po-searchbar input { flex: 1; min-width: 0; height: 44px; margin: 0; padding: 0; border: 0; outline: 0 !important; box-shadow: none; background: none; color: var(--ink); font: 17px Roboto, Arial, sans-serif; }
.po-searchbar input::-webkit-search-cancel-button { display: none; }
.po-results { max-height: min(440px, 60vh); overflow-y: auto; padding: 8px; }
.po-results a { display: flex; align-items: center; gap: 12px; min-height: 46px; padding: 6px 12px; border-radius: 7px; color: var(--ink); font-size: 15px; text-decoration: none; }
.po-results a span { flex: 1; min-width: 0; }
.po-results a small { color: var(--muted); font-size: 13px; }
.po-results a .po-i { color: var(--link); }
.po-results a:is(:hover, .po-on-it) { background: var(--tint); }
.po-results .po-empty { padding: 14px 12px; }

/* menu */
.po-nav { background: var(--card); }
.po-nav a { margin: 1px 10px; min-height: 42px; padding: 6px 12px; border: 0; border-radius: 8px; color: var(--ink); }
.po-nav a:hover { background: var(--soft); }
.po-nav a.po-active { background: var(--tint); color: var(--tint-ink); }
.po-nav-main { padding-bottom: 8px; margin-bottom: 6px; border-bottom: 1px solid var(--line); }
.po-nav summary { display: flex; align-items: center; margin: 1px 10px; min-height: 42px; padding: 6px 12px; border-radius: 8px; color: var(--muted); font-size: 14px; font-weight: 600; list-style: none; cursor: pointer; }
.po-nav summary::-webkit-details-marker { display: none; }
.po-nav summary:hover { background: var(--soft); }
.po-nav summary span { flex: 1; }
.po-nav summary .po-i { width: 17px; height: 17px; }
.po-nav details[open] .po-i-down { transform: rotate(180deg); }
.po-tabs { display: none; }

/* nadpis stránky */
.po-pagehead { flex-wrap: wrap; min-height: 40px; }
.po-pagehead h1 { font-size: 28px; }
.po-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
.po-actions:empty { display: none; }
.po-actions .po-picker { margin: 0; }
.po-actions select { height: 38px; margin: 0; padding: 0 32px 0 12px; border: 1px solid #b9bdc4; border-radius: 6px; font: 14.5px Roboto, Arial, sans-serif; appearance: none; color: var(--ink); background: var(--card) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' fill='none' stroke='%23808690' stroke-width='2'%3E%3Cpath d='M2 4l5 5 5-5'/%3E%3C/svg%3E") no-repeat right 11px center; }
.po-back, .po-original .po-actions { display: none; }
.po-original .po-back { display: inline-flex; }
.po-tooriginal { margin-top: 28px !important; padding-top: 14px !important; border-top: 1px solid var(--line) !important; }
.po-tooriginal .po-linkbtn, .po-tooriginal .po-linkbtn:is(:hover, :focus, :active) { color: var(--link) !important; text-decoration: underline; }

/* karty */
.po-panel, .po-study, .po-grade, .po-subject, .po-day-items, .po-tile, .po-week > section, .po-card, .po-group { background: var(--card); border: 1px solid var(--line); border-radius: 12px; box-shadow: var(--shadow); }
.po-card { overflow: hidden; margin-bottom: 16px; }
.po-card > .po-slot > :not(.po-hero, .po-bar) { margin-left: 18px; margin-right: 18px; }
.po-card .po-more { margin-bottom: 16px; }
.po-view a { color: var(--link); }
.po-hero { padding: 20px; background: var(--blue); color: #fff; }
.po-hero-top { display: flex; justify-content: space-between; gap: 12px; font-size: 15px; }
.po-hero h2 { margin: 10px 0 4px; font-size: 24px; line-height: 1.25; font-weight: 700; text-wrap: balance; }
.po-view .po-hero h2 a { color: #fff; }
.po-hero-none { background: var(--card); color: var(--ink); }
.po-hero-none h2 { margin-top: 0; font-size: 20px; }
.po-view .po-hero-none .po-btn { margin-top: 14px; text-decoration: none; }
.po-notice { display: flex; align-items: center; gap: 12px; padding: 8px 8px 8px 18px; background: #fff0d1; color: #4a3200; }
.po-notice > div { flex: 1; }
.po-notice .po-iconbtn { --c: #4a3200; }
.po-study { padding: 16px 18px 18px; }
.po-study header { min-height: 0; padding: 0; background: none; color: var(--ink); }
.po-study header h2 { font-size: 17px; font-weight: 700; color: var(--ink); }
.po-quick a { font-weight: 500; }
.po-quick a:hover { background: var(--hover); }

/* prepínač medzi zobrazeniami */
.po-seg { display: flex; gap: 4px; margin-bottom: 14px; padding: 4px; border-radius: 10px; background: #e3e7ed; }
html.po-on .po-seg button, html.po-on .po-seg button:is(:hover, :focus, :active) { display: flex; flex: 1; align-items: center; justify-content: center; gap: 8px; min-width: 0; min-height: 40px; margin: 0; padding: 0 10px; border: 0; border-radius: 7px; background: transparent; color: var(--ink); font: 600 14.5px/1.2 Roboto, Arial, sans-serif; box-shadow: none; cursor: pointer; }
html.po-on .po-seg button:hover { background: rgb(127 135 150 / .16); }
html.po-on .po-seg button[aria-pressed="true"] { background: var(--card); color: var(--link); box-shadow: 0 1px 3px rgb(20 35 60 / .2); }
.po-seg b { color: var(--muted); font-weight: 500; font-variant-numeric: tabular-nums; }
.po-days { display: none; }
.po-toolbar input { flex: 1 1 200px; }
.po-toolbar select { flex: 0 1 260px; min-width: 0; }
.po-blank { padding: 36px 20px; border-radius: 12px; background: var(--card); border: 1px solid var(--line); text-align: center; }
.po-view .po-blank p { margin-bottom: 14px; font-size: 16px; }

/* skúšky */
.po-exam { grid-template-columns: 58px minmax(0, 1fr) auto 128px 40px; }
.po-time, .po-mine .po-time { padding: 0; background: none; color: var(--ink); font-size: 17px; }
.po-exam h3 { font-size: 16px; }
.po-seats { padding: 3px 9px; border-radius: 6px; background: var(--lec); color: #1d5a22; font-size: 13.5px; white-space: nowrap; }
.po-seats.po-full { background: #fbe3e1; color: #9c1d16; }
.po-in { display: inline-flex; align-items: center; gap: 6px; color: var(--green); font-size: 14.5px; font-weight: 600; white-space: nowrap; }
.po-in .po-i { width: 17px; height: 17px; stroke-width: 3; }
.po-btn-out { --c: #b3261e; --bg-h: #fdeeec; --bd-h: #b3261e; }
.po-hint { margin-top: 5px !important; color: #8a4b00; font-weight: 600; }

/* hodnotenie */
.po-points col.po-c { width: 34%; }
.po-table small { display: block; color: var(--muted); font-size: 13px; font-weight: 400; }
.po-points :is(th, td):not(:first-child), .po-points tfoot td:last-child { text-align: right !important; }
.po-of { color: var(--muted); font-weight: 400; }
.po-meter { display: block; height: 5px; margin: 5px 0 2px auto; max-width: 160px; border-radius: 3px; background: var(--hair); overflow: hidden; }
.po-meter i { display: block; height: 100%; border-radius: 3px; background: var(--blue); }

/* rozvrh */
.po-lesson { background: var(--sem); }
.po-lesson.po-lecture { background: var(--lec); }
.po-lesson.po-now { outline: 2px solid var(--blue); }
.po-lesson .po-muted b { margin-left: 8px; color: var(--link); }

@media (max-width: 900px) {
  html.po-on:not(.po-embed) #stranka { padding-bottom: calc(92px + env(safe-area-inset-bottom)); }
  html.po-on.po-public:not(.po-embed) #stranka { padding-bottom: 40px; }
  html.po-on .po-find, html.po-on .po-find:is(:hover, :focus, :active) { flex: none; width: 44px; height: 44px; margin: 0 0 0 auto; padding: 0; justify-content: center; background: none; }
  .po-find :is(span, kbd) { display: none; }
  .po-find .po-i { width: 22px; height: 22px; }
  .po-tabs { position: fixed; inset: auto 0 0; z-index: 850; display: flex; box-sizing: border-box; padding: 4px 4px calc(4px + env(safe-area-inset-bottom)); border-top: 1px solid var(--line); background: var(--card); font-family: Roboto, "Helvetica Neue", Arial, sans-serif; }
  html.po-on .po-tabs > :is(a, button), html.po-on .po-tabs > button:is(:hover, :focus, :active) { display: flex; flex: 1 1 0; flex-direction: column; align-items: center; justify-content: center; gap: 3px; min-width: 0; min-height: 52px; margin: 0; padding: 0; border: 0; border-radius: 8px; background: none; color: var(--muted); font: 500 12px/1.2 Roboto, Arial, sans-serif; text-decoration: none; box-shadow: none; cursor: pointer; }
  html.po-on .po-tabs > .po-active, html.po-nav-open .po-tabs > button.po-burger { color: var(--link); font-weight: 700; }
  html.po-nav-open .po-tabs > .po-active { color: var(--muted); font-weight: 500; }
  .po-tabs .po-i { width: 23px; height: 23px; }
  html.po-on .po-nav-main > a:nth-child(-n + 4) { display: none; }
  .po-nav { width: 100%; bottom: calc(61px + env(safe-area-inset-bottom)); padding: 12px 6px 24px; border: 0; transform: translateY(24px); opacity: 0; transition: transform .16s, opacity .16s, visibility .16s; }
  .po-nav-open .po-nav { opacity: 1; }
  html.po-nav-open { overflow: hidden; }
  .po-nav a, .po-nav summary { min-height: 48px; font-size: 16px; }
  .po-pagehead h1 { font-size: 25px; }
  .po-pagehead { gap: 10px 12px; }
  html.po-on .po-seg button, html.po-on .po-seg button:is(:hover, :focus, :active) { min-height: 44px; padding: 0 4px; gap: 6px; font-size: 14px; }
  .po-days { display: flex; }
  .po-days button { flex-direction: column; }
  html.po-on .po-days button, html.po-on .po-days button:is(:hover, :focus, :active) { gap: 1px; min-height: 50px; }
  .po-week { display: block; }
  .po-week > section { display: none; padding: 14px; }
  .po-week > section.po-shown { display: block; }
  .po-toolbar :is(input, select) { flex: 1 1 140px; height: 44px; }
  .po-actions select { height: 44px; }
  .po-exam { grid-template-columns: 52px minmax(0, 1fr) 40px; }
  .po-exam > :is(.po-seats, .po-in, span:empty) { grid-column: 2; grid-row: 2; justify-self: start; align-self: center; }
  .po-exam > :is(.po-btn, .po-muted) { grid-column: 2 / -1; grid-row: 2; justify-self: end; margin-right: 6px; }
  .po-layer:has(.po-dialog-search) { padding: 0; place-items: stretch; }
  .po-dialog-search { border-radius: 0; }
  .po-results { max-height: none; }
  .po-hero h2 { font-size: 22px; }
}

/* ---------- tmavý vzhľad ----------
   Stránky, ktoré kreslí samo UIS, ostávajú na bielom liste, aby sa v nich nič nestratilo. */
html.po-loading.po-dark { background: linear-gradient(#0b4a8a 56px, #14171c 56px); }
html.po-on.po-dark { --card: #1f242b; --ink: #e9ecf0; --muted: #a6adb8; --line: #363d47; --hair: #363d47; --soft: #2a3038; --hover: #2a3440; --link: #8cc3fb; --blue-d: #8cc3fb; --tint: #22405f; --tint-ink: #d9ebff; --green: #84d18a; --lec: #223f29; --sem: #213750; --shadow: none; background: #14171c; color-scheme: dark; }
html.po-dark body { background: #14171c; }
html.po-dark #stranka main, html.po-dark .po-dialog-page iframe { --ink: #26282c; --muted: #63676e; --line: #dcdee2; --soft: #f2f3f5; --card: #fff; --link: #0054a4; --blue-d: #0054a4; color: var(--ink); color-scheme: light; background: #fff; }
html.po-dark .po-top, html.po-dark .po-dialog-head { background: #0b4a8a; }
html.po-dark :is(.po-hero:not(.po-hero-none), .po-login) { background: #0b4a8a; }
html.po-dark .po-seg { background: #2a3038; }
html.po-dark .po-seg button[aria-pressed="true"] { background: #414b58 !important; }
html.po-dark :is(.po-view, .po-actions) :is(select, input) { background-color: var(--card); color: var(--ink); border-color: #59626f; }
html.po-dark :is(.po-dialog, .po-menu, .po-blank) { background: var(--card); color: var(--ink); }
html.po-dark .po-dialog-page.po-dialog-info { background: var(--card); }
html.po-dark :is(.po-btn, .po-menuwrap .po-menu > :is(a, button)) { --c: var(--ink); --bg: var(--card); --bd: #59626f; --bg-h: #303944; --bd-h: #8cc3fb; }
html.po-dark .po-menuwrap .po-menu > :is(a, button) { --bd: transparent; --bd-h: transparent; }
html.po-dark .po-menuwrap .po-menu > .po-current { --c: var(--link); }
html.po-dark .po-btn-main { --c: #fff; --bg: #1769bd; --bd: #1769bd; --bg-h: #0f589f; --bd-h: #0f589f; }
html.po-dark .po-btn-main.po-btn-danger { --bg: #b3261e; --bd: #b3261e; --bg-h: #8f1c16; --bd-h: #8f1c16; }
html.po-dark .po-btn-out { --c: #ffb3ac; --bg-h: #46262a; --bd-h: #ffb3ac; }
html.po-dark .po-btn-off { --c: var(--muted); --bg: var(--soft); --bd: transparent; --bg-h: var(--soft); --bd-h: transparent; }
html.po-dark :is(.po-view, .po-dialog) .po-iconbtn { --c: #c9cfd8; }
html.po-dark .po-dialog-head .po-iconbtn { --c: #fff; }
html.po-dark .po-badge.po-soft { background: #343c46; color: #dfe3e9; }
html.po-dark .po-badge.po-result { background: #2e7d32; }
html.po-dark :is(.po-period, .po-lessoninfo) { background: var(--soft) !important; color: var(--ink); }
html.po-dark .po-period.po-running { background: var(--lec) !important; }
html.po-dark :is(.po-lesson small, .po-facts dt) { color: var(--muted); }
html.po-dark :is(.po-next li, .po-exam + .po-exam, .po-table td, .po-check, .po-points tbody tr:first-child td) { border-color: var(--line); }
html.po-dark :is(.po-exam, .po-subject).po-click:hover { background: #262d36; }
html.po-dark .po-seats { color: #a9e3ad; }
html.po-dark .po-seats.po-full { background: #4a2628; color: #ffb9b3; }
html.po-dark .po-hint { color: #ffc266; }
html.po-dark .po-points .po-low, html.po-dark .po-points .po-low small { color: #ff9b93; }
html.po-dark .po-notice { background: #453615; color: #ffe3ad; }
html.po-dark .po-notice .po-iconbtn { --c: #ffe3ad; }
html.po-dark .po-alert.po-info { background: var(--tint); color: var(--tint-ink); }
html.po-dark .po-meter i { background: #4b9bea; }
html.po-dark .po-alert.po-error { background: #4a2628; color: #ffd2ce; }
section + .po-panel { margin-top: 0; }
.po-count { background: var(--soft); color: var(--ink); }
.po-btn:not(.po-btn-main) .po-i { color: var(--link); }
html.po-on .po-searchbar input:is(:focus, :focus-visible) { border: 0 !important; outline: 0 !important; box-shadow: none !important; background: none; }
.po-toolbar select { text-overflow: ellipsis; }
html.po-dark .po-seg b { color: #c9cfd8; }

html.po-on .po-update { margin-bottom: 16px; background: #dcebfb; color: #003f7c; }
html.po-on .po-update :is(p, strong, a) { color: inherit; }
html.po-on .po-update a { font-weight: 700; text-decoration: underline; }
html.po-on .po-update .po-iconbtn { --c: #003f7c; }
html.po-on.po-dark .po-update { background: #17375a; color: #d3e7ff; }
html.po-on.po-dark .po-update .po-iconbtn { --c: #d3e7ff; }
html.po-on .po-author { border: 1px solid #c3e2c8; background: #e9f6eb; color: #1c5a2c; }
html.po-on .po-author :is(p, strong, a) { color: inherit; }
html.po-on .po-author.po-author-gone { border-width: 0; }
html.po-on.po-dark .po-author { border-color: #34563d; background: #1f3326; color: #c4ebcc; }
html.po-on .po-login .po-login-more a { color: #fff; }
html.po-on .po-login .po-login-btn { color: #1d1600; }

.po-panel .po-period { margin-top: 10px !important; }
@media print { .po-tabs, .po-tooriginal { display: none; } }

/* ---------- prihlásenie ---------- */
html.po-on.po-signin #stranka { display: flex !important; flex-direction: column; align-items: center; min-height: 0; }
html.po-signin #stranka > .po-view { width: 100%; max-width: 460px; margin: 0; }
html.po-on.po-signin #stranka > main { --edge: #c3c8cf; --lift: #fff; display: block !important; width: 100%; max-width: 460px; min-height: 0; margin: 0; padding: 32px; border-radius: 12px; background: #fff; color: #26282c; box-shadow: 0 1px 3px rgb(0 0 0 / .14); font: 16px/1.5 Roboto, "Helvetica Neue", Arial, sans-serif; overflow: visible; }
html.po-signin main > * { width: auto; max-width: none; }
html.po-signin main .po-signin-title { margin: 0 0 24px; padding: 0; color: inherit; font-size: 26px; line-height: 1.2; font-weight: 700; text-align: left; }
html.po-on.po-signin main > form { margin: 0; padding: 0; }
html.po-on.po-signin #loginform { display: block; width: auto; min-width: 0; max-width: none; margin: 0; padding: 0; border: 0; border-radius: 0; background: none; box-shadow: none; }
html.po-on.po-signin #loginform > .loginform-section { width: auto; max-width: none; margin: 0; padding: 0; border: 0; gap: 12px; align-items: stretch; }
html.po-on.po-signin #loginform .help_rows { margin: 0 0 18px; padding: 0; color: inherit; font-size: 15px; text-align: left; }
html.po-on.po-signin #loginform .loginalternative { width: 100%; max-width: none; margin: 0; padding: 0; border: 0; background: none; }
html.po-on.po-signin #loginform .loginalternative > span { display: flex; align-items: center; justify-content: center; gap: 12px; box-sizing: border-box; width: 100%; min-height: 54px; margin: 0; padding: 8px 16px; border: 1px solid var(--edge); border-radius: 8px; background: var(--lift); color: inherit; font-size: 16px; font-weight: 600; cursor: pointer; }
html.po-on.po-signin #loginform .loginalternative[data-sysid="azure_ad"] > span { border-color: #0069cb; background: #0069cb; color: #fff; }
html.po-on.po-signin #loginform .loginalternative > span:hover { border-color: #0069cb; }
html.po-on.po-signin #loginform .loginalternative[data-sysid="azure_ad"] > span:hover { background: #0054a4; }
html.po-on.po-signin #loginform .loginalternative > span > span { flex: 0 1 auto; width: auto; margin: 0; padding: 0; color: inherit; text-align: left; }
html.po-on.po-signin #loginform .loginalternative > span > img { width: 24px; height: 24px; margin: 0; padding: 0; }
html.po-on.po-signin #loginform .loginalternative[data-sysid="azure_ad"] > span > img { box-sizing: border-box; width: 30px; height: 30px; padding: 4px; border-radius: 5px; background: #fff; }
html.po-on.po-signin #loginform .login-input { width: 100%; max-width: none; margin: 0 0 4px; padding: 0; }
html.po-on.po-signin #loginform .login-input-label { width: auto; margin: 0 0 6px; padding: 0; color: inherit; font-size: 15px; font-weight: 600; text-align: left; }
html.po-on.po-signin #loginform .login-input input { box-sizing: border-box; width: 100%; max-width: none; height: 50px; margin: 0; padding: 0 14px; border: 1px solid #858b94 !important; border-radius: 8px; background: var(--lift); color: inherit; font-size: 17px; text-align: left; }
html.po-on.po-signin #loginform .login-input input:focus { border-color: #0069cb !important; outline: 2px solid #0069cb; outline-offset: 0; box-shadow: none; }
html.po-on.po-signin #loginform #login-btn, html.po-on.po-signin #loginform #login-btn:is(:hover, :focus, :active) { width: 100%; max-width: none; height: auto; min-height: 54px; margin: 8px 0 0; padding: 0 20px; border: 0; border-radius: 8px; background: #ffa600; color: #1d1600; font: 700 17px Roboto, "Helvetica Neue", Arial, sans-serif; cursor: pointer; }
html.po-on.po-signin #loginform #login-btn:hover { background: #ffb833; }
html.po-on.po-signin #loginform #login-btn:disabled { opacity: .6; cursor: default; }
html.po-on.po-signin #loginform #zpet-na-vyber { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; min-height: 44px; margin: 0; padding: 0; color: #0054a4; font-size: 15px; font-weight: 600; cursor: pointer; }
html.po-on.po-signin #loginform #zpet-na-vyber > div { width: auto; margin: 0; color: inherit; }
html.po-on.po-signin #loginform #zpet-na-vyber .uf-icon { display: none; }
html.po-signin main :is([role="button"], #login-btn, a):focus-visible { outline: 3px solid #ffa600; outline-offset: 2px; }
html.po-on.po-signin #loginform .cookie_rows label { font-size: 15px; }
html.po-on.po-signin #loginform .cookie_rows input { width: 20px; height: 20px; margin: 0 8px 0 0; vertical-align: middle; accent-color: #0069cb; }
html.po-on.po-signin main .loginform_infobox { width: auto; max-width: none; margin: 24px 0 0; padding: 14px 0 0; border: 0; border-top: 1px solid #dcdee2; border-radius: 0; background: none; box-shadow: none; }
html.po-on.po-signin main .loginform_infobox a { min-height: 40px; color: #0054a4; font-size: 15px; text-decoration: underline; text-underline-offset: 3px; }
html.po-on.po-signin #errors_place { width: auto; margin: 0; }
html.po-on.po-signin #errors_place .uis_msg { box-sizing: border-box; width: auto; max-width: none; margin: 0 0 18px; }
html.po-dark.po-signin #stranka > main { --edge: #59626f; --lift: #2a3038; background: #1f242b; color: #e9ecf0; color-scheme: dark; }
html.po-dark.po-signin main .loginform_infobox { border-top-color: #363d47; }
html.po-dark.po-signin main :is(.loginform_infobox a, #zpet-na-vyber) { color: #8cc3fb !important; }
@media (max-width: 900px) { html.po-on.po-signin #stranka > main { padding: 24px 18px; } }
html.po-on.po-signin #loginform[data-new-design="1"] > .loginform-section.alternatives > div { width: 100%; max-width: none; }
html.po-on.po-signin #loginform[data-new-design="1"] > .loginform-section.alternatives > .loginalternative > span > img { mix-blend-mode: normal; filter: none; opacity: 1; }
html.po-on.po-signin #loginform[data-new-design="1"] > .loginform-section.alternatives > .loginalternative > span > span { flex: 0 1 auto; line-height: 1.25; white-space: nowrap; }
html.po-on.po-signin #loginform[data-new-design="1"] > .loginform-section > .login-input > .login-input-label { color: inherit; opacity: 1; }
html.po-on.po-signin main > .po-signin-title { margin: 0 0 22px !important; }
html.po-on.po-signin #loginform[data-new-design="1"] > .loginform-section { grid-template-columns: minmax(0, 1fr); justify-items: stretch; color: inherit; }
html.po-on.po-signin #loginform { color: inherit; }
html.po-on.po-signin #loginform[data-new-design="1"] > .loginform-section.alternatives > .loginalternative > span { display: flex; padding: 8px 16px; }
html.po-on.po-signin #stranka > main { border: 0; }
`;

const run = () => {
if (document.documentElement.hasAttribute('data-uis2')) return; // už beží rozšírenie UIS2
const style = document.createElement('style');
style.textContent = CSS;
document.documentElement.prepend(style);

/* Ikonka karty prehliadača (icons/128.png). */
globalThis.UIS2_ICON = 'data:image/png;base64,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';

/* UIS2 – preklady rozhrania. Kľúč je slovenský text, hodnoty sú [angličtina, čeština]. */
globalThis.UIS2_DICT = {
  // ľavé menu a nadpisy
  'Domov': ['Home', 'Domů'],
  'Moje štúdium': ['My studies', 'Moje studium'],
  'Predmety': ['Courses', 'Předměty'],
  'Skúšky': ['Exams', 'Zkoušky'],
  'Hodnotenie': ['Assessment', 'Hodnocení'],
  'Priebežné hodnotenie': ['Continuous assessment', 'Průběžné hodnocení'],
  'Rozvrh': ['Timetable', 'Rozvrh'],
  'Zápis predmetov': ['Course enrolment', 'Zápis předmětů'],
  'Záverečná práca': ['Final thesis', 'Závěrečná práce'],
  'Štátne skúšky': ['State exams', 'Státní zkoušky'],
  'Odovzdávanie prác': ['Assignment submission', 'Odevzdávání prací'],
  'O mojom štúdiu': ['About my studies', 'O mém studiu'],
  'Prehľad štúdií': ['Study overview', 'Přehled studií'],
  'Informácie o štúdiu': ['Study information', 'Informace o studiu'],
  'Kontrola plánu': ['Study plan check', 'Kontrola plánu'],
  'Spolužiaci': ['Classmates', 'Spolužáci'],
  'Rozpisy tém': ['Topic lists', 'Rozpisy témat'],
  'Administratíva': ['Administration', 'Administrativa'],
  'Školné a poplatky': ['Tuition and fees', 'Školné a poplatky'],
  'Štipendiá': ['Scholarships', 'Stipendia'],
  'Potvrdenie o štúdiu': ['Confirmation of study', 'Potvrzení o studiu'],
  'Žiadosti': ['Requests', 'Žádosti'],
  'Ubytovanie': ['Accommodation', 'Ubytování'],
  'Komunikácia': ['Communication', 'Komunikace'],
  'Pošta': ['Mail', 'Pošta'],
  'Dokumenty': ['Documents', 'Dokumenty'],
  'Nástenka': ['Noticeboard', 'Nástěnka'],
  'Vyhľadávanie': ['Search', 'Vyhledávání'],
  'Vyhľadávanie osôb': ['People search', 'Vyhledávání osob'],
  'Register predmetov': ['Course catalogue', 'Katalog předmětů'],
  'Študijné programy': ['Study programmes', 'Studijní programy'],
  'Absolventi': ['Graduates', 'Absolventi'],
  'Hlavné menu': ['Main menu', 'Hlavní menu'],

  // horné menu a tlačidlá
  'Ďalšie možnosti': ['More options', 'Další možnosti'],
  'Nastavenia UIS': ['UIS settings', 'Nastavení UIS'],
  'Správa účtov': ['Account management', 'Správa účtů'],
  'Vypnúť nový vzhľad': ['Turn off the new look', 'Vypnout nový vzhled'],
  'Zapnúť nový vzhľad': ['Turn on the new look', 'Zapnout nový vzhled'],
  'Jazyk': ['Language', 'Jazyk'],
  'Odhlásiť sa': ['Log out', 'Odhlásit se'],
  'Pôvodná stránka': ['Original page', 'Původní stránka'],
  'Nové zobrazenie': ['New view', 'Nové zobrazení'],
  'Je tu nová verzia UIS 2': ['A new version of UIS 2 is out', 'Je tu nová verze UIS 2'],
  'Ako aktualizovať': ['How to update', 'Jak aktualizovat'],
  'Pripomenúť zajtra': ['Remind me tomorrow', 'Připomenout zítra'],
  'Zavrieť': ['Close', 'Zavřít'],
  'Späť': ['Back', 'Zpět'],
  'Otvoriť na celú stránku': ['Open as a full page', 'Otevřít na celou stránku'],
  'Toto sa nepodarilo načítať. ': ['This could not be loaded. ', 'Toto se nepodařilo načíst. '],
  'Otvoriť stránku v UIS': ['Open the page in UIS', 'Otevřít stránku v UIS'],
  'Skúsiť znova': ['Try again', 'Zkusit znovu'],
  'Štúdium': ['Study', 'Studium'],
  'Obdobie': ['Term', 'Období'],

  // domov
  'je neoficiálny rebrand školského UIS. Máš pripomienku alebo návrh? Napíš mi na': ['is an unofficial rebrand of the school UIS. Got feedback or an idea? Message me on', 'je neoficiální rebrand školního UIS. Máš připomínku nebo návrh? Napiš mi na'],
  'Upozornenie z UIS': ['Notice from UIS', 'Upozornění z UIS'],
  'Moje najbližšie skúšky': ['My upcoming exams', 'Moje nejbližší zkoušky'],
  'Nemáš prihlásený žiadny termín.': ['You are not signed up for any exam date.', 'Nemáš přihlášený žádný termín.'],
  'Všetky termíny a prihlasovanie': ['All dates and sign-up', 'Všechny termíny a přihlašování'],
  'Dnešný rozvrh': ["Today's timetable", 'Dnešní rozvrh'],
  'Celý rozvrh': ['Full timetable', 'Celý rozvrh'],
  'Ďalšie položky štúdia': ['More study items', 'Další položky studia'],
  'Mobility': ['Mobility', 'Mobility'],
  'Harmonogram akademického roka': ['Academic calendar', 'Harmonogram akademického roku'],
  'Harmonogram roka': ['Academic calendar', 'Harmonogram roku'],
  'Prepnúť na iné štúdium': ['Switch to another study', 'Přepnout na jiné studium'],
  'Všetky aplikácie UIS': ['All UIS applications', 'Všechny aplikace UIS'],

  // dni a dátumy
  'Po': ['Mon', 'Po'], 'Ut': ['Tue', 'Út'], 'St': ['Wed', 'St'], 'Št': ['Thu', 'Čt'], 'Pi': ['Fri', 'Pá'], 'So': ['Sat', 'So'], 'Ne': ['Sun', 'Ne'],
  'Pondelok': ['Monday', 'Pondělí'], 'Utorok': ['Tuesday', 'Úterý'], 'Streda': ['Wednesday', 'Středa'], 'Štvrtok': ['Thursday', 'Čtvrtek'],
  'Piatok': ['Friday', 'Pátek'], 'Sobota': ['Saturday', 'Sobota'], 'Nedeľa': ['Sunday', 'Neděle'],
  'dnes': ['today', 'dnes'], 'zajtra': ['tomorrow', 'zítra'],
  'o {n} dni': ['in {n} days', 'za {n} dny'], 'o {n} dní': ['in {n} days', 'za {n} dní'],

  // rozvrh
  'Výučba': ['Teaching', 'Výuka'],
  'Výučba sa už skončila.': ['Teaching has ended.', 'Výuka už skončila.'],
  'Výučba práve prebieha.': ['Teaching is in progress.', 'Výuka právě probíhá.'],
  'Výučba sa začne {d}.': ['Teaching starts {d}.', 'Výuka začne {d}.'],
  'Výučba sa skončila {d}, dnes sa neučí.': ['Teaching ended on {d}, there are no classes today.', 'Výuka skončila {d}, dnes se neučí.'],
  'Dnes je sviatok ({why}), neučí sa.': ['Today is a public holiday ({why}), there are no classes.', 'Dnes je svátek ({why}), neučí se.'],
  'Dnes je podľa rozvrhu voľný deň.': ['Today is a day off according to the timetable.', 'Dnes je podle rozvrhu volný den.'],
  'Dnes nemáš žiadnu výučbu.': ['You have no classes today.', 'Dnes nemáš žádnou výuku.'],
  'Najbližšie': ['Next', 'Nejbližší'],
  'Skúškové obdobie': ['Exam period', 'Zkouškové období'],
  'Voľno': ['Free', 'Volno'],
  'prednáška': ['lecture', 'přednáška'], 'cvičenie': ['seminar', 'cvičení'],
  'učebňa neuvedená': ['room not stated', 'učebna neuvedena'], 'neuvedená': ['not stated', 'neuvedena'],
  'Klikni na predmet a uvidíš učebňu, poznámky a informácie o predmete. Tlač do PDF je cez „Pôvodná stránka“ hore.': ['Click a class to see its room, notes and course information. To print to PDF, use “Original page” above.', 'Klikni na předmět a uvidíš učebnu, poznámky a informace o předmětu. Tisk do PDF je přes „Původní stránka“ nahoře.'],
  'Deň vzniku SR': ['Republic Day', 'Den vzniku SR'], 'Zjavenie Pána': ['Epiphany', 'Zjevení Páně'], 'Sviatok práce': ['Labour Day', 'Svátek práce'],
  'Deň víťazstva nad fašizmom': ['Victory Day', 'Den vítězství nad fašismem'], 'Sviatok sv. Cyrila a Metoda': ['Saints Cyril and Methodius Day', 'Svátek sv. Cyrila a Metoděje'],
  'Výročie SNP': ['Slovak National Uprising Anniversary', 'Výročí SNP'], 'Sedembolestná Panna Mária': ['Our Lady of Sorrows', 'Panna Marie Sedmibolestná'],
  'Sviatok všetkých svätých': ["All Saints' Day", 'Svátek všech svatých'], 'Štedrý deň': ['Christmas Eve', 'Štědrý den'],
  'Prvý sviatok vianočný': ['Christmas Day', 'První svátek vánoční'], 'Druhý sviatok vianočný': ["St Stephen's Day", 'Druhý svátek vánoční'],
  'Veľký piatok': ['Good Friday', 'Velký pátek'], 'Veľkonočný pondelok': ['Easter Monday', 'Velikonoční pondělí'],

  // export
  'Do kalendára': ['Add to calendar', 'Do kalendáře'],
  'Export do kalendára': ['Export to calendar', 'Export do kalendáře'],
  'Rozvrh výučby': ['Class timetable', 'Rozvrh výuky'],
  'Rozvrh sa nepodarilo prečítať.': ['The timetable could not be read.', 'Rozvrh se nepodařilo přečíst.'],
  'už sa skončila': ['already ended', 'už skončila'],
  'Moje skúšky': ['My exams', 'Moje zkoušky'],
  'Počet termínov': ['Number of dates', 'Počet termínů'],
  'Stiahnuť súbor': ['Download file', 'Stáhnout soubor'],
  'Skúška': ['Exam', 'Zkouška'],
  'Dĺžka skúšky nie je v UIS uvedená.': ['UIS does not state the exam length.', 'Délka zkoušky není v UIS uvedena.'],
  'Stiahnutý súbor otvor a pridaj všetky udalosti do kalendára.': ['Open the downloaded file and add all events to your calendar.', 'Stažený soubor otevři a přidej všechny události do kalendáře.'],
  'Na iPhone si súbor pošli cez AirDrop alebo e-mail, otvor ho a pridaj všetky udalosti. Na Macu ho stačí otvoriť v Kalendári.': ['On iPhone, send yourself the file by AirDrop or email, open it and add all events. On a Mac, just open it in Calendar.', 'Na iPhone si soubor pošli přes AirDrop nebo e-mail, otevři ho a přidej všechny události. Na Macu ho stačí otevřít v Kalendáři.'],

  // detail predmetu
  'Kedy': ['When', 'Kdy'], 'Učebňa': ['Room', 'Učebna'], 'Vyučujúci': ['Teacher', 'Vyučující'], 'Typ': ['Type', 'Typ'], 'Poznámky': ['Notes', 'Poznámky'],
  'O predmete': ['About the course', 'O předmětu'], 'Kód': ['Code', 'Kód'], 'Kredity': ['Credits', 'Kredity'], 'Rozsah': ['Workload', 'Rozsah'],
  'Podmieňujúce predmety': ['Prerequisites', 'Podmiňující předměty'],
  'Všetci vyučujúci': ['All teachers', 'Všichni vyučující'],
  'Zmenené': ['Changed', 'Změněno'], 'schválil': ['approved by', 'schválil'],
  'Celý informačný list': ['Full course information sheet', 'Celý informační list'],
  'Miesto štúdia': ['Place of study', 'Místo studia'],
  'Odporúčaný semester/trimester': ['Recommended semester', 'Doporučený semestr/trimestr'],
  'Stupeň štúdia': ['Level of study', 'Stupeň studia'],
  'Podmienky na absolvovanie predmetu a spôsob hodnotenia': ['Completion requirements and assessment', 'Podmínky pro absolvování předmětu a způsob hodnocení'],
  'Vzdelávacie výstupy': ['Learning outcomes', 'Výstupy vzdělávání'],
  'Obsah a osnova predmetu': ['Course contents', 'Obsah a osnova předmětu'],
  'Odporúčaná literatúra': ['Recommended reading', 'Doporučená literatura'],
  'Plánované vzdelávacie aktivity': ['Planned learning activities', 'Plánované vzdělávací aktivity'],
  'Metódy a kritériá hodnotenia': ['Assessment methods and criteria', 'Metody a kritéria hodnocení'],
  'žiadne': ['none', 'žádné'],
  'prednáška 2 hod. týždenne (prezenčná metóda)': ['lecture 2 hours a week (in person)', 'přednáška 2 hod. týdně (prezenční metoda)'],
  'cvičenie 2 hod. týždenne (prezenčná metóda)': ['seminar 2 hours a week (in person)', 'cvičení 2 hod. týdně (prezenční metoda)'],

  // skúšky
  'skúška': ['exam', 'zkouška'],
  'Dostupné': ['Available', 'Dostupné'], 'Moje': ['Mine', 'Moje'], 'Nedostupné': ['Unavailable', 'Nedostupné'],
  'Obsadené': ['Full', 'Obsazeno'], 'Prihlásiť sa': ['Sign up', 'Přihlásit se'], 'Prihlásený': ['Signed up', 'Přihlášeno'],
  'Kliknutím sa odhlásiš': ['Click to sign off', 'Kliknutím se odhlásíš'],
  'Odhlásiť sa z termínu': ['Sign off', 'Odhlásit se z termínu'],
  'Odhlásiť sa z termínu?': ['Sign off from this date?', 'Odhlásit se z termínu?'],
  'Prihlásiť sa na termín?': ['Sign up for this date?', 'Přihlásit se na termín?'],
  'Vypísal': ['Listed by', 'Vypsal'], 'Obsadenosť': ['Places taken', 'Obsazenost'],
  'Odhlásiť sa dá do {d}': ['You can sign off until {d}', 'Odhlásit se lze do {d}'],
  'Podrobnosti o termíne': ['Exam date details', 'Podrobnosti o termínu'],
  'Prihlásení / kapacita': ['Signed up / capacity', 'Přihlášení / kapacita'],
  'prihlasovanie do': ['sign-up until', 'přihlašování do'],
  'Informačný list predmetu': ['Course information sheet', 'Informační list předmětu'],
  'Miestnosť': ['Room', 'Místnost'],
  'Prečo sa nedá prihlásiť': ['Why sign-up is not possible', 'Proč se nelze přihlásit'],
  'Strážiť voľné miesto': ['Watch for a free place', 'Hlídat volné místo'],
  'Strážiť uvoľnenie termínu?': ['Watch this date for a free place?', 'Hlídat uvolnění termínu?'],
  'UIS ti dá vedieť, keď sa miesto uvoľní.': ['UIS will let you know when a place becomes free.', 'UIS ti dá vědět, až se místo uvolní.'],
  'Strážiť': ['Watch', 'Hlídat'],
  'Otvoriť v UIS': ['Open in UIS', 'Otevřít v UIS'],
  'Tomuto výberu nezodpovedá žiadny termín.': ['No dates match this selection.', 'Tomuto výběru neodpovídá žádný termín.'],
  'Predmet': ['Course', 'Předmět'], 'Všetky predmety': ['All courses', 'Všechny předměty'],
  'Filter': ['Filter', 'Filtr'], 'Filter termínov': ['Filter dates', 'Filtr termínů'],

  // predmety
  'Povinné predmety': ['Compulsory courses', 'Povinné předměty'], 'Povinne voliteľné predmety': ['Compulsory elective courses', 'Povinně volitelné předměty'],
  'ostatné': ['other', 'ostatní'],
  'Zapísané kredity': ['Enrolled credits', 'Zapsané kredity'], 'Získané kredity': ['Earned credits', 'Získané kredity'],
  'Absolvované predmety': ['Completed courses', 'Absolvované předměty'], 'Priemer': ['Average', 'Průměr'],
  'pokus': ['attempt', 'pokus'], 'zatiaľ bez známky': ['no grade yet', 'zatím bez známky'],
  'Termíny skúšok': ['Exam dates', 'Termíny zkoušek'],
  'Všetky štatistiky za obdobie': ['All statistics for the term', 'Všechny statistiky za období'],
  'Počet zapísaných kreditov za dané študijné obdobie': ['Credits enrolled in this term', 'Počet zapsaných kreditů za dané studijní období'],
  'Počet získaných kreditov za dané študijné obdobie': ['Credits earned in this term', 'Počet získaných kreditů za dané studijní období'],
  'Počet nezískaných kreditov za dané študijné obdobie': ['Credits not earned in this term', 'Počet nezískaných kreditů za dané studijní období'],
  'Počet vyštudovaných predmetov za dané študijné obdobie': ['Courses completed in this term', 'Počet vystudovaných předmětů za dané studijní období'],
  'Počet neodštudovaných predmetov za dané študijné obdobie': ['Courses not completed in this term', 'Počet nevystudovaných předmětů za dané studijní období'],
  'Počet uznaných predmetov pre dané študijné obdobie': ['Courses recognised in this term', 'Počet uznaných předmětů pro dané studijní období'],
  'Počet zrušených predmetov za dané študijné obdobie': ['Courses cancelled in this term', 'Počet zrušených předmětů za dané studijní období'],
  'Priemer z vyštudovaných predmetov za dané študijné obdobie': ['Average of courses completed in this term', 'Průměr z vystudovaných předmětů za dané studijní období'],
  'Priemer z vyštudovaných predmetov za dané študijné obdobie (vrátane neúspešne ukončených predmetov)': ['Average for this term including failed courses', 'Průměr z vystudovaných předmětů za dané studijní období (včetně neúspěšně ukončených předmětů)'],
  'Priemer z odštudovaných predmetov za akademický rok (vrátane neúspešne ukončených predmetov)': ['Average for the academic year including failed courses', 'Průměr z vystudovaných předmětů za akademický rok (včetně neúspěšně ukončených předmětů)'],

  // hodnotenie
  'Hárok': ['Item', 'Arch'], 'Minimum': ['Minimum', 'Minimum'], 'Maximum': ['Maximum', 'Maximum'], 'Body': ['Points', 'Body'],
  'Zatiaľ tu nie sú zadané žiadne body.': ['No points have been entered yet.', 'Zatím tu nejsou zadané žádné body.'],
  'pod minimom': ['below minimum', 'pod minimem'],
  'Súčet zadaných bodov': ['Total points entered', 'Součet zadaných bodů'],
  'Obyčajný súčet všetkých číselných hárkov': ['A plain sum of all numeric items', 'Prostý součet všech číselných archů'],
  'Dochádzku a nastavenie upozornení nájdeš cez „Pôvodná stránka“ hore.': ['Attendance and notification settings are under “Original page” above.', 'Docházku a nastavení upozornění najdeš přes „Původní stránka“ nahoře.'],

  // ostatné stránky
  'Nápoveda k tejto stránke': ['Help for this page', 'Nápověda k této stránce'],
  'Zatiaľ tu nič nie je.': ['Nothing here yet.', 'Zatím tu nic není.'],
  'Nevyplnené položky sú skryté ({n}).': ['Empty items are hidden ({n}).', 'Nevyplněné položky jsou skryté ({n}).'],
  'Aspoň 3 znaky': ['At least 3 characters', 'Alespoň 3 znaky'],

  // úvodná stránka
  'Prihlásiť sa do UIS': ['Log in to UIS', 'Přihlásit se do UIS'],
  'Vitaj v UIS': ['Welcome to UIS', 'Vítej v UIS'],
  'Skúšky, rozvrh, predmety aj známky nájdeš po prihlásení.': ['Log in to see your exams, timetable, courses and grades.', 'Zkoušky, rozvrh, předměty i známky najdeš po přihlášení.'],

  // verzia 1.0
  'Vzhľad': ['Appearance', 'Vzhled'],
  'Svetlý': ['Light', 'Světlý'],
  'Tmavý': ['Dark', 'Tmavý'],
  'Podľa zariadenia': ['Match device', 'Podle zařízení'],
  'Odhlásiť sa už nedá': ['Can no longer sign out', 'Odhlásit se už nelze'],
  'Plné': ['Full', 'Plné'],
  'Voľné miesta: {n}': ['Free seats: {n}', 'Volná místa: {n}'],
  'Na tento predmet už máš termín {d}': ['You already have a date for this course: {d}', 'Na tento předmět už máš termín {d}'],
  'V tento deň už máš skúšku: {s}': ['You already have an exam that day: {s}', 'V tento den už máš zkoušku: {s}'],
  'Voľné': ['Available', 'Volné'],
  'Zatiaľ nemáš prihlásený žiadny termín.': ['You are not signed up for any exam yet.', 'Zatím nemáš přihlášený žádný termín.'],
  'Teraz sa nedá prihlásiť na žiadny termín.': ['There is no exam you can sign up for right now.', 'Teď se nelze přihlásit na žádný termín.'],
  'Žiadne nedostupné termíny.': ['No unavailable dates.', 'Žádné nedostupné termíny.'],
  'Pozrieť voľné termíny': ['See available dates', 'Zobrazit volné termíny'],
  'Zobraziť termíny': ['Show dates', 'Zobrazit termíny'],
  'Hľadať termín, učiteľa, učebňu': ['Search date, teacher, room', 'Hledat termín, učitele, učebnu'],
  'minimum': ['minimum', 'minimum'],
  'práve teraz': ['now', 'právě teď'],
  'Deň': ['Day', 'Den'],
  'Skryť upozornenie': ['Hide notice', 'Skrýt upozornění'],
  'Nemáš prihlásenú žiadnu skúšku': ['You are not signed up for any exam', 'Nemáš přihlášenou žádnou zkoušku'],
  'Termíny, na ktoré sa dá prihlásiť': ['Dates you can sign up for', 'Termíny, na které se lze přihlásit'],
  'Pozrieť termíny': ['See dates', 'Zobrazit termíny'],
  'Najbližšia skúška': ['Next exam', 'Nejbližší zkouška'],
  'Hľadať v UIS': ['Search UIS', 'Hledat v UIS'],
  'Kam chceš ísť?': ['Where do you want to go?', 'Kam chceš jít?'],
  'Nič sa nenašlo.': ['Nothing found.', 'Nic se nenašlo.'],
  'Môj predmet': ['My course', 'Můj předmět'],
  'Viac': ['More', 'Více'],
  'Rýchle menu': ['Quick menu', 'Rychlé menu'],
  'Niečo ti tu chýba?': ['Missing something?', 'Něco ti tu chybí?'],
  'Späť na nový vzhľad': ['Back to the new look', 'Zpět na nový vzhled'],
  'Dochádzku a nastavenie upozornení nájdeš cez „Pôvodná stránka“ dole.': ['Attendance and notification settings are under “Original page” below.', 'Docházku a nastavení upozornění najdeš přes „Původní stránka“ dole.'],
  'Klikni na predmet a uvidíš učebňu, poznámky a informácie o predmete. Tlač do PDF je cez „Pôvodná stránka“ dole.': ['Click a course to see the room, notes and course details. PDF printing is under “Original page” below.', 'Klikni na předmět a uvidíš učebnu, poznámky a informace o předmětu. Tisk do PDF je přes „Původní stránka“ dole.'],
};

/* UIS2 – rozloženie UIS podľa AiS2.
 *
 * Zásady:
 *  - Údaje sa čítajú len zo stránok UIS, nikam inam sa nič neposiela.
 *  - Odkazy, ktoré niečo menia (prihlásenie, odhlásenie, stráženie...), sa nikdy nenačítajú samy.
 *  - Keď stránka nemá očakávanú štruktúru, ukáže sa pôvodný obsah v novom ráme.
 */
(() => {
  'use strict';
  const root = document.documentElement;
  // Značka na stránke, nie vo window: rozšírenie a používateľský skript sa vo window navzájom nevidia.
  if (root.hasAttribute('data-uis2')) return;
  root.setAttribute('data-uis2', '');

  const EMBED = window.self !== window.top;
  const OFF_KEY = 'uis2:vypnute';
  const S = '/auth/student/';
  const PUBLIC = location.pathname === '/' && !EMBED; // úvodná stránka UIS pred prihlásením
  const SIGNIN = location.pathname === '/system/login.pl'; // prihlásenie; UIS ho ukáže aj na /auth/, keď nie si prihlásený

  const INSTAGRAM = 'double_g.__'; // odkaz v ozname na domovskej stránke

  /* ---------- pomocné funkcie ---------- */

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* nevadí */ } },
  };

  // Starší názov nastavenia prenesieme pod nový.
  if (store.get('uis-po-starom:off')) { store.set(OFF_KEY, '1'); store.set('uis-po-starom:off', null); }

  /* ---------- jazyk ----------
   * UIS si jazyk nepamätá, drží ho len parameter lang v adrese. Voľbu si preto pamätáme my
   * a pridávame ju do odkazov. Stránky, ktoré kreslíme sami, čítame vždy po slovensky a prekladáme. */
  const LANG_KEY = 'uis2:lang';

  /* ---------- svetlý a tmavý vzhľad ---------- */
  const THEME_KEY = 'uis2:tema'; // light | dark | auto
  const nightly = matchMedia('(prefers-color-scheme: dark)');
  const theme = () => store.get(THEME_KEY) || 'light';
  const paintTheme = () => root.classList.toggle('po-dark', !EMBED && !store.get(OFF_KEY) && (theme() === 'dark' || (theme() === 'auto' && nightly.matches)));
  paintTheme();
  nightly.addEventListener?.('change', paintTheme);
  const themeItems = () => [['Vzhľad', null], ...[['Svetlý', 'light'], ['Tmavý', 'dark'], ['Podľa zariadenia', 'auto']]
    .map(([l, v]) => [l, () => { store.set(THEME_KEY, v); paintTheme(); }, () => v === theme()])];
  const picked = store.get(LANG_KEY);
  // Úvodná stránka má texty priamo z UIS, preto sa tam riadime jazykom, v ktorom prišla.
  const LANG = !PUBLIC && !SIGNIN && ['sk', 'en', 'cz'].includes(picked) ? picked : ({ cs: 'cz', en: 'en' }[root.lang] || 'sk');
  const DICT = globalThis.UIS2_DICT || {};
  const names = {}; // slovenský názov predmetu → anglický
  function t(s, vars) {
    let out = LANG === 'sk' ? s : (names[s] || DICT[s]?.[LANG === 'en' ? 0 : 1] || s);
    if (vars) for (const [k, v] of Object.entries(vars)) out = out.split(`{${k}}`).join(v);
    return out;
  }
  const OWN = /^\/auth\/(student\/(terminy_seznam|pruchod_studiem|list)\.pl|katalog\/rozvrhy_view\.pl)$/;
  const setLang = (url, code) => {
    const [base, hash] = String(url).split('#');
    const [path, q = ''] = base.split(/\?(.*)/s);
    const rest = q.split(/[;&]/).filter((x) => x && !/^lang=/.test(x));
    return `${path}?${[...rest, `lang=${code}`].join(';')}${hash ? `#${hash}` : ''}`;
  };
  function withLang(url) {
    if (!picked && LANG === 'sk') return url;
    let u;
    try { u = new URL(url, location.href); } catch { return url; }
    if (u.origin !== location.origin || !/^https?:$/.test(u.protocol) || !/^\/auth\/(.*(\.pl|\/))?$/.test(u.pathname) || isAction(u.href)) return url;
    return setLang(u.href, OWN.test(u.pathname) && !/[;?&]prubezne=/.test(u.search) ? 'sk' : LANG);
  }
  const go = (url) => location.assign(withLang(url));
  function carryLang() {
    const fix = (e) => {
      const a = e.target.closest?.('a[href]');
      if (!a || /^(#|javascript)/i.test(a.getAttribute('href'))) return;
      const to = withLang(a.href);
      if (to !== a.href) a.href = to;
    };
    for (const ev of ['pointerdown', 'click']) document.addEventListener(ev, fix, true);
    document.addEventListener('submit', (e) => {
      const f = e.target;
      if (!picked || LANG === 'sk' || $('[name="lang"]', f)) return;
      const to = new URL(f.getAttribute('action') || location.href, location.href);
      if (to.origin === location.origin && !OWN.test(to.pathname)) f.append(h('input', { type: 'hidden', name: 'lang', value: LANG }));
    }, true);
  }

  function h(tag, props, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : /^(title|aria-label|placeholder)$/.test(k) ? t(v) : v);
    }
    for (const kid of kids.flat(Infinity)) if (kid != null && kid !== false) e.append(typeof kid === 'string' ? t(kid) : kid);
    return e;
  }

  const ICONS = {
    home: 'M3 11 12 3l9 8v10h-6v-6H9v6H3z',
    book: 'M4 4h7v16H4zM13 4h7v16h-7zM15.5 8h2M15.5 11h2',
    exam: 'M4 6h9M4 12h9M4 18h6M15 16l2.5 2.5L22 13M16 5l4 4M20 5l-4 4',
    points: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
    stats: 'M4 4h16v16H4zM8 16v-4M12 16V8M16 16v-6',
    calendar: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',
    clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
    pen: 'M4 20l1-5L16 4l4 4L9 19zM14 6l4 4',
    paper: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
    cap: 'M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5',
    upload: 'M12 16V4M7 9l5-5 5 5M4 16v4h16v-4',
    euro: 'M18 6a7 7 0 1 0 0 12M3 10h10M3 14h10',
    bed: 'M3 6v13M3 16h18v3M21 16v-4a3 3 0 0 0-3-3h-7v7M7 12h.01',
    mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
    folder: 'M3 6h7l2 2h9v11H3z',
    board: 'M4 4h16v12H4zM8 20l4-4 4 4M8 8h8M8 12h5',
    people: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20c0-4 3-6 7-6s7 2 7 6M16 4a3.500 3.500 0 0 1 0 7M18 14c3 .5 4 3 4 6',
    person: 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-5 3-7 8-7s8 2 8 7',
    search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5',
    apps: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
    dots: 'M12 5h.01M12 12h.01M12 19h.01',
    menu: 'M4 6h16M4 12h16M4 18h16',
    close: 'M5 5l14 14M19 5 5 19',
    open: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
    down: 'M6 9l6 6 6-6',
    check: 'M5 12l5 5L20 7',
    plus: 'M12 5v14M5 12h14',
    info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 7h.01',
  };
  function icon(name, cls = '') {
    const NS = 'http://www.w3.org/2000/svg';
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('class', `po-i ${cls}`);
    s.setAttribute('aria-hidden', 'true');
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', ICONS[name] || ICONS.apps);
    s.append(p);
    return s;
  }

  const txt = (e) => (e ? e.textContent.replace(/\s+/g, ' ').trim() : '');
  const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  // UIS oddeľuje parametre bodkočiarkou, URLSearchParams ju nepozná.
  function params(url) {
    const q = String(url).split('?').slice(1).join(';');
    const out = {};
    for (const part of q.split('#')[0].split(/[;&?]/)) {
      const i = part.indexOf('=');
      if (i > 0) out[part.slice(0, i)] = decodeURIComponent(part.slice(i + 1));
    }
    return out;
  }
  const abs = (href, base = location.href) => new URL(href, base).href;

  // Parametre, ktoré na serveri niečo menia alebo generujú dokument.
  const ACTION = /(ihned|aktivace|email_on|email_off|_tisk=|logout|zmaz|smaz|uloz|odhlas|prihlas(it|eni)_|potvrd(it)?=)/i;
  const isAction = (url) => ACTION.test(url);

  async function load(url, lang = 'sk') {
    const u = abs(url, location.origin);
    if (new URL(u).origin !== location.origin || isAction(u)) throw new Error('Nepovolená adresa');
    const r = await fetch(picked || LANG !== 'sk' ? setLang(u, lang) : u, { credentials: 'same-origin' });
    if (!r.ok) throw new Error(`UIS odpovedal chybou ${r.status}`);
    const doc = new DOMParser().parseFromString(await r.text(), 'text/html');
    if (!doc.querySelector('main')) throw new Error('UIS vrátil neočakávanú stránku');
    // Relatívne odkazy sa musia vyhodnotiť podľa pôvodnej stránky.
    for (const a of doc.querySelectorAll('a[href]')) {
      const raw = a.getAttribute('href');
      if (!/^(javascript|mailto|tel|#)/i.test(raw)) a.setAttribute('href', abs(raw, u));
    }
    return doc;
  }

  /* ---------- čítanie údajov zo stránok ---------- */

  function columns(table) {
    const head = table.tHead?.rows[0] || table.rows[0];
    return head ? [...head.cells].map((c) => norm(txt(c))) : [];
  }

  const linkOf = (cell, test) => {
    const a = $$('a[href]', cell).find((x) => test(x.getAttribute('href')));
    return a ? abs(a.getAttribute('href')) : null;
  };

  function parseExams(doc) {
    const read = (id, mine) => {
      const t = doc.getElementById(id);
      if (!t) return null;
      const cols = columns(t);
      const at = (re) => cols.findIndex((c) => re.test(c));
      const ix = {
        code: at(/^kod/), subject: at(/^predmet/), date: at(/^datum/), room: at(/^kde/), kind: at(/^druh/),
        teacher: at(/^vypisal/), seats: at(/^prihlasenych/), type: at(/^typ/), limits: at(/^prihlasovanie od/), state: at(/^stav/),
      };
      if ([ix.code, ix.subject, ix.date, ix.seats].some((i) => i < 0)) return null;
      const out = [];
      for (const r of t.tBodies[0]?.rows || []) {
        const c = r.cells;
        const m = /(\d\d)\.(\d\d)\.(\d{4}) (\d\d):(\d\d)/.exec(txt(c[ix.date]));
        if (!m) continue;
        const seats = /(\d+)\s*\/\s*(\d+)/.exec(txt(c[ix.seats]));
        const limits = (txt(c[ix.limits]).match(/--|\d\d\.\d\d\.\d{4} \d\d:\d\d/g)) || [];
        const all = r;
        out.push({
          mine,
          when: new Date(+m[3], m[2] - 1, +m[1], +m[4], +m[5]),
          code: txt(c[ix.code]),
          subject: txt(c[ix.subject]),
          room: /neuveden/i.test(txt(c[ix.room])) ? '' : txt(c[ix.room]),
          kind: txt(c[ix.kind]),
          teacher: txt(c[ix.teacher]),
          type: $$('span[title]', c[ix.type]).map((s) => s.title).join(', '),
          taken: seats ? +seats[1] : null,
          cap: seats ? +seats[2] : null,
          from: limits[0], until: limits[1], outUntil: limits[2],
          ok: mine || /^Vhodn/i.test($('[title]', c[ix.state] || r)?.title || ''),
          links: {
            syllabus: linkOf(all, (u) => u.includes('syllabus.pl')),
            teacher: linkOf(all, (u) => u.includes('clovek.pl')),
            room: linkOf(all, (u) => u.includes('mistnosti')),
            info: linkOf(all, (u) => u.includes('terminy_info.pl')),
            detail: linkOf(all, (u) => u.includes('terminy_prihlaseni.pl')),
            signIn: linkOf(all, (u) => u.includes('prihlasit_ihned')),
            signOut: linkOf(all, (u) => u.includes('odhlasit_ihned')),
            reason: linkOf(all, (u) => u.includes('zobraz_duvod')),
            watch: linkOf(all, (u) => u.includes('aktivace')),
          },
        });
      }
      return out;
    };
    const mine = read('table_1', true);
    const open = read('table_2', false);
    if (!mine && !open) return null;
    return [...(mine || []), ...(open || [])].sort((a, b) => a.when - b.when);
  }

  function parseTimetable(doc) {
    const table = $$('main table', doc).find((t) => /^Deň$/.test(txt(t.rows[0]?.cells[0])) && $('.rozvrh-pred,.rozvrh-cvic', t));
    if (!table) return null;
    const times = [];
    let pos = 0;
    for (const c of table.rows[0].cells) {
      if (/\d/.test(txt(c))) times.push({ at: pos, label: txt(c).replace(/\./g, ':').replace('-', ' – ') });
      pos += c.colSpan;
    }
    // Poznámky pod rozvrhom: číslo → text.
    const notes = {};
    for (const row of $$('main table', doc).filter((t) => t !== table).flatMap((t) => [...t.rows])) {
      const m = /^\((\d+)\)$/.exec(txt(row.cells[0]));
      if (m && row.cells[1]) notes[m[1]] = txt(row.cells[1]);
    }
    const body = txt($('main', doc));
    const span = /Platnosť:\s*(\d+\.\s*\d+\.\s*\d{4})\s*-\s*(\d+\.\s*\d+\.\s*\d{4})/.exec(body);
    const days = [];
    for (const row of [...table.rows].slice(1)) {
      let p = 0;
      for (const c of row.cells) {
        if (c === row.cells[0] && c.classList.contains('zahlavi')) {
          days.push({ name: txt(c), items: [] });
        } else if (/rozvrh-/.test(c.className) && days.length) {
          const start = c === row.cells[0] ? 1 : p;
          const links = $$('a', c);
          const by = (re) => links.find((a) => re.test(a.getAttribute('href') || ''));
          const subj = by(/syllabus/);
          days[days.length - 1].items.push({
            at: start,
            time: (times.filter((t) => t.at <= start).pop() || {}).label || '',
            lecture: c.classList.contains('rozvrh-pred'),
            subject: subj ? txt(subj) : txt(c),
            room: txt(by(/mistnost/)),
            teacher: txt(by(/clovek/)),
            href: subj ? abs(subj.getAttribute('href')) : null,
            roomHref: by(/mistnost/) ? abs(by(/mistnost/).getAttribute('href')) : null,
            teacherHref: by(/clovek/) ? abs(by(/clovek/).getAttribute('href')) : null,
            notes: (txt($('sup', c)).match(/\d+/g) || []).map((n) => notes[n]).filter(Boolean),
          });
        }
        p += c.colSpan;
      }
    }
    days.forEach((d) => d.items.sort((a, b) => a.at - b.at));
    return { days, from: span ? toDate(span[1]) : null, to: span ? toDate(span[2]) : null };
  }

  const toDate = (t) => { const m = /(\d+)\.\s*(\d+)\.\s*(\d{4})/.exec(t); return m ? new Date(+m[3], m[2] - 1, +m[1]) : null; };
  const midnight = (d = new Date()) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

  function holiday(d) {
    const fixed = {
      '1.1': 'Deň vzniku SR', '6.1': 'Zjavenie Pána', '1.5': 'Sviatok práce', '8.5': 'Deň víťazstva nad fašizmom', '5.7': 'Sviatok sv. Cyrila a Metoda',
      '29.8': 'Výročie SNP', '15.9': 'Sedembolestná Panna Mária', '1.11': 'Sviatok všetkých svätých', '24.12': 'Štedrý deň', '25.12': 'Prvý sviatok vianočný', '26.12': 'Druhý sviatok vianočný',
    };
    const y = d.getFullYear(); // Veľká noc podľa Gaussovho výpočtu
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, k = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
    const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - k - (c % 4)) % 7, m = Math.floor((a + 11 * k + 22 * l) / 451);
    const n = k + l - 7 * m + 114;
    const easter = new Date(y, Math.floor(n / 31) - 1, (n % 31) + 1);
    const diff = Math.round((midnight(d) - easter) / 864e5);
    return fixed[`${d.getDate()}.${d.getMonth() + 1}`] || (diff === -2 ? 'Veľký piatok' : diff === 1 ? 'Veľkonočný pondelok' : null);
  }

  const freeDates = (l) => l.notes.filter((n) => /voľn|nekoná|odpad/i.test(n)).flatMap((n) => (n.match(/\d+\.\s*\d+\.\s*\d{4}/g) || []).map((x) => +toDate(x)));

  // Čo sa v daný deň naozaj učí: platnosť rozvrhu, sviatky a voľné dni.
  function lessonsOn(tt, date) {
    const d = midnight(date);
    if (tt.from && d < tt.from) return { state: 'before', items: [] };
    if (tt.to && d > tt.to) return { state: 'after', items: [] };
    const hol = holiday(d);
    if (hol) return { state: 'holiday', why: hol, items: [] };
    const all = tt.days.find((x) => x.name === DAYS[d.getDay()])?.items || [];
    const items = all.filter((l) => !freeDates(l).includes(+d));
    return { state: all.length && !items.length ? 'free' : 'ok', items };
  }
  function nextLessons(tt, date) {
    const d = midnight(date);
    if (tt.from && d < tt.from) d.setTime(+tt.from - 864e5);
    for (let i = 0; i < 21; i++) {
      d.setDate(d.getDate() + 1);
      const r = lessonsOn(tt, d);
      if (r.state === 'after') return null;
      if (r.items.length) return { date: new Date(d), items: r.items };
    }
    return null;
  }

  function parseSubjects(doc) {
    const t = $$('main table', doc).find((x) => {
      const c = columns(x);
      return c.includes('kod') && c.includes('predmet') && c.includes('povinnost');
    });
    if (!t) return null;
    const cols = columns(t);
    const get = (r, re) => r.cells[cols.findIndex((c) => re.test(c))];
    return [...(t.tBodies[0]?.rows || [])].filter((r) => r.cells.length === cols.length).map((r) => ({
      code: txt(get(r, /^kod/)),
      name: txt(get(r, /^predmet$/)),
      duty: $('[title]', get(r, /^povinnost/))?.title || txt(get(r, /^povinnost/)) || 'ostatné',
      lang: txt(get(r, /^jaz/)),
      attempt: txt(get(r, /^pokus/)),
      result: txt(get(r, /^vysledok/)),
      date: txt(get(r, /^zadane/)),
      credits: txt(get(r, /^kredity/)),
      syllabus: linkOf(r, (u) => u.includes('syllabus.pl')),
    }));
  }

  function parseStats(doc) {
    const t = $$('main table', doc).find((x) => /štatistick/i.test(txt(x.rows[0])) && x.rows.length > 3);
    if (!t) return null;
    return [...t.rows].slice(1).filter((r) => r.cells.length === 2).map((r) => [txt(r.cells[0]), txt(r.cells[1])]);
  }

  function parseSheets(doc) {
    // Hárky idú za sebou: tučný názov, Maximum/Minimum ako text a tabuľka s bodmi, ak sú zadané.
    const start = $$('main table.portal_menu', doc).pop();
    const out = [];
    let cur = null;
    for (let n = start?.nextSibling; n; n = n.nextSibling) {
      const s = n.textContent.replace(/\s+/g, ' ').trim();
      if (n.nodeName === 'B' && s) { cur = { title: s, max: '', min: '', points: '' }; out.push(cur); continue; }
      if (!cur || !s) continue;
      if (n.nodeName === 'TABLE') {
        const bi = columns(n).indexOf('body');
        const vals = bi < 0 ? [] : [...n.rows].slice(1).map((r) => txt(r.cells[bi])).filter(Boolean);
        cur.points = vals.join(' + ');
        cur.list = vals;
        continue;
      }
      const max = /Maximum:\s*(-?[\d.,]+)/.exec(s);
      const min = /Minimum:\s*(-?[\d.,]+)/.exec(s);
      if (max) cur.max = max[1];
      if (min) cur.min = min[1];
    }
    return out.filter((x) => x.points);
  }

  // Bunka → riadky textu (UIS oddeľuje položky cez <br> a vnorené tabuľky).
  function lines(cell) {
    if (!cell) return [];
    const c = cell.cloneNode(true);
    $$('script,style', c).forEach((x) => x.remove());
    $$('br,tr,p,li,div', c).forEach((x) => x.after('\n'));
    $$('td', c).forEach((x) => x.after(' '));
    return c.textContent.split('\n').map((x) => x.replace(/\s+/g, ' ').trim()).filter(Boolean);
  }
  const UNSET = /^(--.*--|neuveden[éýáo]?|not stated|not specified|nie je zadan[áéý]|není zadán[aoy]?|-+)$/i;

  function parseSyllabus(doc) {
    const t = $$('main table:not(.portal_menu)', doc).find((x) => /Názov predmetu/.test(txt(x)) && !x.parentElement.closest('table'));
    if (!t) return null;
    const out = [];
    let head = null;
    for (const r of t.rows) {
      const label = txt(r.cells[0]);
      if (r.cells.length === 2) { out.push([label.replace(/:$/, ''), lines(r.cells[1])]); head = null; }
      else if (/:$/.test(label) && $('b', r.cells[0])) { head = [label.replace(/:$/, ''), []]; out.push(head); }
      else if (head && label) head[1].push(...lines(r.cells[0]));
    }
    return out.map(([k, v]) => [k, v.filter((x) => !UNSET.test(x))]).filter(([, v]) => v.length);
  }

  /* ---------- odkazy a štúdium ---------- */

  // Štúdium a obdobie si držíme z adresy, aby sa pri prepnutí nestratili.
  const here = params(location.href);
  const study = (path) => (here.studium && here.obdobi ? `${path}?studium=${here.studium};obdobi=${here.obdobi}` : path);

  function userId() {
    const a = $('.user-info a[href*="clovek.pl"]');
    return a ? params(a.getAttribute('href')).id : null;
  }
  function timetableUrl() {
    const id = userId();
    return id
      ? `/auth/katalog/rozvrhy_view.pl?rozvrh_student_obec=1;zobraz=1;format=html;rozvrh_student=${id}`
      : `${S}moje_studium.pl`;
  }

  // Prvá skupina je vždy na očiach (na mobile dolná lišta), ostatné sa rozbaľujú.
  const NAV = () => [
    ['', [
      ['home', 'Domov', '/auth/'],
      ['exam', 'Skúšky', study(`${S}terminy_seznam.pl`)],
      ['calendar', 'Rozvrh', timetableUrl()],
      ['points', 'Priebežné hodnotenie', study(`${S}list.pl`)],
      ['book', 'Predmety', study(`${S}pruchod_studiem.pl`)],
      ['pen', 'Zápis predmetov', study(`${S}registrace.pl`)],
    ]],
    ['Moje štúdium', [
      ['paper', 'Záverečná práca', study(`${S}zp_temata.pl`)],
      ['cap', 'Štátne skúšky', study(`${S}vysledky_sz.pl`)],
      ['upload', 'Odovzdávanie prác', study(`${S}odevzdavarny.pl`)],
      ['person', 'Prehľad štúdií', study(`${S}moje_studium.pl`)],
      ['info', 'Informácie o štúdiu', study(`${S}studium.pl`)],
      ['check', 'Kontrola plánu', study('/auth/studijni/studijni_povinnosti.pl')],
      ['people', 'Spolužiaci', study(`${S}spoluzaci.pl`)],
      ['board', 'Rozpisy tém', study(`${S}temata_prihlasovani.pl`)],
    ]],
    ['Administratíva', [
      ['euro', 'Školné a poplatky', study(`${S}financovani.pl`)],
      ['euro', 'Štipendiá', study(`${S}vypl_stip_student.pl`)],
      ['paper', 'Potvrdenie o štúdiu', study(`${S}potvrzeni_o_studiu.pl`)],
      ['pen', 'Žiadosti', study(`${S}zadosti_na_studijni.pl`)],
      ['bed', 'Ubytovanie', '/auth/uskm/koleje_index.pl'],
    ]],
    ['Komunikácia', [
      ['mail', 'Pošta', '/auth/posta/slozka.pl'],
      ['folder', 'Dokumenty', '/auth/dok_server/'],
      ['board', 'Nástenka', '/auth/vyveska/index.pl'],
    ]],
    ['Vyhľadávanie', [
      ['people', 'Vyhľadávanie osôb', '/auth/lide/'],
      ['search', 'Register predmetov', '/auth/katalog/'],
      ['stats', 'Študijné programy', '/auth/katalog/plany.pl'],
      ['cap', 'Absolventi', '/auth/lide/absolventi.pl'],
    ]],
  ];

  /* ---------- okná v stránke ---------- */

  let lastFocus = null;
  function closeLayer(layer) {
    layer.remove();
    if (!$('.po-layer')) root.classList.remove('po-lock');
    lastFocus?.focus?.();
  }
  function layer(cls, label, build) {
    lastFocus = document.activeElement;
    const box = h('div', { class: `po-dialog ${cls}`, role: 'dialog', 'aria-modal': 'true', 'aria-label': label, tabindex: '-1' });
    const lay = h('div', { class: 'po-layer', onclick: (e) => { if (e.target === lay) closeLayer(lay); } }, box);
    lay.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); closeLayer(lay); return; }
      if (e.key !== 'Tab') return;
      const f = $$('a[href],button,iframe,input', box);
      if (!f.length) return;
      if (e.shiftKey && (document.activeElement === f[0] || document.activeElement === box)) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });
    build(box, () => closeLayer(lay));
    document.body.append(lay);
    root.classList.add('po-lock');
    ($('[data-focus]', box) || box).focus();
  }

  // Klikateľná celá karta; odkazy a tlačidlá v nej fungujú samostatne.
  function clickable(el, act) {
    el.classList.add('po-click');
    el.addEventListener('click', (e) => { if (!e.target.closest('a,button,.po-menu') && !String(getSelection())) act(); });
    return el;
  }

  const facts = (rows) => h('dl', { class: 'po-facts' }, rows.filter((r) => r && r[1]).map(([k, v]) => [h('dt', {}, k), h('dd', {}, v)]));

  // Prehľadný detail predmetu: najprv hodina a miesto, potom to podstatné z informačného listu.
  function openSubject(name, url, lesson) {
    layer('po-dialog-page po-dialog-info', name, (box, close) => {
      const sub = (label, href) => (href && label ? h('button', { class: 'po-linkbtn', type: 'button', onclick: () => openDialog(href, label) }, label) : label);
      box.append(
        h('div', { class: 'po-dialog-head' },
          h('h2', {}, name),
          h('button', { class: 'po-iconbtn', type: 'button', title: 'Zavrieť', 'aria-label': 'Zavrieť', onclick: close }, icon('close'))),
        h('div', { class: 'po-dialog-body', tabindex: '0' },
          lesson ? h('section', { class: `po-lessoninfo ${lesson.lecture ? 'po-lecture' : ''}` }, facts([
            ['Kedy', `${t(FULL_DAY[lesson.day] || '')} ${lesson.time}`.trim()],
            ['Učebňa', sub(lesson.room, lesson.roomHref) || 'neuvedená'],
            ['Vyučujúci', sub(lesson.teacher, lesson.teacherHref)],
            ['Typ', lesson.lecture ? 'prednáška' : 'cvičenie'],
            ['Poznámky', lesson.notes.length ? lesson.notes.map((n) => h('div', {}, n)) : null],
          ])) : null,
          url ? lazy(load(url).then(parseSyllabus), (rows) => {
            if (!rows) throw new Error('štruktúra');
            const take = (re) => { const i = rows.findIndex(([k]) => re.test(k)); return i < 0 ? null : rows.splice(i, 1)[0][1]; };
            const list = (v) => v && v.map((x) => h('div', {}, x));
            take(/^Vysoká škola/); take(/^Názov predmetu/); take(/^Fakulta/);
            const main = [
              ['Kód', list(take(/^Kód/))], ['Kredity', list(take(/kreditov/i))], ['Rozsah', list(take(/rozsah/i))],
              ['Jazyk', list(take(/^Jazyk/))], ['Podmieňujúce predmety', list(take(/^Podmieňujúce/))],
            ];
            const teachers = take(/^Vyučujúci/);
            const changed = take(/poslednej zmeny/); const approved = take(/^Schválil/);
            return [h('h3', {}, 'O predmete'), facts(main),
              rows.map(([k, v]) => [h('h3', {}, k), v.map((x) => h('p', {}, x))]),
              teachers ? h('details', { class: 'po-more-details' }, h('summary', {}, `${t('Všetci vyučujúci')} (${teachers.length})`), h('ul', {}, teachers.map((x) => h('li', {}, x)))) : null,
              h('p', { class: 'po-muted' }, [changed && `${t('Zmenené')} ${changed[0]}`, approved && `${t('schválil')}: ${approved[0]}`].filter(Boolean).join(', ')),
              h('a', { class: 'po-more', href: url }, 'Celý informačný list')];
          }, url) : null));
    });
  }

  function openDialog(url, title) {
    if (/\/syllabus\.pl\?/.test(url)) { openSubject(title, url); return; }
    layer('po-dialog-page', title, (box, close) => {
      const frame = h('iframe', { src: withLang(url), title });
      frame.addEventListener('load', () => {
        // Keď doplnok nespustí skript vo vnorenom okne, upravíme ho odtiaľto.
        const doc = frame.contentDocument;
        if (globalThis.UIS2_BOOT && doc?.body && !doc.documentElement.hasAttribute('data-uis2')) {
          const s = doc.createElement('script');
          s.textContent = globalThis.UIS2_BOOT;
          doc.head.append(s);
        }
        box.classList.add('po-ready');
      });
      box.append(
        h('div', { class: 'po-dialog-head' },
          h('h2', {}, title),
          h('a', { class: 'po-iconbtn', href: url, title: 'Otvoriť na celú stránku', 'aria-label': 'Otvoriť na celú stránku' }, icon('open')),
          h('button', { class: 'po-iconbtn', type: 'button', title: 'Zavrieť', 'aria-label': 'Zavrieť', onclick: close }, icon('close'))),
        h('div', { class: 'po-bar' }), frame);
    });
  }

  function confirmGo({ title, lines, yes, danger, url }) {
    layer('po-dialog-ask', title, (box, close) => {
      box.append(
        h('h2', {}, title),
        h('div', { class: 'po-ask-body' }, lines.filter(Boolean).map((l) => h('p', {}, l))),
        h('div', { class: 'po-ask-actions' },
          h('button', { class: 'po-btn', type: 'button', onclick: close }, 'Späť'),
          h('button', {
            class: `po-btn po-btn-main ${danger ? 'po-btn-danger' : ''}`,
            type: 'button',
            onclick: (e) => { e.currentTarget.disabled = true; location.assign(url); },
          }, yes)));
    });
  }

  let openMenu = null;
  // Odhlásenie na jeden klik: odošle to isté, čo tlačidlo na potvrdzovacej stránke UIS.
  function signOut() {
    const f = h('form', { method: 'post', action: '/auth/system/logout.pl', hidden: true }, h('input', { type: 'hidden', name: 'odhlaseni', value: 'Odhlásiť sa' }));
    document.body.append(f);
    f.submit();
  }

  function menuButton(items, label = 'Ďalšie možnosti', cls = '') {
    const usable = items.filter(Boolean);
    const btn = h('button', { class: `po-iconbtn ${cls}`, type: 'button', 'aria-haspopup': 'true', 'aria-expanded': 'false', 'aria-label': label, title: label }, icon('dots', 'po-i-dots'));
    const list = h('div', { class: 'po-menu', hidden: true });
    const fill = () => list.replaceChildren(...usable.map((x) => [x[0], x[1], typeof x[2] === 'function' ? x[2]() : x[2]]).map(([text, act, on]) => (text === '-' ? h('hr', {}) : act == null ? h('div', { class: 'po-menu-head' }, text) : typeof act === 'string'
      ? h('a', { href: act, class: on ? 'po-current' : '', 'aria-current': on ? 'true' : null }, text)
      : h('button', { type: 'button', class: on ? 'po-current' : '', 'aria-current': on ? 'true' : null, onclick: () => { hide(); act(); } }, text))));
    const hide = () => { list.hidden = true; btn.setAttribute('aria-expanded', 'false'); openMenu = null; };
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const was = list.hidden;
      openMenu?.();
      if (was) { fill(); list.hidden = false; btn.setAttribute('aria-expanded', 'true'); openMenu = hide; }
    });
    return usable.length ? h('div', { class: 'po-menuwrap' }, btn, list) : null;
  }

  /* ---------- stavebné kocky ---------- */

  const badge = (text, cls = '') => h('span', { class: `po-badge ${cls}` }, text);
  const empty = (text) => h('p', { class: 'po-empty' }, text);
  const dialogLink = (text, url, title, cls = '') => (url
    ? h('a', { class: cls, href: url, onclick: (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); e.stopPropagation(); openDialog(url, title || text); } }, text)
    : h('span', { class: cls }, text));

  function panel(title, count, open, ...body) {
    return h('details', { class: 'po-panel', open },
      h('summary', {}, h('span', {}, title), count != null ? h('span', { class: 'po-count' }, String(count)) : null, icon('down', 'po-i-down')),
      h('div', { class: 'po-panel-body' }, body));
  }

  // Panel, ktorý sa naplní po načítaní; chyba ostane len v ňom.
  function lazy(promise, render, fallbackUrl) {
    const slot = h('div', { class: 'po-slot', 'aria-busy': 'true' }, h('div', { class: 'po-bar' }));
    promise.then((d) => {
      const out = render(d);
      slot.replaceChildren(...[out].flat(Infinity).filter(Boolean));
    }).catch(() => {
      slot.replaceChildren(h('p', { class: 'po-empty' }, 'Toto sa nepodarilo načítať. ', fallbackUrl ? h('a', { href: fallbackUrl }, 'Otvoriť stránku v UIS') : null));
    }).finally(() => slot.removeAttribute('aria-busy'));
    return slot;
  }

  // Výber štúdia a obdobia: ovláda pôvodný formulár UIS.
  function studyPicker(main) {
    const form = $$('form', main).find((f) => $('select[name="studium"]', f) && $('select[name="obdobi"]', f));
    if (!form) return null;
    const path = location.pathname;
    const mk = (name, label) => {
      const src = $(`select[name="${name}"]`, form);
      const sel = h('select', { 'aria-label': label }, [...src.options].map((o) => {
        const n = h('option', { value: o.value }, txt(o));
        n.selected = o.selected;
        return n;
      }));
      return sel;
    };
    const st = mk('studium', 'Štúdium');
    const ob = mk('obdobi', 'Obdobie');
    ob.addEventListener('change', () => go(`${path}?studium=${st.value};obdobi=${ob.value}`));
    st.addEventListener('change', () => go(`${path}?studium=${st.value}`));
    return h('div', { class: 'po-picker' }, st.options.length > 1 ? st : null, ob);
  }

  const DAYS = ['Ne', 'Po', 'Ut', 'St', 'Št', 'Pi', 'So'];
  const pad = (n) => String(n).padStart(2, '0');
  const dateLabel = (d) => `${t(DAYS[d.getDay()])} ${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`;
  const timeLabel = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;

  function untilLabel(d) {
    const a = new Date(); a.setHours(0, 0, 0, 0);
    const b = new Date(d); b.setHours(0, 0, 0, 0);
    const n = Math.round((b - a) / 864e5);
    if (n < 0) return '';
    if (n === 0) return t('dnes');
    if (n === 1) return t('zajtra');
    return t(n < 5 ? 'o {n} dni' : 'o {n} dní', { n });
  }

  const examLines = (x) => [
    h('strong', {}, `${x.code} – ${t(x.subject)}`),
    `${dateLabel(x.when)}, ${timeLabel(x.when)}${x.room ? `, ${x.room}` : ''}`,
    x.teacher ? `${t('Vypísal')}: ${x.teacher}` : null,
    x.cap != null ? `${t('Obsadenosť')}: ${x.taken}/${x.cap}` : null,
    x.outUntil && x.outUntil !== '--' ? t('Odhlásiť sa dá do {d}', { d: x.outUntil }) : null,
  ];

  function examCard(x, mine = []) {
    const full = x.cap != null && x.taken >= x.cap;
    const same = !x.mine && mine.find((m) => m.code === x.code);
    const clash = !x.mine && !same && mine.find((m) => +midnight(m.when) === +midnight(x.when));
    let action;
    if (x.mine) {
      action = x.links.signOut
        ? h('button', { class: 'po-btn po-btn-out', type: 'button', onclick: () => confirmGo({ title: 'Odhlásiť sa z termínu?', lines: examLines(x), yes: 'Odhlásiť sa z termínu', danger: true, url: x.links.signOut }) }, 'Odhlásiť sa')
        : h('span', { class: 'po-muted' }, 'Odhlásiť sa už nedá');
    } else if (x.links.signIn) {
      action = h('button', { class: 'po-btn po-btn-main', type: 'button', onclick: () => confirmGo({ title: 'Prihlásiť sa na termín?', lines: examLines(x), yes: 'Prihlásiť sa', url: x.links.signIn }) }, 'Prihlásiť sa');
    } else {
      action = h('span', { class: 'po-btn po-btn-off po-static' }, full ? 'Obsadené' : 'Nedostupné');
    }
    const seats = x.mine ? h('span', { class: 'po-in' }, icon('check'), 'Prihlásený')
      : x.cap != null ? h('span', { class: `po-seats ${full ? 'po-full' : ''}`, title: `${t('Prihlásení / kapacita')}: ${x.taken}/${x.cap}` }, full ? 'Plné' : t('Voľné miesta: {n}', { n: x.cap - x.taken })) : h('span', {});
    const card = h('article', { class: `po-exam ${x.mine ? 'po-mine' : ''}` },
      h('span', { class: 'po-time' }, timeLabel(x.when)),
      h('div', { class: 'po-exam-main' },
        h('h3', {}, dialogLink(`${x.code} – ${t(x.subject)}`, x.links.info || x.links.syllabus, 'Podrobnosti o termíne')),
        h('p', {}, [t(x.kind), x.room, x.teacher].filter(Boolean).join(' · ')),
        x.mine ? (x.outUntil && x.outUntil !== '--' ? h('p', { class: 'po-muted' }, t('Odhlásiť sa dá do {d}', { d: x.outUntil })) : null)
          : x.until && x.until !== '--' ? h('p', { class: 'po-muted' }, `${t('prihlasovanie do')}: ${x.until}`) : null,
        same ? h('p', { class: 'po-hint' }, t('Na tento predmet už máš termín {d}', { d: dateLabel(same.when) })) : null,
        clash ? h('p', { class: 'po-hint' }, t('V tento deň už máš skúšku: {s}', { s: t(clash.subject) })) : null),
      seats,
      action,
      menuButton([
        x.links.info && ['Podrobnosti o termíne', () => openDialog(x.links.info, 'Podrobnosti o termíne')],
        x.links.syllabus && ['Informačný list predmetu', () => openDialog(x.links.syllabus, x.subject)],
        x.links.teacher && [`${t('Vyučujúci')}: ${x.teacher}`, () => openDialog(x.links.teacher, x.teacher)],
        x.links.room && [`${t('Miestnosť')}: ${x.room}`, () => openDialog(x.links.room, x.room)],
        x.links.reason && ['Prečo sa nedá prihlásiť', x.links.reason],
        x.links.watch && ['Strážiť voľné miesto', () => confirmGo({ title: 'Strážiť uvoľnenie termínu?', lines: [...examLines(x).slice(0, 2), 'UIS ti dá vedieť, keď sa miesto uvoľní.'], yes: 'Strážiť', url: x.links.watch })],
        x.links.detail && ['Otvoriť v UIS', x.links.detail],
      ]));
    return x.links.info ? clickable(card, () => openDialog(x.links.info, 'Podrobnosti o termíne')) : card;
  }

  /* ---------- obrazovky ---------- */

  // Ovládanie, ktoré patrí vedľa nadpisu stránky.
  const withActions = (actions, content) => Object.assign(content, { actions: actions.filter(Boolean) });

  function viewExams(main) {
    const exams = parseExams(document);
    if (!exams) return null;
    const mine = exams.filter((x) => x.mine && x.when > new Date());
    const TABS = [
      ['mine', 'Moje', (x) => x.mine, 'Zatiaľ nemáš prihlásený žiadny termín.'],
      ['open', 'Voľné', (x) => !x.mine && x.ok, 'Teraz sa nedá prihlásiť na žiadny termín.'],
      ['closed', 'Nedostupné', (x) => !x.mine && !x.ok, 'Žiadne nedostupné termíny.'],
    ];
    const kept = (() => { try { return sessionStorage.getItem('uis2:skusky'); } catch { return null; } })();
    const state = { tab: TABS.some(([k]) => k === kept) ? kept : mine.length ? 'mine' : 'open', subject: '', q: '' };
    const list = h('div', { class: 'po-exams', 'aria-live': 'polite' });
    const draw = () => {
      const q = norm(state.q);
      const [, , fits, none] = TABS.find(([k]) => k === state.tab);
      const rows = exams.filter((x) => fits(x)
        && (!state.subject || x.code === state.subject)
        && (!q || norm(`${x.code} ${x.subject} ${t(x.subject)} ${x.teacher} ${x.room} ${dateLabel(x.when)}`).includes(q)));
      list.replaceChildren();
      let day = null;
      let group;
      for (const x of rows) {
        const d = dateLabel(x.when);
        if (d !== day) {
          day = d;
          group = h('div', { class: 'po-day-items' });
          list.append(h('section', { class: 'po-day' }, h('h2', {}, d, h('small', {}, untilLabel(x.when))), group));
        }
        group.append(examCard(x, mine));
      }
      if (!rows.length) {
        const other = !q && !state.subject && state.tab === 'mine' && exams.some(TABS[1][2]);
        list.append(h('div', { class: 'po-blank' }, h('p', {}, q || state.subject ? 'Tomuto výberu nezodpovedá žiadny termín.' : none),
          other ? h('button', { class: 'po-btn po-btn-main', type: 'button', onclick: () => pick('open') }, 'Pozrieť voľné termíny') : null));
      }
    };
    const bar = h('div', { class: 'po-seg', role: 'group', 'aria-label': 'Zobraziť termíny' }, TABS.map(([k, label, f]) => h('button', {
      type: 'button', 'data-tab': k, onclick: () => pick(k),
    }, h('span', {}, label), h('b', {}, String(exams.filter(f).length)))));
    const pick = (k) => {
      state.tab = k;
      try { sessionStorage.setItem('uis2:skusky', k); } catch { /* nevadí */ }
      $$('button', bar).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tab === k)));
      draw();
    };
    const subjects = [...new Map(exams.map((x) => [x.code, x.subject]))].sort((a, b) => a[1].localeCompare(b[1], 'sk'));
    const tabs = $$('table.portal_menu', main)[1];
    pick(state.tab);
    return withActions([studyPicker(main), calendarButton(null, exams)], ['Skúšky',
      bar,
      h('div', { class: 'po-toolbar' },
        h('input', { type: 'search', placeholder: 'Hľadať termín, učiteľa, učebňu', 'aria-label': 'Filter termínov', oninput: (e) => { state.q = e.target.value; draw(); } }),
        subjects.length > 1 ? h('select', { 'aria-label': 'Predmet', onchange: (e) => { state.subject = e.target.value; draw(); } },
          h('option', { value: '' }, 'Všetky predmety'), subjects.map(([c, n]) => h('option', { value: c }, n))) : null),
      list,
      tabs ? h('p', { class: 'po-links' }, $$('td:not(.active) a', tabs).map((a) => h('a', { href: a.href }, txt(a)))) : null,
    ]);
  }

  function viewSubjects(main) {
    const subjects = parseSubjects(document);
    if (!subjects) return null;
    const groups = new Map();
    for (const s of subjects) groups.set(s.duty, [...(groups.get(s.duty) || []), s]);
    const rank = (d) => (/^povinný$/i.test(d) ? 0 : /^povinne/i.test(d) ? 1 : 2);
    const names = { 0: 'Povinné predmety', 1: 'Povinne voliteľné predmety' };
    const stats = parseStats(document);
    const pick = (re) => stats?.find(([k]) => re.test(k))?.[1];
    const tabs = $$('table.portal_menu', main)[1];
    return withActions([studyPicker(main)], ['Predmety',
      stats ? h('div', { class: 'po-tiles', id: 'prehlady' }, [
        ['Zapísané kredity', pick(/zapísaných kreditov/i)],
        ['Získané kredity', pick(/získaných kreditov/i)],
        ['Absolvované predmety', pick(/vyštudovaných predmetov za/i)],
        ['Priemer', pick(/^Priemer z vyštudovaných predmetov za dané študijné obdobie$/i)],
      ].filter(([, v]) => v != null).map(([k, v]) => h('div', { class: 'po-tile' }, h('strong', {}, v), h('span', {}, k)))) : null,
      [...groups].sort((a, b) => rank(a[0]) - rank(b[0])).map(([duty, items]) => h('section', {},
        h('h2', { class: 'po-section' }, names[rank(duty)] || duty, h('small', {}, String(items.length))),
        items.map((s) => clickable(h('article', { class: 'po-subject' },
          h('div', {}, h('h3', {}, dialogLink(s.name, s.syllabus, s.name)), h('p', { class: 'po-muted' }, `${s.code}${s.lang ? ` (${s.lang.toUpperCase()})` : ''}`)),
          h('div', { class: 'po-badges' },
            s.credits ? badge(`${s.credits}K`) : null,
            s.attempt ? badge(`${s.attempt}. ${t('pokus')}`) : null,
            s.result ? badge(s.result, 'po-result') : badge('zatiaľ bez známky', 'po-soft')),
          menuButton([
            s.syllabus && ['Informačný list predmetu', () => openDialog(s.syllabus, s.name)],
            ['Termíny skúšok', study(`${S}terminy_seznam.pl`)],
            ['Priebežné hodnotenie', study(`${S}list.pl`)],
          ])), () => s.syllabus && openSubject(s.name, s.syllabus))))),
      stats ? panel('Všetky štatistiky za obdobie', null, false, h('table', { class: 'po-table' }, h('tbody', {}, stats.map(([k, v]) => h('tr', {}, h('td', {}, k), h('td', {}, v)))))) : null,
      tabs ? h('p', { class: 'po-links' }, $$('td:not(.active) a', tabs).map((a) => h('a', { href: a.href }, txt(a)))) : null,
    ]);
  }

  function viewGrades(main) {
    if (here.prubezne) return null;
    const rows = $$('main table tr').map((r) => {
      const subj = $('a[href*="syllabus.pl"]', r);
      const grade = $('a[href*="prubezne"]', r);
      return subj && grade ? { name: txt(subj), href: grade.href, syllabus: subj.href } : null;
    }).filter(Boolean);
    if (!rows.length) return null;
    const num = (s) => { const n = parseFloat(String(s ?? '').replace(',', '.')); return Number.isFinite(n) ? n : null; };
    const fmt = (n) => String(Math.round(n * 100) / 100).replace('.', ',');
    return withActions([studyPicker(main)], ['Priebežné hodnotenie',
      rows.map((s) => {
        const m = /^(\S+)\s+(.*)$/.exec(s.name) || [null, '', s.name];
        return h('article', { class: 'po-grade' },
          h('h3', {}, dialogLink(m[2], s.href, m[2]), h('small', {}, ` – ${m[1]}`)),
          lazy(load(s.href).then(parseSheets), (items) => {
            if (!items.length) return empty('Zatiaľ tu nie sú zadané žiadne body.');
            const nums = items.flatMap((i) => (i.list || []).map(num)).filter((n) => n != null);
            const dec = (v) => String(v).replace(/\./g, ',');
            return h('table', { class: 'po-table po-points' },
              h('colgroup', {}, h('col'), h('col', { class: 'po-c' })),
              h('thead', {}, h('tr', {}, ['Hárok', 'Body'].map((x) => h('th', { scope: 'col' }, x)))),
              h('tbody', {}, items.map((i) => {
                const got = i.list?.length === 1 ? num(i.points) : null;
                const low = got != null && num(i.min) != null && got < num(i.min);
                return h('tr', {},
                  h('td', {}, i.title, num(i.min) ? h('small', {}, `${t('minimum')} ${dec(i.min)}`) : null),
                  h('td', { class: low ? 'po-low' : '' }, dec(i.points), num(i.max) ? h('span', { class: 'po-of' }, ` / ${dec(i.max)}`) : null,
                    low ? h('small', {}, 'pod minimom') : null,
                    got != null && num(i.max) > 0 ? h('i', { class: 'po-meter', 'aria-hidden': 'true' }, h('i', { style: `width:${Math.max(0, Math.min(100, (got / num(i.max)) * 100))}%` })) : null));
              })),
              nums.length > 1 ? h('tfoot', {}, h('tr', {}, h('td', { title: 'Obyčajný súčet všetkých číselných hárkov' }, 'Súčet zadaných bodov'), h('td', {}, fmt(nums.reduce((a, b) => a + b, 0))))) : null);
          }, s.href));
      }),
      h('p', { class: 'po-muted' }, 'Dochádzku a nastavenie upozornení nájdeš cez „Pôvodná stránka“ dole.'),
    ]);
  }

  const FULL_DAY = { Po: 'Pondelok', Ut: 'Utorok', St: 'Streda', Št: 'Štvrtok', Pi: 'Piatok', So: 'Sobota', Ne: 'Nedeľa' };
  const lessonCard = (l, day, live) => {
    const open = () => openSubject(l.subject, l.href, { ...l, day });
    const m = /(\d+):(\d+)\D+(\d+):(\d+)/.exec(l.time);
    const n = new Date(), min = n.getHours() * 60 + n.getMinutes();
    const now = live && m && min >= m[1] * 60 + +m[2] && min <= m[3] * 60 + +m[4];
    return clickable(h('article', { class: `po-lesson ${l.lecture ? 'po-lecture' : ''} ${now ? 'po-now' : ''}` },
      h('span', { class: 'po-muted' }, l.time, now ? h('b', {}, 'práve teraz') : null),
      h('h3', {}, h('button', { class: 'po-linkbtn', type: 'button', onclick: open }, l.subject)),
      h('p', { class: 'po-room' }, l.room || t('učebňa neuvedená')),
      h('p', {}, l.teacher),
      h('small', {}, l.lecture ? 'prednáška' : 'cvičenie')), open);
  };
  const shortDate = (d) => `${d.getDate()}. ${d.getMonth() + 1}. ${d.getFullYear()}`;

  /* ---------- export do kalendára (.ics) ---------- */

  const stamp = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
  const TZ = 'Europe/Bratislava';

  function icsText(events) {
    const esc = (v) => String(v).replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1').replace(/\r?\n/g, '\\n');
    // Riadok môže mať najviac 75 bajtov, pokračovanie sa začína medzerou.
    const fold = (line) => {
      const enc = new TextEncoder();
      let out = '', size = 0;
      for (const ch of line) {
        const n = enc.encode(ch).length;
        if (size + n > 73) { out += '\r\n '; size = 1; }
        out += ch; size += n;
      }
      return out;
    };
    const now = `${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`;
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//UIS2//EUBA//SK', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
      'BEGIN:VTIMEZONE', `TZID:${TZ}`,
      'BEGIN:DAYLIGHT', 'TZOFFSETFROM:+0100', 'TZOFFSETTO:+0200', 'TZNAME:CEST', 'DTSTART:19700329T020000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU', 'END:DAYLIGHT',
      'BEGIN:STANDARD', 'TZOFFSETFROM:+0200', 'TZOFFSETTO:+0100', 'TZNAME:CET', 'DTSTART:19701025T030000', 'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU', 'END:STANDARD',
      'END:VTIMEZONE',
      ...events.flatMap((e) => ['BEGIN:VEVENT', `UID:${e.uid}@uis2`, `DTSTAMP:${now}`,
        `DTSTART;TZID=${TZ}:${stamp(e.start)}`, `DTEND;TZID=${TZ}:${stamp(e.end)}`,
        e.until && `RRULE:FREQ=WEEKLY;UNTIL=${e.until.toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`,
        ...(e.skip || []).map((d) => `EXDATE;TZID=${TZ}:${stamp(d)}`),
        `SUMMARY:${esc(e.title)}`, e.room && `LOCATION:${esc(e.room)}`, e.note && `DESCRIPTION:${esc(e.note)}`,
        'END:VEVENT'].filter(Boolean)),
      'END:VCALENDAR', ''].map(fold).join('\r\n');
  }

  // Jedna hodina = jedna týždenná udalosť; sviatky a voľné dni sú z nej vynechané.
  function lessonEvents(tt) {
    if (!tt.from || !tt.to) return [];
    return tt.days.flatMap((day) => day.items.map((l) => {
      const m = /(\d+):(\d+)\D+(\d+):(\d+)/.exec(l.time);
      if (!m) return null;
      const taught = [], off = [];
      for (const d = midnight(tt.from); d <= tt.to; d.setDate(d.getDate() + 1)) {
        if (DAYS[d.getDay()] !== day.name) continue;
        (holiday(d) || freeDates(l).includes(+d) ? off : taught).push(new Date(d));
      }
      if (!taught.length) return null;
      const at = (d, hh, mm) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), +hh, +mm);
      const last = taught[taught.length - 1];
      return {
        uid: `${params(l.href || '').predmet || norm(l.subject).replace(/\W+/g, '-')}-${DAYS.indexOf(day.name)}-${m[1]}${m[2]}-${stamp(tt.from).slice(0, 8)}`,
        start: at(taught[0], m[1], m[2]), end: at(taught[0], m[3], m[4]), until: at(last, 23, 0),
        skip: off.filter((d) => d > taught[0] && d < last).map((d) => at(d, m[1], m[2])),
        title: `${t(l.subject)} (${t(l.lecture ? 'prednáška' : 'cvičenie')})`,
        room: l.room, note: [l.teacher, ...l.notes].filter(Boolean).join('\n'),
      };
    })).filter(Boolean);
  }

  const examEvents = (exams) => Promise.all(exams.map(async (x) => {
    let min = 0;
    try { min = +(/Dĺžka konania akcie:\s*(\d+)\s*min/.exec(txt($('main', await load(x.links.info)))) || [])[1] || 0; } catch { /* dĺžka nie je nutná */ }
    return {
      uid: `skuska-${params(x.links.info || '').termin || x.code}-${stamp(x.when)}`,
      start: x.when, end: new Date(+x.when + (min || 60) * 6e4),
      title: `${t('Skúška')}: ${t(x.subject)}`, room: x.room,
      note: [x.code, x.teacher, min ? '' : t('Dĺžka skúšky nie je v UIS uvedená.')].filter(Boolean).join('\n'),
    };
  }));

  function saveFile(name, text) {
    const url = URL.createObjectURL(new Blob([text], { type: 'text/calendar;charset=utf-8' }));
    const a = h('a', { href: url, download: name, hidden: true });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }

  function calendarDialog(ttReady, examsReady) {
    layer('po-dialog-ask', t('Export do kalendára'), (box, close) => {
      const body = lazy(Promise.all([ttReady().catch(() => null), examsReady().catch(() => null)]), ([tt, all]) => {
        const lessons = tt ? lessonEvents(tt) : [];
        const exams = (all || []).filter((x) => x.mine && x.when > new Date());
        const over = tt?.to && midnight() > tt.to;
        const row = (label, note, on, off) => {
          const i = h('input', { type: 'checkbox', checked: on && !off, disabled: off });
          return [i, h('label', { class: 'po-check' }, i, h('span', {}, label, h('small', {}, note)))];
        };
        const [a, rowA] = row('Rozvrh výučby', !lessons.length ? 'Rozvrh sa nepodarilo prečítať.' : `${shortDate(tt.from)} – ${shortDate(tt.to)}${over ? `, ${t('už sa skončila')}` : ''}`, !over, !lessons.length);
        const [b, rowB] = row('Moje skúšky', exams.length ? `${t('Počet termínov')}: ${exams.length}` : 'Nemáš prihlásený žiadny termín.', true, !exams.length);
        const save = h('button', { class: 'po-btn po-btn-main', type: 'button' }, 'Stiahnuť súbor');
        const sync = () => { save.disabled = !a.checked && !b.checked; };
        a.addEventListener('change', sync); b.addEventListener('change', sync); sync();
        save.addEventListener('click', async () => {
          save.disabled = true;
          try {
            saveFile('UIS2-kalendar.ics', icsText([...(a.checked ? lessons : []), ...(b.checked ? await examEvents(exams) : [])]));
            close();
          } catch (e) { console.warn('[UIS2]', e); save.disabled = false; save.textContent = t('Skúsiť znova'); }
        });
        return [rowA, rowB,
          h('p', { class: 'po-muted' }, matchMedia('(hover: none)').matches
            ? 'Stiahnutý súbor otvor a pridaj všetky udalosti do kalendára.'
            : 'Na iPhone si súbor pošli cez AirDrop alebo e-mail, otvor ho a pridaj všetky udalosti. Na Macu ho stačí otvoriť v Kalendári.'),
          h('div', { class: 'po-ask-actions' }, h('button', { class: 'po-btn', type: 'button', onclick: close }, 'Späť'), save)];
      });
      box.append(h('h2', {}, 'Export do kalendára'), body);
    });
  }
  const calendarButton = (tt, exams) => h('button', {
    class: 'po-btn', type: 'button',
    onclick: () => calendarDialog(
      () => (tt ? Promise.resolve(tt) : load(timetableUrl()).then(parseTimetable)),
      () => (exams ? Promise.resolve(exams) : load(`${S}terminy_seznam.pl`).then(parseExams))),
  }, icon('calendar'), 'Do kalendára');

  function viewTimetable() {
    const tt = parseTimetable(document);
    if (!tt) return null;
    const now = midnight();
    const running = (!tt.from || now >= tt.from) && (!tt.to || now <= tt.to);
    const today = running ? DAYS[now.getDay()] : null;
    const free = [...new Set(tt.days.flatMap((d) => d.items.flatMap(freeDates)))].sort((a, b) => a - b).map((x) => shortDate(new Date(x)));
    const state = tt.to && now > tt.to ? 'Výučba sa už skončila.' : tt.from && now < tt.from ? t('Výučba sa začne {d}.', { d: untilLabel(tt.from) }) : 'Výučba práve prebieha.';
    const own = /^Osobný rozvrh/.test(txt($('#titulek h1')));
    const live = today ? new Set(lessonsOn(tt, now).items) : new Set();
    // Na mobile sa ukazuje jeden deň, na počítači celý týždeň.
    const first = tt.days.find((d) => d.name === today) || tt.days.find((d) => d.items.length) || tt.days[0];
    const week = h('div', { class: 'po-week' }, tt.days.map((d) => h('section', { class: `${d.name === today ? 'po-today' : ''} ${d === first ? 'po-shown' : ''}`, 'data-day': d.name },
      h('h2', {}, FULL_DAY[d.name] || d.name),
      d.items.length ? d.items.map((l) => lessonCard(l, d.name, live.has(l))) : empty('Voľno'))));
    const days = h('div', { class: 'po-seg po-days', role: 'group', 'aria-label': 'Deň' }, tt.days.map((d) => h('button', {
      type: 'button', 'aria-pressed': String(d === first), 'aria-label': FULL_DAY[d.name],
      onclick: (e) => {
        $$('button', days).forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
        $$('section', week).forEach((x) => x.classList.toggle('po-shown', x.dataset.day === d.name));
      },
    }, h('span', {}, d.name), h('b', {}, String(d.items.length)))));
    return withActions([own ? calendarButton(tt, null) : null], [own ? 'Rozvrh' : txt($('#titulek h1')) || 'Rozvrh',
      tt.from && tt.to ? h('div', { class: `po-period ${running ? 'po-running' : ''}` },
        h('strong', {}, `${t('Výučba')} ${shortDate(tt.from)} – ${shortDate(tt.to)}`), h('span', {}, state),
        free.length ? h('span', {}, `${t('Voľno')}: ${free.join(', ')}`) : null) : null,
      days, week,
      h('p', { class: 'po-muted' }, 'Klikni na predmet a uvidíš učebňu, poznámky a informácie o predmete. Tlač do PDF je cez „Pôvodná stránka“ dole.'),
    ]);
  }

  function todayPanel(tt, doc) {
    const now = new Date();
    const r = lessonsOn(tt, now);
    const day = DAYS[now.getDay()];
    const out = [];
    if (r.items.length) out.push(...r.items.map((l) => lessonCard(l, day, true)));
    else if (r.state === 'after') {
      out.push(empty(t('Výučba sa skončila {d}, dnes sa neučí.', { d: shortDate(tt.to) })));
      const link = $$('main a[href*="harmonogram.pl"]', doc)[0];
      if (link) {
        out.push(lazy(load(link.href).then((d) => {
          const row = $$('main tr', d).find((x) => /Skúškové obdobie/.test(txt(x)));
          return row ? txt(row).match(/\d+\. ?\d+\. ?\d{4}/g) : null;
        }), (p) => (p?.length >= 2 ? h('p', { class: 'po-period' }, h('strong', {}, 'Skúškové obdobie'), h('span', {}, `${shortDate(toDate(p[p.length - 2]))} – ${shortDate(toDate(p[p.length - 1]))}`)) : [])));
      }
    } else if (r.state === 'before') out.push(empty(t('Výučba sa začne {d}.', { d: shortDate(tt.from) })));
    else if (r.state === 'holiday') out.push(empty(t('Dnes je sviatok ({why}), neučí sa.', { why: t(r.why) })));
    else if (r.state === 'free') out.push(empty('Dnes je podľa rozvrhu voľný deň.'));
    else out.push(empty('Dnes nemáš žiadnu výučbu.'));
    if (!r.items.length && r.state !== 'after') {
      const n = nextLessons(tt, now);
      if (n) out.push(h('h3', { class: 'po-nextday' }, `${t('Najbližšie')}: ${dateLabel(n.date)}`), ...n.items.map((l) => lessonCard(l, DAYS[n.date.getDay()])));
    }
    return out;
  }

  // Zoznam všetkých aplikácií z domovskej stránky UIS.
  const parseApps = (main) => $$('[id^="sekce-"]', main).map((s) => {
    const links = $$('.polozky li a', s);
    const walker = document.createTreeWalker(s, NodeFilter.SHOW_TEXT);
    let title = '';
    while (!title && walker.nextNode()) {
      const n = walker.currentNode;
      if (n.textContent.trim() && !n.parentElement.closest('a,script,style')) title = n.textContent.trim();
    }
    return { title, links };
  }).filter((s) => s.links.length);

  /* ---------- oznam autora ----------
   * Ukáže sa na domovskej stránke po každom novom otvorení UIS a po 10 sekundách sa schová.
   * Pri prechádzaní medzi stránkami sa už neukazuje. Koniec odpočtu si pamätá len táto karta. */
  const AUTHOR_KEY = 'uis2:oznam';
  const AUTHOR_SECONDS = 10;
  const tab = {
    get(k) { try { return sessionStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { v === null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v); } catch { /* nevadí */ } },
  };
  function freshVisit() {
    if (EMBED) return;
    const how = performance.getEntriesByType?.('navigation')[0]?.type;
    const outside = !document.referrer.startsWith(`${location.origin}/`);
    if (PUBLIC || $('#loginform') || how === 'reload' || (outside && how !== 'back_forward')) tab.set(AUTHOR_KEY, null);
  }
  function authorBar() {
    let end = Number(tab.get(AUTHOR_KEY)) || 0;
    if (end && end <= Date.now()) return null;
    const left = () => Math.min(AUTHOR_SECONDS, Math.max(0, Math.ceil((end - Date.now()) / 1000)));
    const count = h('span', { class: 'po-author-count', 'aria-hidden': 'true' }, String(end ? left() : AUTHOR_SECONDS));
    const bar = h('aside', { class: 'po-author' },
      h('p', {}, h('strong', {}, 'UIS2'), ` ${t('je neoficiálny rebrand školského UIS. Máš pripomienku alebo návrh? Napíš mi na')} `,
        h('a', { href: `https://www.instagram.com/${INSTAGRAM}/`, target: '_blank', rel: 'noopener noreferrer' }, 'Instagram'), '.'),
      count);
    const run = () => {
      if (!end) { end = Date.now() + AUTHOR_SECONDS * 1000; tab.set(AUTHOR_KEY, String(end)); }
      const timer = setInterval(() => {
        count.textContent = String(left());
        if (left()) return;
        clearInterval(timer);
        bar.style.height = `${bar.offsetHeight}px`;
        requestAnimationFrame(() => requestAnimationFrame(() => bar.classList.add('po-author-gone')));
        setTimeout(() => bar.remove(), 450);
      }, 200);
    };
    // Na karte otvorenej na pozadí začne odpočet, až keď ju človek uvidí.
    if (!document.hidden) run();
    else {
      const seen = () => { if (!document.hidden) { document.removeEventListener('visibilitychange', seen); run(); } };
      document.addEventListener('visibilitychange', seen);
    }
    return bar;
  }

  /* ---------- nová verzia ----------
   * Raz za deň sa pozrieme na číslo verzie na GitHube. Nič sa tam neposiela.
   * Tampermonkey sa aktualizuje sám, tam sa nepýtame. */
  const REPO = 'gavostar/uis2';
  const VERSION = typeof UIS2_VERSION === 'string' ? UIS2_VERSION : globalThis.chrome?.runtime?.getManifest?.().version;
  const newer = (a, b) => {
    const [x, y] = [a, b].map((v) => v.split('.').map(Number));
    const i = [0, 1, 2].find((n) => (x[n] || 0) !== (y[n] || 0));
    return i !== undefined && (x[i] || 0) > (y[i] || 0);
  };
  function updateBox() {
    const slot = h('div', { class: 'po-update-slot' });
    if (!VERSION || (typeof GM_info !== 'undefined' && GM_info?.scriptHandler === 'Tampermonkey')) return slot;
    const today = new Date().toDateString();
    const show = (v) => {
      if (!/^\d+(\.\d+)+$/.test(v || '') || !newer(v, VERSION) || store.get('uis2:neskor') === `${v} ${today}`) return;
      slot.replaceChildren(h('div', { class: 'po-alert po-notice po-update', role: 'status' },
        h('div', {}, h('strong', {}, 'Je tu nová verzia UIS 2'),
          h('p', {}, h('a', { href: `https://github.com/${REPO}/blob/main/AKTUALIZACIA.md`, target: '_blank', rel: 'noopener noreferrer' }, 'Ako aktualizovať'))),
        h('button', { class: 'po-iconbtn', type: 'button', title: 'Pripomenúť zajtra', 'aria-label': 'Pripomenúť zajtra', onclick: () => { store.set('uis2:neskor', `${v} ${today}`); slot.replaceChildren(); } }, icon('close'))));
    };
    const [day, known] = (store.get('uis2:verzia') || '').split('|');
    show(known);
    if (day !== today) {
      fetch(`https://raw.githubusercontent.com/${REPO}/main/stiahnut/uis2.meta.js`, { credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-cache' })
        .then((r) => (r.ok ? r.text() : ''))
        .then((s) => { const v = /@version\s+([\d.]+)/.exec(s)?.[1]; if (v) { store.set('uis2:verzia', `${today}|${v}`); show(v); } })
        .catch(() => { /* bez internetu sa nič nedeje */ });
    }
    return slot;
  }

  // Prečítané upozornenie sa dá skryť; keď UIS pošle iné, ukáže sa znova.
  function noticeBox(notes) {
    const text = notes.map(txt).join('|');
    let id = 0;
    for (const ch of text) id = (id * 31 + ch.codePointAt(0)) | 0;
    if (!text || store.get('uis2:skryte') === String(id)) return null;
    const box = h('div', { class: 'po-alert po-notice' },
      h('div', {}, h('strong', {}, 'Upozornenie z UIS'), notes.map((n) => h('p', {}, n.matches('a') ? h('a', { href: n.href }, txt(n)) : txt(n)))),
      h('button', { class: 'po-iconbtn', type: 'button', title: 'Skryť upozornenie', 'aria-label': 'Skryť upozornenie', onclick: () => { store.set('uis2:skryte', String(id)); box.remove(); } }, icon('close')));
    return box;
  }

  function viewHome(main) {
    const portal = `${S}moje_studium.pl`;
    const examsUrl = `${S}terminy_seznam.pl`;
    const notes = $$('.zasadka a, .uis_msg', main);
    const sections = parseApps(main);
    if (!sections.length) return null;

    const portalDoc = load(portal);
    return ['Domov',
      authorBar(),
      updateBox(),
      noticeBox(notes),
      h('div', { class: 'po-two' },
        h('section', { class: 'po-card' }, lazy(load(examsUrl).then(parseExams), (all) => {
          if (!all) throw new Error('štruktúra');
          const [x, ...next] = all.filter((e) => e.mine && e.when > new Date());
          const free = all.filter((e) => !e.mine && e.ok).length;
          if (!x) return h('div', { class: 'po-hero po-hero-none' }, h('h2', {}, 'Nemáš prihlásenú žiadnu skúšku'), h('p', {}, free ? `${t('Termíny, na ktoré sa dá prihlásiť')}: ${free}` : 'Teraz sa nedá prihlásiť na žiadny termín.'), h('a', { class: 'po-btn', href: examsUrl }, 'Pozrieť termíny'));
          return [
            clickable(h('div', { class: 'po-hero' },
              h('p', { class: 'po-hero-top' }, h('span', {}, 'Najbližšia skúška'), h('b', {}, untilLabel(x.when))),
              h('h2', {}, dialogLink(x.subject, x.links.info, 'Podrobnosti o termíne')),
              h('p', {}, [dateLabel(x.when), timeLabel(x.when), x.room].filter(Boolean).join(' · '))), () => x.links.info && openDialog(x.links.info, 'Podrobnosti o termíne')),
            next.length ? h('ul', { class: 'po-next' }, next.map((e) => h('li', {},
              h('div', {}, dialogLink(e.subject, e.links.info, 'Podrobnosti o termíne'), h('p', { class: 'po-muted' }, [dateLabel(e.when), timeLabel(e.when), e.room].filter(Boolean).join(' · '))),
              badge(untilLabel(e.when), 'po-soft')))) : null,
            h('a', { class: 'po-more', href: examsUrl }, 'Všetky termíny a prihlasovanie')];
        }, examsUrl)),
        panel(`${t('Dnešný rozvrh')}, ${dateLabel(new Date())}`, null, true, lazy(Promise.all([load(timetableUrl()).then(parseTimetable), portalDoc]), ([tt, doc]) => {
          if (!tt) throw new Error('štruktúra');
          return [todayPanel(tt, doc), h('a', { class: 'po-more', href: timetableUrl() }, 'Celý rozvrh')];
        }, timetableUrl()))),
      h('section', { class: 'po-study' }, lazy(portalDoc, (doc) => {
        const table = $$('main table', doc).find((x) => /Stav štúdia/.test(txt(x.rows[0])));
        const sub = txt($$('main #titulek b, main form b', doc)[0]);
        const link = (re, fb) => $$('main a[href]', doc).find((a) => re.test(a.getAttribute('href')))?.href || fb;
        return [
          h('header', {}, h('h2', {}, sub || 'Moje štúdium'), menuButton([
            ['Informácie o štúdiu', link(/student\/studium\.pl/, portal)],
            ['Kontrola plánu', link(/studijni_povinnosti/, portal)],
            ['Školné a poplatky', link(/financovani\.pl/, `${S}financovani.pl`)],
            ['Štipendiá', link(/vypl_stip/, portal)],
            ['Mobility', link(/podani_prihlasky/, portal)],
            ['Harmonogram akademického roka', link(/harmonogram\.pl/, portal)],
          ], 'Ďalšie položky štúdia')),
          h('div', { class: 'po-quick' }, [
            ['points', 'Priebežné hodnotenie', link(/student\/list\.pl/, `${S}list.pl`)],
            ['pen', 'Zápis predmetov', link(/registrace\.pl/, `${S}registrace.pl`)],
            ['paper', 'Záverečná práca', link(/zp_temata/, `${S}zp_temata.pl`)],
            ['euro', 'Školné a poplatky', link(/financovani\.pl/, `${S}financovani.pl`)],
            ['paper', 'Potvrdenie o štúdiu', `${S}potvrzeni_o_studiu.pl`],
            ['calendar', 'Harmonogram roka', link(/harmonogram\.pl/, portal)],
          ].map(([i, l, u]) => h('a', { href: u }, icon(i), l))),
          table && table.rows.length > 2 ? h('a', { class: 'po-more', href: portal }, 'Prepnúť na iné štúdium') : null,
        ];
      }, portal)),
      panel('Všetky aplikácie UIS', sections.reduce((n, s) => n + s.links.length, 0), false,
        h('div', { class: 'po-all' }, sections.map((s) => h('section', {}, h('h3', {}, s.title), h('ul', {}, s.links.map((a) => h('li', {}, h('a', { href: a.href }, txt(a))))))))),
    ];
  }

  const VIEWS = [
    [/^\/auth\/(index\.pl)?$/, viewHome],
    [/\/student\/terminy_seznam\.pl$/, viewExams],
    [/\/student\/pruchod_studiem\.pl$/, viewSubjects],
    [/\/student\/list\.pl$/, viewGrades],
    [/\/katalog\/rozvrhy_view\.pl$/, viewTimetable],
  ];

  /* ---------- upratanie ostatných stránok ---------- */

  const quick = (links) => h('div', { class: 'po-quick' }, links.map((a) => h('a', { href: a.href, target: a.getAttribute('target') }, icon(quickIcon(a.href)), txt(a) || a.title)));
  const quickIcon = (u) => [[/rozvrh|harmonogram|tydnu/, 'calendar'], [/financ|stip|bank/, 'euro'], [/tisk|potvrz|zadost/, 'paper'], [/sz\.pl/, 'cap'], [/ankety/, 'points'], [/stud_odd|clovek/, 'person'], [/kolej|uskm|ubyt/, 'bed'], [/int\//, 'open']].find(([re]) => re.test(u))?.[1] || 'paper';

  function tidy(main, heading) {
    main.classList.add('po-tidy');
    const title = $('#titulek', main);
    const h1 = title && $('h1', title);
    if (h1 && heading && (/^(Portál študenta|Portál studenta|Student's portal)$/.test(txt(h1)) || norm(txt(h1)) === norm(heading) || !EMBED)) h1.classList.add('po-hide');

    // Hlavné záložky portálu sú už v ľavom menu.
    for (const t of $$('table.portal_menu', main)) {
      if ($('a[href*="moje_studium.pl"]', t) && $('a[href*="pruchod_studiem.pl"]', t)) t.classList.add('po-hide');
    }

    // Dlhé návody do jednej zbalenej nápovedy na konci stránky.
    const help = $$('div.small', main).filter((d) => txt(d).length > 90 && !$('input,select,table,button,textarea', d) && !/v súčasnej dobe|v současné době|^currently/i.test(txt(d)) && !d.closest('td'));
    if (help.length && !EMBED) main.append(h('details', { class: 'po-help' }, h('summary', {}, 'Nápoveda k tejto stránke'), help));
    else if (EMBED) help.forEach((d) => d.classList.add('po-hide'));

    // Ponuky s ikonami → rovnaké dlaždice ako na domovskej stránke.
    const menu = $('#menitko', main);
    if (menu) {
      const secs = $$('.polozky-obal', menu).map((x) => [txt($('.sekce-nadpis b', x)), $$('.polozky li a', x)]).filter(([, l]) => l.length);
      if (secs.length) {
        menu.before(...secs.flatMap(([t, l]) => [h('h2', { class: 'po-h2' }, t), quick(l)]));
        menu.classList.add('po-hide');
      }
    }
    for (const row of $$('.rada-ikon', main)) {
      const links = $$('a.app-ikona', row);
      if (!links.length) continue;
      row.before(quick(links));
      row.closest('table')?.classList.add('po-wide');
      row.classList.add('po-hide');
    }
    for (const t of $$('table:not([id]):not(.portal_menu)', main)) {
      const cells = [...t.rows].flatMap((x) => [...x.cells]).filter((c) => txt(c));
      const links = cells.map((c) => $$('a[href]', c));
      if (cells.length < 1 || t.tHead || $('input,select,table,.zahlavi', t)) continue;
      if (cells.every((c, i) => links[i].length === 1 && $('.uf-icon', links[i][0]) && txt(links[i][0]) === txt(c))) {
        t.before(quick(links.flat()));
        t.classList.add('po-hide');
      }
    }

    for (const tb of $$('table:not(.portal_menu)', main)) {
      if (tb.classList.contains('po-hide') || $('table,.rozvrh-pred,.rozvrh-cvic', tb)) continue;
      const rows = [...(tb.tBodies[0]?.rows || [])];
      const head = $('.zahlavi', tb) || tb.tHead;
      const data = rows.filter((x) => !$('.zahlavi', x) && !x.classList.contains('zahlavi'));
      if (head && data.length <= 1 && /^(Nenájden|Nebol|Nebyl|Nenalezen|Žiadn|Žádn|No suitable|No .* found)/i.test(txt(data[0]))) {
        tb.classList.add('po-hide');
        tb.after(h('p', { class: 'po-empty po-emptybox' }, 'Zatiaľ tu nič nie je.'));
        for (let p = tb.previousElementSibling; p && /jstm-toolbox|clm_main/.test(p.className); p = p.previousElementSibling) p.classList.add('po-hide');
        continue;
      }
      if (head) { tb.classList.add('po-data'); continue; }
      const kv = rows.filter((x) => x.cells.length >= 2 && /:$/.test(txt(x.cells[0])) && !$('input:not([type="hidden"]),select,textarea', x));
      if (kv.length && kv.length >= rows.length * 0.6) {
        tb.classList.add('po-kv');
        let n = 0;
        kv.forEach((x) => { if (UNSET.test(txt(x.cells[1]))) { x.classList.add('po-hide'); n++; } });
        if (n) tb.after(h('p', { class: 'po-muted' }, t('Nevyplnené položky sú skryté ({n}).', { n })));
      }
    }

    // „Nič sa nenašlo“ nie je chyba, preto nemá byť červené.
    for (const m of $$('.uis_msg', main)) {
      m.classList.add('po-msg');
      if (/nebol|nebyl|nie sú|nejsou|žiadn|žádn|preposielanie|přeposílání|^No |have been (found|paid)|are forwarded/i.test(txt(m))) m.classList.add('po-msg-calm');
    }
    for (const b of $$(':scope > b, :scope > form > b', main)) if (txt(b) && txt(b).length < 140 && !b.closest('#titulek')) b.classList.add('po-h2');
    for (const l of $$('.uisLegendTitle', main)) [...l.childNodes].filter((n) => n.nodeType === 3 && /otvorí|otevře|show\/hide/.test(n.textContent)).forEach((n) => n.remove());

    for (const i of $$('input.uisSearchInput', main)) {
      i.form?.classList.add('po-search');
      if (!i.placeholder) i.placeholder = t('Aspoň 3 znaky');
    }
    if (/\/posta\/slozka\.pl$/.test(location.pathname)) {
      const t = $('form > table', main);
      t?.classList.add('po-mail');
      const start = t && $$('tr', t).find((x) => /^(Legenda|Key|Legend):?$/.test(txt(x)));
      for (let x = start; x; x = x.nextElementSibling) x.classList.add('po-hide');
      $$('.uf-icon.xl', t || main).forEach((x) => x.classList.add('po-hide'));
    }

    // Po presune nápovedy ostávajú prázdne riadky; <br> medzi textom necháme.
    const inline = (n) => n && (n.nodeType === 3 || /^(A|B|I|SPAN|INPUT|SELECT|LABEL|IMG|BUTTON|SMALL|BIG)$/.test(n.nodeName)) && !n.classList?.contains('po-h2');
    for (const br of $$(':scope > br, :scope > form > br', main)) {
      let n = br.previousSibling;
      while (n && n.nodeType !== 1 && !n.textContent.trim()) n = n.previousSibling;
      if (!inline(n)) br.classList.add('po-hide');
    }
  }

  /* ---------- hľadanie: skratka na ktorúkoľvek časť UIS ---------- */

  const ALSO = {
    'Skúšky': 'terminy zapis na skusku prihlasenie exam', 'Rozvrh': 'hodiny vyuka timetable', 'Predmety': 'znamky kredity priemer index', 'Priebežné hodnotenie': 'body zapocet pisomka',
    'Školné a poplatky': 'platba peniaze', 'Potvrdenie o štúdiu': 'tlacivo navsteva skoly', 'Ubytovanie': 'internat', 'Pošta': 'mail spravy', 'Záverečná práca': 'bakalarka diplomovka',
  };
  let searchData = null;
  function openSearch() {
    if ($('.po-layer')) return;
    if (root.classList.contains('po-nav-open')) $('.po-burger').click();
    layer('po-dialog-search', t('Hľadať v UIS'), (box, close) => {
      const items = NAV().flatMap(([g, list]) => list.map(([i, label, href]) => ({ icon: i, label: t(label), group: t(g || 'Hlavné menu'), href, also: `${label} ${ALSO[label] || ''}` })));
      let shown = [], at = 0;
      const list = h('div', { class: 'po-results' });
      const input = h('input', { type: 'search', 'data-focus': true, placeholder: 'Kam chceš ísť?', 'aria-label': 'Hľadať v UIS', autocomplete: 'off', oninput: () => { at = 0; draw(); } });
      const mark = () => $$('a', list).forEach((a, i) => { a.classList.toggle('po-on-it', i === at); if (i === at) a.scrollIntoView({ block: 'nearest' }); });
      const draw = () => {
        const words = norm(input.value).split(/\s+/).filter(Boolean);
        const first = (x) => (words.length && norm(x.label).startsWith(words[0]) ? 0 : 1);
        shown = items.filter((x) => words.every((w) => norm(`${x.label} ${x.group} ${x.also || ''}`).includes(w)))
          .sort((a, b) => first(a) - first(b)).slice(0, words.length ? 12 : 6);
        list.replaceChildren(...shown.map((x) => h('a', {
          href: withLang(x.href),
          onclick: (e) => { if (!x.act || e.metaKey || e.ctrlKey) return; e.preventDefault(); close(); x.act(); },
        }, icon(x.icon), h('span', {}, x.label), h('small', {}, x.group))));
        if (!shown.length) list.append(empty('Nič sa nenašlo.'));
        mark();
      };
      input.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); at = Math.max(0, Math.min(shown.length - 1, at + (e.key === 'ArrowDown' ? 1 : -1))); mark(); }
        if (e.key === 'Enter') { e.preventDefault(); $$('a', list)[at]?.click(); }
      });
      box.append(h('div', { class: 'po-searchbar' }, icon('search'), input, h('button', { class: 'po-iconbtn', type: 'button', 'aria-label': 'Zavrieť', title: 'Zavrieť', onclick: close }, icon('close'))), list);
      draw();
      // Vlastné predmety a všetky aplikácie UIS sa dočítajú až pri prvom hľadaní.
      searchData ||= Promise.all([
        load(`${S}pruchod_studiem.pl`).then(parseSubjects).catch(() => null),
        load('/auth/', LANG).then((d) => parseApps($('main', d))).catch(() => null),
      ]);
      searchData.then(([subjects, apps]) => {
        const have = new Set(items.map((x) => norm(x.label)));
        for (const s of subjects || []) if (s.syllabus) items.push({ icon: 'book', label: t(s.name), group: t('Môj predmet'), also: `${s.name} ${s.code}`, href: s.syllabus, act: () => openSubject(s.name, s.syllabus) });
        for (const a of (apps || []).flatMap((s) => s.links.map((l) => ({ icon: 'apps', label: txt(l), group: s.title, href: l.href })))) if (!isAction(a.href) && !have.has(norm(a.label))) items.push(a);
        if (box.isConnected) draw();
      });
    });
  }

  /* ---------- rám stránky ---------- */

  function shell(hasView) {
    const name = txt($('.user-info a')) || txt($$('#header .info div').pop());
    const photo = $('#pfp img')?.src;
    const pickLang = (code) => {
      store.set(LANG_KEY, code);
      const q = location.search.slice(1).split(/[;&]/).filter((x) => x && !isAction(x)).join(';');
      location.assign(setLang(`${location.pathname}?${q}`, OWN.test(location.pathname) && !here.prubezne ? 'sk' : code));
    };
    const toggleNav = () => {
      const open = root.classList.toggle('po-nav-open');
      burger.setAttribute('aria-expanded', String(open));
    };
    const isHere = (href) => new URL(href, location.origin).pathname === location.pathname;
    const burger = h('button', { class: 'po-burger', type: 'button', 'aria-expanded': 'false', onclick: toggleNav }, icon('menu'), h('span', {}, 'Viac'));
    const mac = /Mac|iPhone|iPad/.test(navigator.platform);
    const top = h('header', { class: 'po-top' },
      h('a', { class: 'po-logo', href: '/auth/' }, 'UIS2', h('small', {}, 'EUBA')),
      h('button', { class: 'po-find', type: 'button', 'aria-label': 'Hľadať v UIS', onclick: openSearch }, icon('search'), h('span', {}, 'Hľadať v UIS'), h('kbd', {}, mac ? '⌘K' : 'Ctrl K')),
      h('a', { class: 'po-user', href: $('.user-info a')?.href || '/auth/' }, photo ? h('img', { src: photo, alt: '' }) : icon('person'), h('span', {}, name)),
      menuButton([
        ['Nastavenia UIS', '/auth/personalizace/pref.pl'],
        ['Správa účtov', '/auth/ca/ucet.pl'],
        hasView && ['Pôvodná stránka', () => $('.po-flip').click()],
        ['Vypnúť nový vzhľad', () => { store.set(OFF_KEY, '1'); location.reload(); }],
        ['-'],
        ...themeItems(),
        ['-'],
        ['Jazyk', null],
        ...[['Slovenčina', 'sk'], ['English', 'en'], ['Čeština', 'cz']].map(([l, c]) => [l, () => pickLang(c), c === LANG]),
        ['-'],
        ['Odhlásiť sa', signOut],
      ], 'Ďalšie možnosti'));

    const nav = h('nav', { class: 'po-nav', 'aria-label': 'Hlavné menu' }, NAV().map(([group, items]) => {
      const links = items.map(([i, label, href]) => h('a', { href, class: isHere(href) ? 'po-active' : '', 'aria-current': isHere(href) ? 'page' : null }, icon(i), h('span', {}, label)));
      if (!group) return h('div', { class: 'po-nav-main' }, links);
      const key = `uis2:menu:${norm(group)}`;
      return h('details', { open: items.some(([, , href]) => isHere(href)) || store.get(key) === '1' },
        h('summary', { onclick: (e) => store.set(key, e.currentTarget.parentElement.open ? null : '1') }, h('span', {}, group), icon('down', 'po-i-down')), links);
    }));
    const tabs = h('nav', { class: 'po-tabs', 'aria-label': 'Rýchle menu' },
      NAV()[0][1].slice(0, 4).map(([i, label, href]) => h('a', { href, class: isHere(href) ? 'po-active' : '', 'aria-current': isHere(href) ? 'page' : null }, icon(i), h('span', {}, i === 'points' ? 'Hodnotenie' : label))), burger);
    const shade = h('div', { class: 'po-shade', onclick: toggleNav });
    document.body.prepend(top, nav, shade, tabs);
    document.addEventListener('keydown', (e) => {
      const typing = e.target.closest?.('input,textarea,select,[contenteditable]');
      if (((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey)) { e.preventDefault(); openSearch(); }
    });
    if (picked) $$('a', nav).concat($$('a', tabs)).forEach((a) => { a.href = withLang(a.href); });
    // Skrytá šípka „hore“ z UIS pri každom posune spúšťala animáciu naprázdno.
    $('#automatic-go-to-container')?.remove();
    prefetchNav();
  }

  function confirmQuickLinks() {
    // Pôvodné šípky „Ihneď sa prihlásiť/odhlásiť“ konajú na jedno kliknutie.
    document.addEventListener('click', (e) => {
      const a = e.target.closest?.('a[href*="_ihned"]');
      if (!a) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const out = a.href.includes('odhlasit');
      const cells = [...(a.closest('tr')?.cells || [])].map(txt);
      confirmGo({
        title: out ? 'Odhlásiť sa z termínu?' : 'Prihlásiť sa na termín?',
        lines: [cells.find((c) => /^[A-Z]{2,}\d+/.test(c)), cells.find((c) => /^\d\d\.\d\d\.\d{4} \d\d:\d\d \(/.test(c))],
        yes: out ? 'Odhlásiť sa z termínu' : 'Prihlásiť sa',
        danger: out,
        url: a.href,
      });
    }, true);
  }

  function dropActionFromUrl() {
    // Aby obnovenie stránky nezopakovalo prihlásenie alebo odhlásenie.
    if (!/_ihned|aktivace/.test(location.search)) return;
    const clean = location.search.replace(/[;&](prihlasit_ihned|odhlasit_ihned|aktivace|termin)=[^;&]*/g, '').replace(/\?(prihlasit_ihned|odhlasit_ihned|aktivace|termin)=[^;&]*[;&]?/, '?');
    history.replaceState(null, '', location.pathname + clean);
  }

  // Pod obsahom odkaz na pôvodnú stránku, na pôvodnej stránke hore tlačidlo späť.
  function originalSwitch() {
    const turn = (on) => { root.classList.toggle('po-original', on); scrollTo(0, 0); };
    return [
      h('p', { class: 'po-tooriginal po-muted' }, `${t('Niečo ti tu chýba?')} `, h('button', { class: 'po-linkbtn po-flip', type: 'button', onclick: () => turn(true) }, 'Pôvodná stránka')),
      h('button', { class: 'po-btn po-btn-main po-back', type: 'button', onclick: () => turn(false) }, 'Späť na nový vzhľad'),
    ];
  }

  function build() {
    const main = $('#stranka main') || $('main');
    // Tlačové výstupy ostávajú pôvodné.
    if (!main || !$('.user-info')) {
      if (!EMBED && $('#loginform')) buildSignin(main);
      return;
    }

    if (EMBED) {
      root.classList.add('po-on', 'po-embed');
      try { tidy(main, 'Portál študenta'); } catch (e) { console.warn('[UIS2]', e); }
      confirmQuickLinks();
      return;
    }

    const acted = /_ihned|aktivace|zobraz_duvod/.test(location.search);
    dropActionFromUrl();

    let content = null;
    const entry = VIEWS.find(([re]) => re.test(location.pathname));
    if (entry) {
      try { content = entry[1](main); } catch (e) { console.warn('[UIS2] Zobrazujem pôvodný obsah:', e); }
    }
    const crumbs = $$('nav .breadcrumb-item');
    root.classList.add('po-on');
    shell(!!content);
    confirmQuickLinks();
    const active = $('.po-nav .po-active');
    if (active) active.parentElement.closest('.po-nav').scrollTop = Math.max(0, active.offsetTop - 200);

    const holder = $('#stranka') || main.parentElement;
    if (content) {
      const messages = location.pathname === '/auth/' ? [] : $$('.uis_msg', main).filter((m) => txt(m));
      const view = h('div', { class: 'po-view' },
        messages.map((m) => h('div', { class: `po-alert ${/error|chyb/i.test(m.className) ? 'po-error' : /info|ok|success/i.test(m.className) ? 'po-info' : ''}` }, h('p', {}, txt(m)))),
        content.slice(1));
      const [bottom, flip] = originalSwitch();
      view.append(bottom);
      holder.prepend(h('div', { class: 'po-pagehead' }, h('h1', {}, content[0]), h('div', { class: 'po-actions' }, content.actions), flip), view);
      root.classList.add('po-has-view');
      // Odpoveď servera na akciu môže byť len v pôvodnom obsahu, preto ju ukážeme celú.
      if (acted && !messages.length) $('.po-flip').click();
    } else {
      const nav = NAV().flatMap(([, items]) => items).find(([, , u]) => new URL(u, location.origin).pathname === location.pathname);
      const own = txt($('#titulek h1', main));
      const heading = nav ? nav[1] : (own && !/^(Portál študenta|Portál studenta|Student's portal)$/.test(own) ? own : txt(crumbs[crumbs.length - 1]) || pageTitle);
      const back = nav ? [] : crumbs.slice(1, -1).map((c) => $('a', c)).filter(Boolean);
      try { tidy(main, heading); } catch (e) { console.warn('[UIS2] Stránka ostáva neupratená:', e); }
      holder.prepend(
        back.length ? h('div', { class: 'po-crumbs' }, back.map((a) => h('a', { href: a.href }, `‹ ${txt(a)}`))) : '',
        h('div', { class: 'po-pagehead' }, h('h1', {}, heading)));
    }

    document.addEventListener('click', (e) => {
      openMenu?.();
      const a = e.target.closest?.('main a[target="_blank"]');
      if (!a || e.metaKey || e.ctrlKey || !a.href.startsWith(`${location.origin}/auth/`) || isAction(a.href) || !/\.pl(\?|$)|\/$/.test(a.href) || /pdf|download|slozka_stahni|tisk/i.test(a.href)) return;
      e.preventDefault();
      openDialog(a.href, txt(a) || 'Detail');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      openMenu?.();
      if (root.classList.contains('po-nav-open')) $('.po-burger').click();
    });
  }

  // Anglické názvy predmetov: raz za reláciu porovnáme slovenský a anglický e-index.
  async function loadNames() {
    if (LANG !== 'en' || EMBED || PUBLIC) return;
    const key = 'uis2:nazvy';
    try {
      const saved = sessionStorage.getItem(key);
      if (saved) { Object.assign(names, JSON.parse(saved)); return; }
      const read = async (l) => new Map($$('main a[href*="syllabus.pl"]', await load(`${S}pruchod_studiem.pl`, l)).map((a) => [params(a.getAttribute('href')).predmet, txt(a)]));
      const [sk, en] = await Promise.all([read('sk'), read('en')]);
      for (const [id, n] of sk) if (en.get(id)) names[n] = en.get(id);
      sessionStorage.setItem(key, JSON.stringify(names));
    } catch { /* ostanú slovenské názvy */ }
  }

  // Stránka prišla v inom jazyku, než treba: otvoríme ju raz v správnom.
  function wrongLang() {
    if (EMBED || !$('.user-info, #loginform')) return false;
    const signin = !!$('#loginform');
    const own = OWN.test(location.pathname) && !here.prubezne && !signin;
    const want = own ? 'sk' : LANG;
    const has = { cs: 'cz' }[root.lang] || root.lang;
    if (!has || has === want || here.lang === want || isAction(location.href)) return false;
    const outside = !document.referrer.startsWith(location.origin);
    if (!own && !signin && location.pathname !== '/auth/' && !outside) return false;
    location.replace(setLang(location.href, want));
    return true;
  }

  // Stránky z ľavého menu si prehliadač prednačíta pri podržaní kurzora. Sú to len čítacie adresy.
  function prefetchNav() {
    // Len prehliadače na jadre Chromia; v jadre Safari prednačítanie blokovalo ďalšie klikanie.
    if (!/Chrom(e|ium)\//.test(navigator.userAgent) || !HTMLScriptElement.supports?.('speculationrules')) return;
    const urls = [...new Set($$('.po-nav a').map((a) => withLang(a.href)))].filter((u) => !isAction(u) && u !== location.href);
    const s = document.createElement('script');
    s.type = 'speculationrules';
    s.textContent = JSON.stringify({ prefetch: [{ source: 'list', urls, eagerness: 'moderate' }] });
    document.head.append(s);
  }

  // Názov a ikonka karty prehliadača.
  let pageTitle = '';
  function brandTab() {
    if (EMBED || !document.head || !(PUBLIC || $('.user-info, #loginform'))) return;
    pageTitle = document.title;
    document.title = 'UIS 2';
    $$('link[rel~="icon"], link[rel="apple-touch-icon"], link[rel="mask-icon"], link[rel="manifest"]').forEach((l) => l.remove());
    if (!globalThis.UIS2_ICON) return;
    document.head.append(
      h('link', { rel: 'icon', type: 'image/png', sizes: '128x128', href: globalThis.UIS2_ICON }),
      h('link', { rel: 'apple-touch-icon', href: globalThis.UIS2_ICON }));
  }

  // Hlavička stránok pred prihlásením.
  function publicTop(langUrl) {
    const pickLang = (code) => { store.set(LANG_KEY, code); location.assign(langUrl(code)); };
    document.body.prepend(h('header', { class: 'po-top' },
      h('a', { class: 'po-logo', href: `/?lang=${LANG}` }, 'UIS2', h('small', {}, 'EUBA')),
      h('span', { class: 'po-grow' }),
      h('div', { class: 'po-langs', role: 'group', 'aria-label': 'Jazyk' }, [['SK', 'sk', 'Slovenčina'], ['EN', 'en', 'English'], ['CZ', 'cz', 'Čeština']].map(([l, code, full]) => h('button', {
        type: 'button', title: full, 'aria-label': full, 'aria-pressed': String(code === LANG), onclick: () => pickLang(code),
      }, l))),
      menuButton([...themeItems(), ['-'], ['Vypnúť nový vzhľad', () => { store.set(OFF_KEY, '1'); location.reload(); }]], 'Ďalšie možnosti')));
    document.addEventListener('click', () => openMenu?.());
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') openMenu?.(); });
    $('#automatic-go-to-container')?.remove();
  }

  /* ---------- prihlásenie ----------
   * Formulár ostáva pôvodný, meníme len vzhľad. Meno, heslo ani overovací kód nečítame. */
  function buildSignin(main) {
    main.before(h('div', { class: 'po-view' }, updateBox()));
    main.prepend(h('h1', { class: 'po-signin-title' }, 'Prihlásiť sa do UIS'));
    const press = $$('.loginalternative > span, #zpet-na-vyber', main);
    press.forEach((b) => {
      b.tabIndex = 0;
      b.setAttribute('role', 'button');
      b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.click(); } });
    });
    $$('.login-input', main).forEach((row) => $('input', row)?.setAttribute('aria-label', txt($('.login-input-label', row))));
    publicTop((code) => setLang(location.href, code));
    root.classList.add('po-on', 'po-public', 'po-signin');
  }

  /* ---------- úvodná stránka is.euba.sk ----------
   * Oznamy, nadpisy aj odkazy čítame z pôvodnej stránky, nič nie je napevno. */
  function buildPublic() {
    const main = $('#stranka main');
    const groups = $$('.sekce-nadpis', main).map((n) => ({
      title: txt(n),
      links: $$('a[href]', n.closest('td')).map((a) => ({ text: txt(a), href: a.href, main: !!$('b', a) })),
    })).filter((g) => g.links.length);
    const isLogin = (l) => new URL(l.href).pathname === '/auth/';
    const account = groups.find((g) => g.links.some(isLogin));
    if (!account) return; // stránka vyzerá inak, než poznáme, necháme ju pôvodnú
    const login = account.links.find(isLogin);
    const rest = groups.filter((g) => g !== account);

    // Všetko mimo tabuľky s odkazmi je oznam školy.
    const news = [...main.children].filter((n) => !$('.sekce-nadpis', n) && txt(n) && !/^(SCRIPT|STYLE)$/.test(n.nodeName));
    const GLYPHS = ['edit-property', 'pen', 'folder-info', 'book', 'is4u', 'apps', 'info', 'info'];
    const glyph = (g) => {
      const id = $$('.sekce-nadpis', main).find((n) => txt(n) === g.title)?.closest('tr').querySelector('[data-sysid]')?.dataset.sysid;
      return GLYPHS[GLYPHS.findIndex((x, i) => i % 2 === 0 && x === id) + 1] || 'folder';
    };

    const [bottom, flip] = originalSwitch();
    const view = h('div', { class: 'po-view po-public-view' },
      updateBox(),
      h('section', { class: 'po-login' },
        h('div', {},
          h('h2', {}, 'Vitaj v UIS'),
          h('p', {}, 'Skúšky, rozvrh, predmety aj známky nájdeš po prihlásení.')),
        h('a', { class: 'po-login-btn', href: picked ? setLang(login.href, picked) : login.href }, icon('person'), h('span', {}, 'Prihlásiť sa do UIS')),
        h('ul', { class: 'po-login-more' }, account.links.filter((l) => l !== login).map((l) => h('li', {}, h('a', { href: l.href }, l.text))))),
      news.map((n) => {
        const img = $('img', n);
        return h('div', { class: 'po-alert po-info po-news' }, img ? h('img', { src: img.src, alt: '' }) : null, h('p', {}, txt(n)));
      }),
      h('div', { class: 'po-groups' }, rest.map((g) => h('section', { class: 'po-group' },
        h('h2', {}, icon(glyph(g)), h('span', {}, g.title)),
        h('ul', {}, g.links.map((l) => h('li', {}, h('a', { class: l.main ? 'po-strong' : '', href: l.href }, l.text))))))));

    const holder = $('#stranka');
    view.append(bottom);
    holder.prepend(h('div', { class: 'po-pagehead' }, h('h1', {}, pageTitle || 'UIS'), flip), view);
    publicTop((code) => `/?lang=${code}`);
    root.classList.add('po-on', 'po-public', 'po-has-view');
  }

  async function start() {
    freshVisit();
    if (PUBLIC && picked && picked !== LANG && !here.lang) { location.replace(`/?lang=${picked}`); return; }
    brandTab();
    if (wrongLang()) return;
    await loadNames();
    carryLang();
    try { PUBLIC ? buildPublic() : build(); } catch (e) {
      console.error('[UIS2]', e);
      root.classList.remove('po-on', 'po-has-view', 'po-embed', 'po-public', 'po-signin', 'po-dark');
      $$('.po-top,.po-nav,.po-tabs,.po-shade,.po-view,.po-pagehead,.po-crumbs').forEach((n) => n.remove());
    } finally {
      root.classList.remove('po-loading');
    }
  }

  if (store.get(OFF_KEY)) {
    if (EMBED) return;
    const add = () => (PUBLIC || $('.user-info, #loginform')) && document.body.append(h('button', {
      class: 'po-reenable', type: 'button', onclick: () => { store.set(OFF_KEY, null); location.reload(); },
    }, 'Zapnúť nový vzhľad'));
    document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', add) : add();
    return;
  }

  if (document.readyState === 'loading') {
    root.classList.add('po-loading');
    if (EMBED) root.classList.add('po-frame');
    setTimeout(() => root.classList.remove('po-loading'), 3000); // poistka
    document.addEventListener('DOMContentLoaded', start);
  } else start();
})();
};

// Niektoré prehliadače spustia skript skôr, než vznikne samotná stránka.
if (document.documentElement) run();
else new MutationObserver((_, o) => { if (document.documentElement) { o.disconnect(); run(); } }).observe(document, { childList: true });
})();
