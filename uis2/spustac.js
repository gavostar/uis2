/* UIS2 – spustí najnovší stiahnutý kód. Musí mať platný podpis autora, inak beží verzia z inštalácie. */
(async () => {
  const OWN = '1.5.1', KEY = 'MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEcOaJazYkjd2Jksimni0ZwD7AHRcO2fqB0RLm+ZUGbC8lg6YnZip6EsSBnP+GhmQb7Fr6iXQq2AuXIePCIGyUfA==';
  const num = (v) => v.split('.').reduce((a, b) => a * 1000 + Number(b), 0);
  const bytes = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  let done = false, forged = false, known = '';
  try {
    known = localStorage.getItem('uis2:verzia') || '';
    const all = localStorage.getItem('uis2:kod') || '', cut = all.indexOf('\n');
    const [v, sig] = all.slice(2, Math.max(cut, 2)).split(' ');
    if (cut > 0 && num(v) > num(OWN)) {
      const code = all.slice(cut + 1), alg = { name: 'ECDSA', namedCurve: 'P-256' };
      const key = await crypto.subtle.importKey('spki', bytes(KEY), alg, false, ['verify']);
      if (await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, bytes(sig), new TextEncoder().encode(`${v}\n${code}`))) {
        (0, eval)(code);
        done = true;
      } else forged = true;
    }
  } catch { /* spustí sa verzia z inštalácie */ }
  if (done) return;
  // Novšia verzia existuje, ale tento prehliadač ju nevie spustiť: UIS 2 poradí ručnú aktualizáciu.
  if (!forged && /^\d+(\.\d+)+$/.test(known) && num(known) > num(OWN)) globalThis.UIS2_RUCNE = known;
  globalThis.UIS2_ZALOHA();
})();
