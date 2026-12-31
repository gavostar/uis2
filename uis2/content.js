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
    if (!EMBED && PARTY && partyDue()) afterParty.push(run); // počas oslavy odpočet čaká
    else if (!document.hidden) run();
    else {
      const seen = () => { if (!document.hidden) { document.removeEventListener('visibilitychange', seen); run(); } };
      document.addEventListener('visibilitychange', seen);
    }
    return bar;
  }

  /* ---------- oslavy sviatkov ----------
   * Kalendár a efekty sú v oslavy.js. Oslava sama vyskočí len na domovskej stránke, aby nezavadzala pri prihlasovaní na skúšky. */
  const PARTY_KEY = 'uis2:oslavy';
  const PARTY_DAY = 'uis2:oslavy-den';
  const PARTY = globalThis.UIS2_OSLAVY;
  const WISHER = 'Gabriel'; // podpis pod prianím
  const once = (f) => { let v; return () => (v ??= f()); };
  const partySeen = () => (store.get(PARTY_KEY) || '').split(',').filter(Boolean);
  // Krstné mená bez titulov a priezviska.
  const firstNames = once(() => {
    const words = txt($('.user-info a')).split(',')[0].split(/\s+/).filter((w) => w && !w.includes('.'));
    return words.length > 1 ? words.slice(0, -1) : words;
  });
  const partyDays = () => PARTY.today(firstNames());
  const partyPreview = () => PARTY.find(/#oslava=([\w-]+)/.exec(location.hash)?.[1], firstNames());
  // V deň sviatku vyskočí vždy, dobiehajúce sviatky najviac jeden za deň.
  const partyDue = () => partyPreview() || (location.pathname === '/auth/' && partyDays().find((e) => !partySeen().includes(e.id) && (e.phase === 'dnes' || store.get(PARTY_DAY) !== new Date().toDateString()))) || null;
  const afterParty = [];
  let partyOn = false;

  function celebrate(e) {
    if (partyOn) return;
    partyOn = true;
    PARTY.play(e, {
      name: firstNames()[0], lang: LANG, from: WISHER, link: `https://www.instagram.com/${INSTAGRAM}/`,
      close() {
        partyOn = false;
        if (e.phase !== 'ukazka') {
          store.set(PARTY_DAY, new Date().toDateString());
          if (!partySeen().includes(e.id)) store.set(PARTY_KEY, [...partySeen(), e.id].slice(-12).join(','));
        }
        afterParty.splice(0).forEach((f) => f());
      },
    });
  }
  // Blok na domovskej stránke: kto má dnes meniny.
  function namedayCard() {
    const book = globalThis.UIS2_MENINY;
    if (!book) return null;
    const now = new Date(), next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const list = (d) => book.on(d).join(', ');
    const mine = firstNames().some((n) => { const at = book.find(n); return at && at[0] === now.getMonth() + 1 && at[1] === now.getDate(); });
    return h('section', { class: 'po-card po-nameday' }, h('span', { class: 'po-nameday-i', 'aria-hidden': 'true' }, '🎂'),
      h('div', {}, h('p', { class: 'po-muted' }, 'Meniny má dnes'), h('h2', {}, list(now) || '–'),
        mine ? h('p', {}, h('button', { type: 'button', class: 'po-linkbtn', onclick: () => celebrate(PARTY.find('meniny', firstNames())) }, 'Všetko najlepšie!')) : null,
        list(next) ? h('p', { class: 'po-muted' }, `${t('Zajtra')}: ${list(next)}`) : null));
  }
  function party() {
    if (EMBED || !PARTY || !$('.user-info') || !root.classList.contains('po-on')) return;
    const days = partyDays();
    if (days.length) {
      document.body.append(h('div', { class: 'po-party-btns' }, days.map((e) => {
        const label = e.t[Math.max(0, ['sk', 'en', 'cz'].indexOf(LANG))];
        return h('button', { type: 'button', class: 'po-party-btn', title: label, 'aria-label': label, onclick: () => celebrate(e) }, PARTY.face(e, 'po-party-ico'));
      })));
    }
    const due = partyDue();
    if (due) celebrate(due);
    addEventListener('hashchange', () => { const e = partyPreview(); if (e) celebrate(e); });
  }

  /* ---------- nová verzia ----------
   * Pri každom načítaní domovskej stránky sa pozrieme na číslo verzie na GitHube. Nič sa tam neposiela.
   * Upozornenie svieti, kým si človek UIS 2 neaktualizuje. Ukážka: is.euba.sk/auth/#aktualizacia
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
    const show = (v) => slot.replaceChildren(h('div', { class: 'po-alert po-notice po-update', role: 'status' },
      h('div', {}, h('strong', {}, 'Je tu nová verzia UIS 2'),
        h('p', {}, `${t('Máš verziu {a}, najnovšia je {b}.', { a: VERSION, b: v })} `,
          h('a', { href: `https://github.com/${REPO}/blob/main/AKTUALIZACIA.md`, target: '_blank', rel: 'noopener noreferrer' }, 'Ako aktualizovať')))));
    if (!VERSION) return slot;
    const preview = () => { if (location.hash === '#aktualizacia') show(VERSION.replace(/\d+$/, (n) => Number(n) + 1)); };
    addEventListener('hashchange', preview);
    preview();
    if (slot.firstChild || (typeof GM_info !== 'undefined' && GM_info?.scriptHandler === 'Tampermonkey')) return slot;
    const check = (v) => { if (/^\d+(\.\d+)+$/.test(v || '') && newer(v, VERSION)) show(v); else slot.replaceChildren(); };
    // Posledné známe číslo sa ukáže hneď a zostane aj vtedy, keď GitHub neodpovie.
    check((store.get('uis2:verzia') || '').split('|').pop());
    fetch(`https://raw.githubusercontent.com/${REPO}/main/stiahnut/uis2.meta.js`, { credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-cache' })
      .then((r) => (r.ok ? r.text() : ''))
      .then((s) => { const v = /@version\s+([\d.]+)/.exec(s)?.[1]; if (v) { store.set('uis2:verzia', v); check(v); } })
      .catch(() => { /* bez internetu sa nič nedeje */ });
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
    // Bez prihlásenej skúšky sa okno skúšok neukáže. Pamätá sa to, aby stránka pri načítaní neposkakovala.
    const NONE = 'uis2:bez-skusok';
    const two = h('div', { class: 'po-two' });
    const hideExams = (on) => { two.classList.toggle('po-no-exams', on); store.set(NONE, on ? '1' : ''); };
    two.classList.toggle('po-no-exams', store.get(NONE) === '1');
    const examsLoad = load(examsUrl).then((doc) => {
      const all = parseExams(doc);
      if (all) return all;
      // Stránka skúšok bez tabuliek znamená, že nie sú žiadne termíny.
      if (!$('#table_1, #table_2', doc) && /Prihlasovanie na skúšky/i.test(txt(doc.body))) return [];
      throw new Error('štruktúra');
    });
    examsLoad.catch(() => two.classList.remove('po-no-exams'));
    const fill = (box, ...kids) => { box.append(...kids.filter(Boolean)); return box; };
    return ['Domov',
      authorBar(),
      updateBox(),
      noticeBox(notes),
      fill(two,
        h('section', { class: 'po-card po-exams' }, lazy(examsLoad, (all) => {
          const [x, ...next] = all.filter((e) => e.mine && e.when > new Date());
          hideExams(!x);
          if (!x) return null;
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
        h('div', { class: 'po-col' }, panel(`${t('Dnešný rozvrh')}, ${dateLabel(new Date())}`, null, true, lazy(Promise.all([load(timetableUrl()).then(parseTimetable), portalDoc]), ([tt, doc]) => {
          if (!tt) throw new Error('štruktúra');
          return [todayPanel(tt, doc), h('a', { class: 'po-more', href: timetableUrl() }, 'Celý rozvrh')];
        }, timetableUrl())), namedayCard())),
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
    if ($('.po-layer, .po-party')) return;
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
    try { party(); } catch (e) { console.warn('[UIS2]', e); }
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
