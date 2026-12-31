/* UIS2 – stiahne z GitHubu najnovší kód a odloží ho na ďalšie načítanie stránky. Nič neposiela. */
(() => {
  if (self !== top) return;
  fetch('https://raw.githubusercontent.com/gavostar/uis2/main/stiahnut/uis2.kod.js', { credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-cache' })
    .then((r) => (r.ok ? r.text() : ''))
    .then((s) => {
      const v = /^\/\/([\d.]+) \S+\n/.exec(s)?.[1];
      if (!v) return;
      localStorage.setItem('uis2:verzia', v);
      if (s !== localStorage.getItem('uis2:kod')) localStorage.setItem('uis2:kod', s);
    })
    .catch(() => { /* bez internetu beží posledná stiahnutá verzia */ });
})();
