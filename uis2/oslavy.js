/* UIS2 – oslavy sviatkov. Každý sviatok vyskočí raz, potom ostane ikonka vpravo dole. Mená sú v meniny.js.
 * Pohyblivé dátumy sa počítajú, takže kalendár platí každý rok.
 * Ukážka ktorejkoľvek oslavy: is.euba.sk/auth/#oslava=valentin */
globalThis.UIS2_OSLAVY = (() => {
  const day = (y, m, d) => new Date(y, m - 1, d);
  const plus = (date, n) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + n);
  const nthSunday = (y, m, n) => day(y, m, 1 + ((7 - day(y, m, 1).getDay()) % 7) + (n - 1) * 7);
  function easter(y) {
    const a = y % 19, b = Math.floor(y / 100), c = y % 100;
    const d = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
    const e = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - d - (c % 4)) % 7;
    const m = Math.floor((a + 11 * d + 22 * e) / 451);
    const n = d + e - 7 * m + 114;
    return day(y, Math.floor(n / 31), (n % 31) + 1);
  }
  const on = (m, d, m2 = m, d2 = d) => (y) => [day(y, m, d), day(y, m2, d2)];
  const rel = (n, n2 = n) => (y) => [plus(easter(y), n), plus(easter(y), n2)];

  const TRI = ['#ffffff', '#2f6bff', '#ff2b3a'];
  const PARTY = ['#ffd23f', '#ff3d7f', '#22d3ee', '#7cff6b', '#a970ff', '#ff8a1f'];
  const GOLD = ['#ffd97a', '#ffb52e', '#fff3cf'];

  /* k: názov, d: samotný sviatok, w: koľko dní pred ním a po ňom sa ukazuje (bez neho v deň sviatku a 6 dní po),
   * i: ikonka ('flag' = slovenská vlajka, 'flags' = česká a slovenská), sc: scéna, bg: pozadie, c: farby, s: čo lieta,
   * fx: efekty, word: slovo z ohňostroja namiesto mena, me: hodí sa sem meno, light: svetlé pozadie, soft: jemný príchod,
   * calm: pietny deň, snd: melódia. Texty: [sk, en, cz]. */
  const DAYS = [
    { k: 'novy-rok', d: (y) => [day(y - 1, 12, 31), day(y, 1, 1)], w: [0, 5], i: '🎉', bg: ['#2a0a5e', '#05030f'], c: PARTY, s: ['🥂', '🍾', '✨', '🥳'], fx: 'fire conf rain', me: true, big: (y) => String(y), midnight: true, snd: 'fanfare',
      t: ['Šťastný nový rok', 'Happy New Year', 'Šťastný nový rok'], m: ['Nech ti v ňom vyjde každá skúška na prvý pokus.', 'May you pass every exam on the first try.', 'Ať ti v něm vyjde každá zkouška na první pokus.'] },
    { k: 'vznik-sr', d: on(1, 1), i: 'flag', sc: 'flag', bg: ['#0b2a7a', '#050a1f'], c: TRI, fx: 'fire', word: 'SLOVENSKO', snd: 'fanfare',
      t: ['Všetko najlepšie, Slovensko', 'Happy birthday, Slovakia', 'Všechno nejlepší, Slovensko'], m: ['1. januára 1993 vznikla Slovenská republika.', 'The Slovak Republic was established on 1 January 1993.', '1. ledna 1993 vznikla Slovenská republika.'] },
    { k: 'traja-krali', d: on(1, 6), i: '👑', bg: ['#1b1f55', '#04051a'], c: GOLD, s: ['⭐', '✨'], fx: 'stars comet rain', me: true, big: (y) => `20*C+M+B*${String(y).slice(2)}`, snd: 'bells',
      t: ['Veselých Troch kráľov', 'Happy Epiphany', 'Veselé Tři krále'], m: ['Nech ťa hviezda dovedie rovno k zápočtom.', 'May the star lead you straight to your credits.', 'Ať tě hvězda dovede rovnou k zápočtům.'] },
    { k: 'fasiangy', d: rel(-47), w: [6, 0], i: '🎭', sc: 'spots', bg: ['#6a0f5b', '#14041f'], c: PARTY, s: ['🎭', '🍩', '🎺', '🥳'], fx: 'conf rain', me: true, snd: 'party',
      t: ['Veselé fašiangy', 'Happy Carnival', 'Veselý masopust'], m: ['Zjedz všetky šišky, kým sa nezačne pôst.', 'Eat all the doughnuts before Lent begins.', 'Sněz všechny koblihy, než začne půst.'] },
    { k: 'valentin', d: on(2, 14), i: '💘', sc: 'heart', bg: ['#8f0a42', '#1c0210'], c: ['#ff2f6d', '#ff8fb3', '#ffffff', '#ff5c8a'], s: ['❤️', '💖', '💘', '🌹'], fx: 'fire heart up', me: true, snd: 'sweet',
      t: ['Šťastného Valentína', 'Happy Valentine’s Day', 'Šťastného Valentýna'], m: ['Niekto na teba určite myslí. A nie je to len študijné oddelenie.', 'Someone is surely thinking of you. And not just the study office.', 'Někdo na tebe určitě myslí. A není to jen studijní oddělení.'] },
    { k: 'mdz', d: on(3, 8), i: '🌷', bg: ['#fff3fa', '#e9b8e4'], c: ['#d94fa0', '#ffffff', '#f58fc4', '#b65fd0'], s: ['🌷', '🌸'], fx: 'petals rain', light: true, soft: true, snd: 'sweet',
      t: ['Krásny Deň žien', 'Happy Women’s Day', 'Krásný Den žen'], m: ['Veľká kytica pre všetky ženy. Nezabudni nejakú potešiť.', 'A huge bouquet for all women. Make one of them smile.', 'Velká kytice pro všechny ženy. Nezapomeň nějakou potěšit.'] },
    { k: 'velky-piatok', d: rel(-2), w: [0, 0], i: '🕯️', bg: ['#2b2140', '#0b0914'], c: GOLD, calm: true,
      t: ['Pokojný Veľký piatok', 'A peaceful Good Friday', 'Klidný Velký pátek'], m: ['Spomaľ, vypni a doprajte si doma pokoj.', 'Slow down, switch off and enjoy some peace.', 'Zpomal, vypni a užijte si doma klid.'] },
    { k: 'velka-noc', d: rel(0, 1), w: [1, 5], i: '🐣', bg: ['#2f9e57', '#0a3d2a'], c: ['#ffe14d', '#ff8ac2', '#6fe3ff', '#9cff7a', '#ffffff'], s: ['🐣', '🥚', '🐰', '🌼'], fx: 'water rain conf', me: true, snd: 'party',
      t: ['Veselú Veľkú noc', 'Happy Easter', 'Veselé Velikonoce'], m: ['Veľa šunky, vajíčok a suché oblečenie.', 'Plenty of ham, eggs and dry clothes.', 'Hodně šunky, vajíček a suché oblečení.'] },
    { k: 'ucitelia', d: on(3, 28), i: '🍎', sc: 'board', bg: ['#1f5a45', '#143d2f'], c: ['#ffffff', '#ffe58a', '#ffb3c7', '#a9e6ff'], s: ['🍎', '📚', '✏️'], fx: 'rain', soft: true, snd: 'bells',
      t: ['Deň učiteľov', 'Teachers’ Day', 'Den učitelů'], m: ['Poďakuj niekomu, kto ťa naozaj niečo naučil.', 'Thank someone who really taught you something.', 'Poděkuj někomu, kdo tě opravdu něco naučil.'] },
    { k: 'april', d: on(4, 1), i: '🤡', bg: ['#0c8a7e', '#3a0a5e'], c: PARTY, s: ['🤡', '🤪', '🐟', '🙃'], fx: 'up flip', me: true, snd: 'silly',
      t: ['Prvý apríl', 'April Fools’ Day', 'První apríl'], m: ['S tvojím monitorom je všetko v poriadku. Never ničomu.', 'Your screen is fine. Trust nothing.', 'S tvým monitorem je všechno v pořádku. Nevěř ničemu.'] },
    { k: 'prvy-maj', d: on(5, 1), i: '🌸', bg: ['#ffe9ef', '#a9dba0'], c: ['#c2255c', '#ffffff', '#ffc2d6', '#ff8fb5'], s: ['🌸', '💋'], fx: 'petals rain', me: true, light: true, soft: true, snd: 'sweet',
      t: ['Krásny prvý máj', 'Happy May Day', 'Krásný první máj'], m: ['Sviatok práce, tak nepracuj. Radšej pusa pod čerešňou.', 'It’s Labour Day, so don’t labour. Go kiss under a cherry tree.', 'Svátek práce, tak nepracuj. Radši pusa pod třešní.'] },
    { k: 'vitazstvo', d: on(5, 8), i: '🕊️', bg: ['#1a2f5c', '#070d1c'], c: TRI, calm: true,
      t: ['Deň víťazstva nad fašizmom', 'Victory over Fascism Day', 'Den vítězství nad fašismem'], m: ['V roku 1945 sa v Európe skončila druhá svetová vojna. Nezabúdame.', 'The Second World War ended in Europe in 1945. We remember.', 'V roce 1945 skončila v Evropě druhá světová válka. Nezapomínáme.'] },
    { k: 'matky', d: (y) => Array(2).fill(nthSunday(y, 5, 2)), i: '💐', sc: 'heart', bg: ['#fff1e6', '#ffb09c'], c: ['#e0486b', '#ffffff', '#ff8f7a', '#c93a5c'], s: ['💐', '💖'], fx: 'petals up', light: true, soft: true, snd: 'sweet',
      t: ['Deň matiek', 'Mother’s Day', 'Den matek'], m: ['Zavolaj mame. Hneď teraz, UIS počká.', 'Call your mum. Right now, UIS can wait.', 'Zavolej mámě. Hned teď, UIS počká.'] },
    { k: 'deti', d: on(6, 1), i: '🎈', sc: 'sky', bg: ['#dff4ff', '#58b7f2'], c: ['#e6347a', '#1668c7', '#ff7a00', '#13a35b', '#ffd23f'], s: ['🎈', '🎈', '🧸', '🍭', '🦄', '🪁'], fx: 'up conf', me: true, light: true, snd: 'party',
      t: ['Veselý Deň detí', 'Happy Children’s Day', 'Veselý Den dětí'], m: ['Aj na výške máš nárok na zmrzlinu a balón.', 'Even at university you deserve ice cream and a balloon.', 'I na vysoké máš nárok na zmrzlinu a balónek.'] },
    { k: 'otcovia', d: (y) => Array(2).fill(nthSunday(y, 6, 3)), i: '🏆', sc: 'spots', bg: ['#14506e', '#04121f'], c: ['#ffd23f', '#4dc3ff', '#ffffff', '#ffb52e'], s: ['🏆', '👔', '🔧', '⚽'], fx: 'rain conf', snd: 'fanfare',
      t: ['Deň otcov', 'Father’s Day', 'Den otců'], m: ['Zavolaj ockovi. Poteší sa, aj keď povie, že netreba.', 'Call your dad. He’ll love it, even if he says there was no need.', 'Zavolej tátovi. Potěší se, i když řekne, že netřeba.'] },
    { k: 'cyril-metod', d: on(7, 5), i: '📜', sc: 'paper', bg: ['#fbf0d4', '#dcbf86'], c: ['#6b3d10', '#8f5a1c', '#a8361f'], s: ['Ⰰ', 'Ⰱ', 'Ⰲ', 'Ⰳ', 'Ⰴ', 'Ⰶ'], fx: 'rain', light: true, soft: true, snd: 'bells',
      t: ['Sviatok Cyrila a Metoda', 'Saints Cyril and Methodius Day', 'Svátek Cyrila a Metoděje'], m: ['Priniesli nám písmo. Tie znaky okolo sú hlaholika.', 'They brought us writing. The signs around you are Glagolitic.', 'Přinesli nám písmo. Ty znaky kolem jsou hlaholice.'] },
    { k: 'snp', d: on(8, 29), i: 'flag', bg: ['#1c2f57', '#080c18'], c: TRI, calm: true,
      t: ['Výročie SNP', 'Slovak National Uprising Day', 'Výročí SNP'], m: ['29. augusta 1944 sa začalo Slovenské národné povstanie. Česť pamiatke všetkých, ktorí bojovali.', 'The Slovak National Uprising began on 29 August 1944. We honour all who fought.', '29. srpna 1944 začalo Slovenské národní povstání. Čest památce všech, kdo bojovali.'] },
    { k: 'ustava', d: on(9, 1), i: 'flag', sc: 'flag', bg: ['#123a96', '#071233'], c: TRI, fx: 'conf', soft: true, snd: 'bells',
      t: ['Deň Ústavy SR', 'Constitution Day', 'Den Ústavy SR'], m: ['Slovensko má ústavu od roku 1992.', 'Slovakia has had its constitution since 1992.', 'Slovensko má ústavu od roku 1992.'] },
    { k: 'sedembolestna', d: on(9, 15), i: '🕯️', bg: ['#1d3a63', '#080f1c'], c: ['#cfe4ff', '#ffe9b0', '#ffffff'], calm: true,
      t: ['Sviatok Sedembolestnej Panny Márie', 'Our Lady of Sorrows', 'Svátek Panny Marie Sedmibolestné'], m: ['Sviatok patrónky Slovenska.', 'The feast of the patron saint of Slovakia.', 'Svátek patronky Slovenska.'] },
    { k: 'csr', d: on(10, 28), w: [0, 3], i: 'flags', bg: ['#7a0f1c', '#0a1230'], c: TRI, fx: 'fire', word: '1918', snd: 'fanfare',
      t: ['Deň vzniku Československa', 'Czechoslovak Independence Day', 'Den vzniku Československa'], m: ['28. októbra 1918 vznikol spoločný štát Čechov a Slovákov.', 'The common state of Czechs and Slovaks was founded on 28 October 1918.', '28. října 1918 vznikl společný stát Čechů a Slováků.'] },
    { k: 'halloween', d: on(10, 31), w: [6, 0], i: '🎃', sc: 'moon', bg: ['#4a1d6b', '#07020d'], c: ['#ff7a00', '#ffb347', '#7dff3a', '#a02bff'], s: ['👻', '👻', '🎃', '💀', '🕷️'], fx: 'bats up', me: true, snd: 'spooky',
      t: ['Strašidelný Halloween', 'Happy Halloween', 'Strašidelný Halloween'], m: ['Najstrašidelnejšie je aj tak skúškové.', 'Exam season is still the scariest thing.', 'Nejstrašidelnější je stejně zkouškové.'] },
    { k: 'dusicky', d: on(11, 1, 11, 2), w: [0, 5], i: '🕯️', sc: 'candles', bg: ['#33210f', '#0b0806'], c: GOLD, calm: true,
      t: ['Spomíname', 'We remember', 'Vzpomínáme'], m: ['Sviatok všetkých svätých a Pamiatka zosnulých. Zapáľ sviečku za tých, ktorí ti chýbajú.', 'All Saints’ and All Souls’ Day. Light a candle for those you miss.', 'Svátek všech svatých a Památka zesnulých. Zapal svíčku za ty, kteří ti chybí.'] },
    { k: 'november', d: on(11, 17), i: '🔑', sc: 'candles', bg: ['#1b2f6b', '#0a0716'], c: TRI, s: ['🔑', '🗝️'], fx: 'rain', word: '', soft: true, snd: 'keys',
      t: ['Deň boja za slobodu a demokraciu', 'Freedom and Democracy Day', 'Den boje za svobodu a demokracii'], m: ['V roku 1989 začali študenti a štrngali kľúčmi. Je to aj Medzinárodný deň študentstva.', 'In 1989 students started it, jingling their keys. It is International Students’ Day too.', 'V roce 1989 začali studenti a cinkali klíči. Je to i Mezinárodní den studentstva.'] },
    { k: 'mikulas', d: on(12, 6), i: '🎅', bg: ['#a3121b', '#2a0408'], c: ['#ffffff', '#ffd23f', '#ff8a8a'], s: ['🍫', '🍊', '🥜', '🍬', '🎁'], fx: 'snow rain', me: true, snd: 'bells',
      t: ['Veselého Mikuláša', 'Happy St Nicholas Day', 'Veselého Mikuláše'], m: ['Skontroluj si čižmy. Uhlie je len za neospravedlnenú neúčasť.', 'Check your boots. Coal is only for unexcused absences.', 'Zkontroluj si boty. Uhlí je jen za neomluvenou neúčast.'] },
    { k: 'lucia', d: on(12, 13), i: '🕯️', sc: 'dark', bg: ['#33507a', '#060b1a'], c: ['#ffe9a8', '#ffffff', '#bfe3ff'], s: ['🪶'], fx: 'snow rain', soft: true, snd: 'spooky',
      t: ['Lucia, stridžia noc', 'St Lucy’s Night', 'Lucie, noci upije'], m: ['Posviť si myšou alebo prstom. V tme niečo je.', 'Light your way with the mouse or a finger. Something is in the dark.', 'Posviť si myší nebo prstem. Ve tmě něco je.'] },
    { k: 'vianoce', d: on(12, 24, 12, 26), w: [23, 4], i: '🎄', sc: 'xmas', bg: ['#0d5a35', '#04150d'], c: ['#ffd23f', '#ff4b4b', '#ffffff', '#38e07b'], s: ['🎁', '⭐', '🔔', '🎄'], fx: 'snow rain', me: true, wait: ['Do Štedrého dňa: {n}', 'Days until Christmas Eve: {n}', 'Do Štědrého dne: {n}'], snd: 'bells',
      t: ['Veselé Vianoce', 'Merry Christmas', 'Veselé Vánoce'], m: ['Veľa kapustnice, darčekov a žiadne učenie.', 'Lots of good food, presents and no studying.', 'Hodně kapra, dárků a žádné učení.'] },
  ];
  const NAMEDAY = { k: 'meniny', i: '🎂', sc: 'spots', bg: ['#0f5fc2', '#0a0a3a'], c: PARTY, s: ['🎂', '🎁', '🎈', '🥳'], fx: 'fire conf up', me: true, snd: 'party',
    t: ['Všetko najlepšie k meninám', 'Happy name day', 'Všechno nejlepší k svátku'], m: ['Si hlavná hviezda celého UIS.', 'You are the star of the whole UIS.', 'Jsi hlavní hvězda celého UIS.'] };

  // Sviatok spolu s tým, kedy sa ukazuje a či práve je.
  function dated(e, year, now) {
    const [a, b] = e.d(year), [pre, post] = e.w || [0, 6];
    const t0 = day(now.getFullYear(), now.getMonth() + 1, now.getDate());
    return { ...e, year, id: `${e.k}-${year}`, a, b, from: plus(a, -pre), to: plus(b, post), phase: t0 < a ? 'pred' : t0 > b ? 'po' : 'dnes', left: Math.round((a - t0) / 864e5), t0 };
  }
  const nameday = (words) => {
    const at = words.map((w) => globalThis.UIS2_MENINY?.find(w)).find(Boolean);
    return at && { ...NAMEDAY, d: on(at[0], at[1]) };
  };
  // Čo sa dnes oslavuje. Prvé sú meniny, potom dnešné sviatky (Nový rok pred ostatnými) a nakoniec dobiehajúce, najnovšie skôr.
  function today(words = [], now = new Date()) {
    const mine = nameday(words);
    return [mine, ...DAYS].filter(Boolean)
      .flatMap((e) => [now.getFullYear() - 1, now.getFullYear(), now.getFullYear() + 1].map((y) => dated(e, y, now)))
      .filter((e) => e.t0 >= e.from && e.t0 <= e.to)
      .sort((x, y) => (y.k === 'meniny') - (x.k === 'meniny') || (y.phase === 'dnes') - (x.phase === 'dnes') || !!y.midnight - !!x.midnight || y.a - x.a);
  }
  // Ukážka: sviatok, akoby bol práve dnes.
  function find(k, words = [], now = new Date()) {
    const e = k === 'meniny' ? nameday(words) || { ...NAMEDAY, d: (y) => [day(y, now.getMonth() + 1, now.getDate()), day(y, now.getMonth() + 1, now.getDate())] } : DAYS.find((x) => x.k === k);
    if (!e) return null;
    const live = [now.getFullYear(), now.getFullYear() + 1].map((y) => dated(e, y, now)).find((x) => x.t0 <= x.to);
    return live && live.t0 >= live.from ? live : { ...live, phase: 'ukazka' };
  }

  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  function face(e, cls) {
    const flag = e.i.startsWith('flag');
    const n = el('span', cls, flag ? '' : e.i);
    if (flag) n.classList.add('po-party-flag');
    if (e.i === 'flags') n.classList.add('po-party-flags');
    n.setAttribute('aria-hidden', 'true');
    return n;
  }

  /* ---------- plátno: ohňostroj, konfety a všetko, čo lieta ---------- */
  function sky(canvas, e, word, noise) {
    const g = canvas.getContext('2d');
    const small = innerWidth < 700;
    const MAX = small ? 750 : 1900;
    const fx = new Set((e.fx || '').split(' '));
    const R = Math.random;
    const pick = (a) => a[Math.floor(R() * a.length)];
    let flood = -9, W = 0, H = 0, ps = [], frame = 0, last = 0, clock = 0, jobs = [], live = true;
    const size = () => {
      const q = Math.min(devicePixelRatio || 1, small ? 2 : 1.5);
      W = innerWidth; H = innerHeight;
      canvas.width = W * q; canvas.height = H * q;
      g.setTransform(q, 0, 0, q, 0, 0);
    };
    const art = (e.s || []).map((s) => {
      const c = el('canvas'); c.width = c.height = 96;
      const x = c.getContext('2d');
      x.font = '72px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", "Segoe UI Historic", sans-serif';
      x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = e.c[0];
      x.fillText(s, 48, 52);
      return c;
    });
    const add = (p) => { if (ps.length < MAX) ps.push({ a: 0, rot: R() * 6.3, vr: (R() - 0.5) * 9, g: 0, k: 0, ...p }); };
    const spark = (x, y, vx, vy, c, max, more) => add({ t: 'p', x, y, vx, vy, c, max, g: 130, k: 1.7, z: 1.5 + R() * 1.6, ...more });

    function burst(x, y, power = 1) {
      const c = pick(e.c), c2 = pick(e.c), heart = fx.has('heart') && R() < 0.7, ring = R() < 0.3;
      const n = Math.round((small ? 60 : 120) * power), v = (small ? 270 : 430) * Math.sqrt(power);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 6.283;
        if (heart) spark(x, y, (16 * Math.sin(a) ** 3) / 16 * v * 0.8, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16 * v * 0.8, i % 4 ? c : '#fff', 1.5 + R() * 0.5);
        else { const s = v * (ring ? 0.95 + R() * 0.05 : Math.sqrt(R())); spark(x, y, Math.cos(a) * s, Math.sin(a) * s, i % 3 ? c : c2, 1.1 + R() * 1.1); }
      }
      add({ t: 'glow', x, y, vx: 0, vy: 0, c, max: 0.45, z: small ? 130 : 240 });
      noise?.boom(power);
      if (art.length) for (let i = 0; i < 5; i++) add({ t: 'e', x, y, vx: (R() - 0.5) * 520, vy: -R() * 380, g: 420, k: 0.7, s: pick(art), z: 26 + R() * 20, max: 2.6 });
    }
    function rocket(x = W * (0.08 + R() * 0.84), y = H * (0.08 + R() * 0.36), done = () => burst(x, y, 0.7 + R() * 0.8)) {
      const time = 0.75;
      add({ t: 'r', x: x + (R() - 0.5) * 90, y: H + 10, x0: 0, tx: x, ty: y, vx: 0, vy: 0, c: '#fff2c4', max: time, z: 3, done });
    }
    function cannon(side, n) {
      for (let i = 0; i < n; i++) {
        const a = -(0.75 + R() * 0.62), s = (0.75 + R() * 0.95) * Math.max(760, H * 1.05);
        confetti(side < 0 ? -8 : W + 8, H * 0.96, Math.cos(a) * s * -side * Math.min(1, W / 1000 + 0.35), Math.sin(a) * s);
      }
    }
    function confetti(x, y, vx, vy) { add({ t: 'c', x, y, vx, vy, g: 560, k: 1.15, c: pick(e.c), z: 6 + R() * 8, max: 6 }); }

    // Text z ohňostroja: iskry vyletia zo stredu a poskladajú písmená.
    function write(text, cx, cy, width) {
      const c = el('canvas'), x = c.getContext('2d', { willReadFrequently: true });
      const font = (px) => `900 ${px}px Roboto, "Helvetica Neue", Arial, sans-serif`;
      x.font = font(100);
      const px = Math.min(small ? 110 : 230, (100 * width) / x.measureText(text).width);
      c.width = width + 20; c.height = px * 1.3;
      x.font = font(px); x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText(text, c.width / 2, c.height / 2);
      const data = x.getImageData(0, 0, c.width, c.height).data, dots = [];
      const step = Math.max(3, Math.round(px / 26));
      for (let j = 0; j < c.height; j += step) for (let i = 0; i < c.width; i += step) if (data[(j * c.width + i) * 4 + 3] > 128) dots.push([i - c.width / 2, j - c.height / 2]);
      const keep = Math.min(1, (MAX * 0.85) / dots.length), k = 5;
      for (const [i, j] of dots) if (R() < keep) spark(cx, cy, i * k, j * k, R() < 0.25 ? '#fff' : pick(e.c), 2.1 + R() * 0.7, { k, g: 0, hold: 1.7, z: step * 0.62, dot: true });
      add({ t: 'glow', x: cx, y: cy, vx: 0, vy: 0, c: e.c[0], max: 0.6, z: Math.min(W, 700) * 0.6 });
    }

    const at = (s, f) => jobs.push({ s: clock + s, f });
    const every = (gap, f) => { const go = () => { f(); at(gap(), go); }; go(); };
    const slow = (a, b) => () => (clock < 25 ? a : b) * (0.6 + R() * 0.8);
    // Výbuch toho, čo k sviatku patrí, z daného miesta.
    function spray(x, y, n) {
      for (let i = 0; i < n; i++) {
        const a = R() * 6.283, v = 160 + R() * 620, go = { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 260, k: 0.9 };
        if (fx.has('petals') && R() < 0.75) petal(go);
        else if (art.length && R() < (fx.has('conf') ? 0.35 : 0.8)) add({ t: 'e', g: 420, s: pick(art), z: 26 + R() * 28, max: 4, ...go });
        else if (fx.has('snow')) add({ t: 'o', g: 160, c: '#fff', z: 2 + R() * 4, max: 5, ...go });
        else confetti(x, y, go.vx, go.vy);
      }
      noise?.pop();
    }
    const petal = (more) => add({ t: 'petal', x: R() * W, y: -14, vx: (R() - 0.5) * 60, vy: 45 + R() * 70, vr: (R() - 0.5) * 3, c: pick(e.c), z: 9 + R() * 11, max: 14, ...more });
    function finale() {
      if (fx.has('conf')) { cannon(-1, small ? 90 : 220); cannon(1, small ? 90 : 220); noise?.pop(); }
      if (fx.has('fire')) for (let i = 0; i < (small ? 5 : 9); i++) at(i * 0.13, () => rocket());
      if (!fx.has('conf') && !fx.has('fire')) spray(W / 2, H * 0.45, small ? 45 : 110);
      if (fx.has('water')) flood = clock;
    }
    function show() {
      if (e.calm) { every(slow(0.09, 0.14), ember); return; }
      finale();
      if (fx.has('fire')) every(slow(small ? 0.75 : 0.42, 1.3), () => rocket());
      if (fx.has('conf')) { every(slow(4.5, 8), () => { cannon(-1, small ? 30 : 80); cannon(1, small ? 30 : 80); }); every(slow(0.06, 0.1), () => confetti(R() * W, -10, (R() - 0.5) * 160, 60)); }
      if (fx.has('rain')) every(slow(small ? 0.32 : 0.16, 0.3), () => add({ t: 'e', x: R() * W, y: -40, vx: (R() - 0.5) * 60, vy: 90 + R() * 120, vr: (R() - 0.5) * 3, s: pick(art), z: 24 + R() * 30, max: 11 }));
      if (fx.has('petals')) every(slow(small ? 0.09 : 0.04, 0.08), () => petal());
      if (fx.has('stars')) for (let i = 0; i < (small ? 70 : 190); i++) add({ t: 'star', x: R() * W, y: R() * H, vx: 0, vy: 0, c: pick(e.c), z: 0.7 + R() * 1.8, max: 1e6 });
      if (fx.has('comet')) every(slow(3.2, 6), () => add({ t: 'comet', x: -30, y: H * (0.04 + R() * 0.3), vx: W * 0.42, vy: H * 0.07, c: '#fff6d0', z: 5, max: 4 }));
      if (fx.has('up')) every(slow(small ? 0.2 : 0.1, 0.2), () => add({ t: 'e', x: R() * W, y: H + 40, vx: (R() - 0.5) * 50, vy: -(130 + R() * 230), rot: 0, vr: (R() - 0.5) * 0.6, s: pick(art), z: 26 + R() * 42, max: 9 }));
      if (fx.has('snow')) every(slow(0.03, 0.05), () => add({ t: 'o', x: R() * W, y: -8, vx: (R() - 0.5) * 40, vy: 50 + R() * 90, c: '#fff', z: 1.5 + R() * 3, max: 14 }));
      if (fx.has('bats')) every(slow(0.35, 0.8), () => { const s = R() < 0.5 ? -1 : 1; add({ t: 'bat', x: s < 0 ? W + 40 : -40, y: H * R() * 0.8, vx: s * (190 + R() * 240), vy: 0, z: 16 + R() * 26, max: 8 }); });
    }
    const ember = () => add({ t: 'o', x: R() * W, y: H + 6, vx: (R() - 0.5) * 24, vy: -(26 + R() * 60), c: pick(e.c), z: 1.4 + R() * 3.2, max: 15, soft: true });

    function draw(p) {
      const f = 1 - p.a / p.max;
      if (p.t === 'p') {
        g.globalCompositeOperation = 'lighter'; g.globalAlpha = Math.min(1, f * 1.8); g.strokeStyle = g.fillStyle = p.c;
        if (p.dot) { g.beginPath(); g.arc(p.x, p.y, p.z, 0, 6.3); g.fill(); } else { g.lineWidth = p.z; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - p.vx * 0.055, p.y - p.vy * 0.055); g.stroke(); }
      } else if (p.t === 'glow') {
        g.globalCompositeOperation = 'lighter'; g.globalAlpha = f * 0.4;
        const q = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.z); q.addColorStop(0, p.c); q.addColorStop(1, 'transparent');
        g.fillStyle = q; g.fillRect(p.x - p.z, p.y - p.z, p.z * 2, p.z * 2);
      } else if (p.t === 'r') {
        g.globalCompositeOperation = 'lighter'; g.globalAlpha = 1; g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.z, 0, 6.3); g.fill();
      } else if (p.t === 'c') {
        g.globalCompositeOperation = 'source-over'; g.globalAlpha = Math.min(1, f * 4); g.fillStyle = p.c;
        g.save(); g.translate(p.x, p.y); g.rotate(p.rot); g.scale(1, Math.cos(p.a * 7 + p.z)); g.fillRect(-p.z / 2, -p.z / 3.2, p.z, p.z / 1.6); g.restore();
      } else if (p.t === 'e') {
        g.globalCompositeOperation = 'source-over'; g.globalAlpha = Math.min(1, f * 4);
        g.save(); g.translate(p.x, p.y); g.rotate(p.rot % 6.3); g.drawImage(p.s, -p.z / 2, -p.z / 2, p.z, p.z); g.restore();
      } else if (p.t === 'o') {
        g.globalCompositeOperation = 'source-over'; g.globalAlpha = Math.min(p.soft ? 0.85 : 0.9, f * 3, p.a * 2) * (p.soft ? 0.7 + 0.3 * Math.sin(p.a * 3 + p.rot) : 1);
        g.fillStyle = p.c; g.beginPath(); g.arc(p.x + Math.sin(p.a * 1.3 + p.rot) * 14, p.y, p.z, 0, 6.3); g.fill();
      } else if (p.t === 'petal') {
        g.globalCompositeOperation = 'source-over'; g.globalAlpha = Math.min(0.95, f * 4); g.fillStyle = p.c;
        g.save(); g.translate(p.x + Math.sin(p.a * 1.5 + p.z) * 24, p.y); g.rotate(p.rot); g.scale(1, 0.55 + 0.4 * Math.sin(p.a * 2.2 + p.z)); g.beginPath(); g.ellipse(0, 0, p.z, p.z * 0.62, 0, 0, 6.3); g.fill(); g.restore();
      } else if (p.t === 'star') {
        g.globalCompositeOperation = 'source-over'; g.globalAlpha = 0.45 + 0.55 * Math.sin(p.a * 2 + p.rot); if (g.globalAlpha > 0) { g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.z, 0, 6.3); g.fill(); }
      } else if (p.t === 'comet') {
        g.globalCompositeOperation = 'lighter'; g.globalAlpha = 1;
        const q = g.createLinearGradient(p.x, p.y, p.x - p.vx * 0.6, p.y - p.vy * 0.6); q.addColorStop(0, p.c); q.addColorStop(1, 'transparent');
        g.strokeStyle = q; g.lineCap = 'round'; g.lineWidth = p.z * 1.6; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - p.vx * 0.6, p.y - p.vy * 0.6); g.stroke();
        g.fillStyle = '#fff'; g.beginPath(); g.arc(p.x, p.y, p.z, 0, 6.3); g.fill();
      } else if (p.t === 'bat') {
        const w = p.z, u = Math.sin(p.a * 17) * w * 0.55, y = p.y + Math.sin(p.a * 2.4 + p.rot) * 42;
        g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.fillStyle = '#05010a'; g.strokeStyle = '#b45cff'; g.lineWidth = 1;
        g.beginPath(); g.moveTo(p.x, y - w * 0.2); g.quadraticCurveTo(p.x - w * 0.7, y - w * 0.5 - u, p.x - w * 1.5, y - u); g.quadraticCurveTo(p.x - w * 0.7, y + w * 0.1, p.x, y + w * 0.4);
        g.quadraticCurveTo(p.x + w * 0.7, y + w * 0.1, p.x + w * 1.5, y - u); g.quadraticCurveTo(p.x + w * 0.7, y - w * 0.5 - u, p.x, y - w * 0.2); g.fill(); g.stroke();
      }
    }
    function step(now) {
      if (!live) return;
      frame = requestAnimationFrame(step);
      const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now; clock += dt;
      const due = jobs.filter((j) => j.s <= clock); jobs = jobs.filter((j) => j.s > clock); due.forEach((j) => j.f());
      g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, W, H);
      // Oblievačka: voda zaplaví obrazovku a klesne.
      if (fx.has('water')) {
        const s = clock - flood, top = H * (s < 0.5 ? 1 - s * 1.7 : Math.min(0.87, 0.15 + (s - 0.5) * 0.4));
        for (const [n, c] of [[0, 'rgb(70 180 255 / .38)'], [1, 'rgb(150 220 255 / .42)']]) {
          g.fillStyle = c; g.beginPath(); g.moveTo(0, H);
          for (let i = 0; i <= W + 20; i += 20) g.lineTo(i, top + n * 16 + Math.sin(i / 95 + clock * (2.2 + n) + n * 2) * 13 + Math.sin(i / 41 - clock * 1.7) * 5);
          g.lineTo(W + 20, H); g.fill();
        }
      }
      const next = [], boom = [];
      for (const p of ps) {
        p.a += dt;
        if (p.t === 'r') {
          const q = Math.min(1, p.a / p.max), s = 1 - (1 - q) ** 2; p.x += (p.tx - p.x) * q * 0.2; p.y = H + (p.ty - H) * s;
          if (R() < 0.8) next.push({ t: 'p', a: 0, x: p.x, y: p.y, vx: (R() - 0.5) * 50, vy: 60 + R() * 60, c: '#ffb347', max: 0.45, g: 90, k: 1, z: 1.6, rot: 0, vr: 0 });
          if (p.a >= p.max) { boom.push(p.done); continue; }
        } else {
          const drag = Math.exp(-p.k * dt);
          if (p.hold && p.a > p.hold) { p.vy += 260 * dt; p.k = 0.4; }
          p.vx *= drag; p.vy = p.vy * drag + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
        }
        if (p.a < p.max && p.y < H + 90 && p.y > -H) { draw(p); next.push(p); }
      }
      ps = next; boom.forEach((f) => f());
    }
    size();
    addEventListener('resize', size);
    frame = requestAnimationFrame(step);
    return {
      show, finale, at,
      touch(x, y) { if (fx.has('fire')) burst(x, y); else spray(x, y, small ? 14 : 26); },
      intro() { rocket(W / 2, H * 0.44, () => write(word, W / 2, H * 0.44, Math.min(W * 0.9, 1100))); at(0.25, () => rocket(W * 0.2, H * 0.25)); at(0.4, () => rocket(W * 0.8, H * 0.25)); },
      stop() { live = false; cancelAnimationFrame(frame); removeEventListener('resize', size); },
    };
  }

  /* ---------- zvuky ----------
   * Tiché, vyrobené priamo v prehliadači. Kým prehliadač zvuk nepovolí, čaká sa na prvé kliknutie. */
  const HUSH = 'uis2:ticho';
  const hushed = () => { try { return !!localStorage.getItem(HUSH); } catch { return false; } };
  const TUNES = { // [výška v poltónoch od C5, začiatok v sekundách]
    fanfare: [[0, 0], [4, 0.13], [7, 0.26], [12, 0.42], [7, 0.62], [12, 0.76], [16, 0.76]],
    party: [[7, 0], [7, 0.12], [9, 0.24], [12, 0.4], [16, 0.56], [12, 0.72], [19, 0.88]],
    bells: [[12, 0], [16, 0.22], [19, 0.44], [24, 0.7], [19, 0.98], [16, 1.2]],
    sweet: [[4, 0], [7, 0.24], [11, 0.48], [14, 0.76], [12, 1.08]],
    silly: [[12, 0], [6, 0.16], [12, 0.32], [6, 0.48], [0, 0.72], [-12, 1]],
    spooky: [[-12, 0], [-9, 0.36], [-6, 0.72], [-13, 1.15]],
    keys: [[24, 0], [28, 0.07], [26, 0.15], [31, 0.24], [27, 0.36], [24, 0.45], [30, 0.56], [26, 0.68]],
    calm: [[-5, 0], [2, 0.9]],
  };
  function sound(e) {
    const Ctx = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!Ctx) return null;
    let x = null, out = null, hiss = null, played = false, lastBoom = 0;
    const ready = () => !!x && x.state === 'running' && !hushed();
    function tone(f, t, len, vol, type = 'sine') {
      const o = x.createOscillator(), v = x.createGain();
      o.type = type; o.frequency.value = f; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(vol, t + 0.012); v.gain.exponentialRampToValueAtTime(0.0001, t + len);
      o.connect(v).connect(out); o.start(t); o.stop(t + len + 0.05); return o;
    }
    function puff(t, len, vol, from, to) {
      const s = x.createBufferSource(), f = x.createBiquadFilter(), v = x.createGain();
      s.buffer = hiss; f.type = 'lowpass'; f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + len);
      v.gain.setValueAtTime(vol, t); v.gain.exponentialRampToValueAtTime(0.0001, t + len); s.connect(f).connect(v).connect(out); s.start(t, Math.random()); s.stop(t + len);
    }
    function tune() {
      if (!ready() || played) return;
      played = true;
      const long = e.calm || /bells|sweet|spooky/.test(e.snd);
      for (const [n, at] of TUNES[e.calm ? 'calm' : e.snd] || TUNES.party) {
        const f = 523.25 * 2 ** (n / 12), t = x.currentTime + 0.05 + at;
        tone(f, t, long ? 1.8 : 0.5, 0.3, e.snd === 'silly' ? 'square' : 'triangle'); tone(f * 2, t, long ? 1 : 0.3, 0.08);
      }
    }
    const wake = () => {
      if (hushed()) return;
      if (!x) {
        x = new Ctx(); out = x.createGain(); out.gain.value = 0.2; out.connect(x.destination);
        hiss = x.createBuffer(1, x.sampleRate * 2, x.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        x.onstatechange = () => { if (wanted) tune(); };
      }
      if (x.state === 'suspended') x.resume().catch(() => {}); else if (wanted) tune();
    };
    let wanted = false;
    return {
      wake,
      start() { wanted = true; wake(); tune(); },
      again() { played = false; tune(); },
      boom(power = 1) {
        const now = performance.now();
        if (!ready() || now - lastBoom < 260) return;
        lastBoom = now; const t = x.currentTime;
        puff(t, 0.55, 0.3 * power, 900, 70); const o = tone(95, t, 0.4, 0.4 * power); o.frequency.exponentialRampToValueAtTime(38, t + 0.35);
        for (let i = 0; i < 5; i++) puff(t + 0.18 + Math.random() * 0.45, 0.04, 0.09, 6000, 2500);
      },
      pop() { if (ready()) { const t = x.currentTime; puff(t, 0.16, 0.4, 3200, 300); tone(420, t, 0.12, 0.16).frequency.exponentialRampToValueAtTime(130, t + 0.1); } },
      hush(on) { try { on ? localStorage.setItem(HUSH, '1') : localStorage.removeItem(HUSH); } catch { /* nevadí */ } if (on) x?.suspend(); else wake(); },
      stop() { wanted = false; if (x) { out.gain.linearRampToValueAtTime(0, x.currentTime + 0.25); const c = x; x = null; setTimeout(() => c.close().catch(() => {}), 350); } },
    };
  }

  /* ---------- scény ---------- */
  function scene(e, box) {
    const sc = el('div', `po-sc po-sc-${e.sc}`); sc.setAttribute('aria-hidden', 'true');
    const many = (n, cls) => { for (let i = 0; i < n; i++) { const b = el('i', cls); b.style.setProperty('--i', i); sc.append(b); } };
    if (e.sc === 'heart') sc.append(el('b', '', '♥\uFE0E'));
    if (e.sc === 'spots') many(4, 'po-sc-beam');
    if (e.sc === 'sky') many(4, 'po-sc-cloud');
    if (e.sc === 'candles') many(innerWidth < 700 ? 5 : 11, 'po-sc-candle');
    if (e.sc === 'xmas') many(innerWidth < 700 ? 9 : 22, 'po-sc-bulb');
    if (e.sc === 'moon') { sc.append(el('b')); many(2, 'po-sc-fog'); }
    if (e.sc === 'dark') {
      const move = (ev) => { sc.style.setProperty('--mx', `${ev.clientX}px`); sc.style.setProperty('--my', `${ev.clientY}px`); };
      box.addEventListener('pointermove', move); box.addEventListener('pointerdown', move);
      for (const [x, y, t] of [[12, 22, '👀'], [84, 30, '🧹'], [18, 78, '🧙'], [80, 80, '👻'], [50, 9, '🦉']]) { const b = el('span', '', t); b.style.left = `${x}%`; b.style.top = `${y}%`; sc.append(b); }
    }
    return sc;
  }

  /* ---------- samotná oslava ---------- */
  function play(e, { name = '', lang = 'sk', from, link, close }) {
    const L = Math.max(0, ['sk', 'en', 'cz'].indexOf(lang));
    const say = (a) => a[L];
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const before = document.activeElement;
    const who4 = e.me ? name : '';
    const word = who4 || e.word || '';
    const noise = sound(e);
    const box = el('div', `po-party po-party-${e.k}${e.light ? ' po-party-light' : ''}${e.soft ? ' po-party-soft' : ''}${e.calm ? ' po-party-calm' : ''}${still ? ' po-party-still' : ''}${/flip/.test(e.fx) && !still ? ' po-party-flip' : ''}`);
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', say(e.t));
    const [x1, x2, x3 = x1] = e.c;
    for (const [k, v] of [['--p1', x1], ['--p2', x2], ['--p3', x3], ['--b1', e.bg[0]], ['--b2', e.bg[1]]]) box.style.setProperty(k, v);
    const canvas = el('canvas'); canvas.setAttribute('aria-hidden', 'true');
    const rays = el('div', 'po-party-rays');
    const line = (cls, text) => { const n = el('p', cls, text); n.style.setProperty('--n', Math.max(4, text.length)); return n; };
    const card = el('div', 'po-party-card');
    const timer = el('p', 'po-party-timer');
    const sign = el('p', 'po-party-sign', say(['Praje, ', 'Best wishes, ', 'Přeje, ']));
    const who = el('a', '', from); who.href = link; who.target = '_blank'; who.rel = 'noopener noreferrer'; sign.append(who);
    const ok = el('button', 'po-party-ok', e.calm ? say(['Zavrieť', 'Close', 'Zavřít']) : say(['Ďakujem!', 'Thank you!', 'Děkuji!'])); ok.type = 'button';
    const more = el('button', 'po-party-more', say(['Ešte raz odpáliť', 'Fire again', 'Ještě jednou odpálit'])); more.type = 'button';
    const x = el('button', 'po-party-x', '×'); x.type = 'button'; x.setAttribute('aria-label', say(['Zavrieť', 'Close', 'Zavřít']));
    const row = el('div', 'po-party-row'); row.append(ok); if (!e.calm && !still) row.append(more);
    card.append(face(e, 'po-party-face'));
    if (who4) card.append(line('po-party-name', who4));
    card.append(line('po-party-title', say(e.t)));
    if (e.big) box.classList.add('po-party-tall');
    if (e.big) card.append(line('po-party-big', e.big(e.year)));
    const date = (d) => d.toLocaleDateString(['sk', 'en-GB', 'cs'][L], { day: 'numeric', month: 'long' });
    const days = date(e.a) + (+e.a === +e.b ? '' : ` – ${date(e.b)}`);
    const when = e.phase === 'pred' ? (e.wait ? say(e.wait).replace('{n}', e.left) : `${say(['Už', 'Coming up on', 'Už'])} ${days}`) : days;
    card.append(timer, el('p', 'po-party-text', say(e.m)), e.midnight ? '' : el('p', 'po-party-when', when), e.calm ? '' : sign, row);
    const mute = el('button', 'po-party-x po-party-mute'); mute.type = 'button';
    const paintMute = () => { const off = hushed(); mute.textContent = off ? '🔇' : '🔊'; mute.setAttribute('aria-label', off ? say(['Zapnúť zvuk', 'Turn sound on', 'Zapnout zvuk']) : say(['Vypnúť zvuk', 'Turn sound off', 'Vypnout zvuk'])); };
    paintMute(); mute.onclick = () => { noise?.hush(!hushed()); paintMute(); };
    if (e.sc) box.append(scene(e, box));
    if (!e.light && !e.sc || e.sc === 'sky') box.append(rays);
    box.append(canvas, card, ...(noise ? [mute] : []), x);

    let s = null, tick = 0, gone = false;
    const later = [];
    function end() {
      if (gone) return;
      gone = true; s?.stop(); noise?.stop(); clearInterval(tick); later.forEach(clearTimeout);
      document.removeEventListener('keydown', key, true); document.removeEventListener('visibilitychange', seen);
      document.documentElement.classList.remove('po-lock');
      box.classList.add('po-party-gone'); setTimeout(() => box.remove(), still ? 0 : 300);
      before?.focus?.({ preventScroll: true }); close?.();
    }
    function key(ev) {
      noise?.wake();
      if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); end(); return; }
      if (ev.key === 'Tab') {
        const all = [...box.querySelectorAll('button, a')], i = all.indexOf(document.activeElement);
        ev.preventDefault(); ev.stopPropagation(); all[(i + (ev.shiftKey ? -1 : 1) + all.length) % all.length].focus();
      } else if (ev.key !== 'Enter' && ev.key !== ' ') ev.stopPropagation(); // skratky stránky počas oslavy nefungujú
    }
    ok.onclick = x.onclick = end;
    more.onclick = () => { noise?.again(); s?.finale(); card.classList.remove('po-party-slam'); void card.offsetWidth; card.classList.add('po-party-slam'); };
    box.addEventListener('pointerdown', (ev) => { if (ev.target.closest('button, a')) return; noise?.wake(); if (!e.calm) s?.touch(ev.clientX, ev.clientY); });

    // Na Silvestra odpočet do polnoci, o polnoci to vybuchne ešte raz.
    const midnight = e.midnight ? day(e.year, 1, 1).getTime() : 0;
    if (midnight > Date.now() && midnight - Date.now() < 864e5) {
      const paint = () => {
        const n = Math.ceil((midnight - Date.now()) / 1000);
        if (n <= 0) { clearInterval(tick); timer.textContent = `${say(['Je to tu!', 'It’s here!', 'Je to tady!'])}`; timer.classList.add('po-party-now'); s?.finale(); s?.at(0.9, s.finale); s?.at(1.8, s.finale); return; }
        timer.textContent = `${say(['Do polnoci', 'Until midnight', 'Do půlnoci'])} ${[n / 3600, (n / 60) % 60, n % 60].map((v) => String(Math.floor(v)).padStart(2, '0')).join(':')}`;
      };
      paint(); tick = setInterval(paint, 250);
    } else timer.remove();

    function go() {
      document.body.append(box);
      document.documentElement.classList.add('po-lock');
      document.addEventListener('keydown', key, true);
      if (!still) {
        try { s = sky(canvas, e, word.toLocaleUpperCase('sk'), noise); } catch (err) { console.warn('[UIS2]', err); }
        // Pri ohňostroji sa najprv na tmavej oblohe rozsvieti meno.
        if (s && word && /fire/.test(e.fx)) { box.classList.add('po-party-dark'); s.intro(); later.push(setTimeout(() => { box.classList.remove('po-party-dark'); s.show(); noise?.start(); }, 2500)); }
        else { s?.show(); noise?.start(); }
      } else noise?.start();
      card.classList.add('po-party-slam');
      ok.focus({ preventScroll: true });
    }
    // Na karte otvorenej na pozadí počká, kým ju človek uvidí.
    function seen() { if (!document.hidden) { document.removeEventListener('visibilitychange', seen); go(); } }
    if (document.hidden) document.addEventListener('visibilitychange', seen); else go();
    return end;
  }

  return { DAYS, today, find, face, play };
})();
