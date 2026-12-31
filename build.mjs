// Zo zdrojov v zdroj/ poskladá rozšírenie v uis2/ a súbory na stiahnutie v stiahnut/.
// Spustenie: node build.mjs   (pred vydaním zvýš verziu v uis2/manifest.json a doplň NOVINKY.md)
// Kód na automatickú aktualizáciu sa podpisuje kľúčom ~/.uis2/podpis.pem. Kľúč nikdy nepatrí na GitHub.
import { execFileSync } from 'node:child_process';
import { createPrivateKey, createPublicKey, sign } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';

const at = (f) => new URL(f, import.meta.url);
const read = (f) => readFileSync(at(f), 'utf8').trim();
const src = (f) => read(`zdroj/${f}`);
const out = (f, s) => writeFileSync(at(f), s);
mkdirSync(at('stiahnut/'), { recursive: true });

const key = createPrivateKey(readFileSync(process.env.UIS2_KLUC || `${homedir()}/.uis2/podpis.pem`));
const pub = createPublicKey(key).export({ type: 'spki', format: 'der' }).toString('base64');
if (!process.env.UIS2_KLUC && pub !== src('podpis.pub')) throw new Error('Iný kľúč než zdroj/podpis.pub: nainštalované UIS 2 by aktualizáciu odmietli.');

const { version, content_scripts: [{ matches }] } = JSON.parse(read('uis2/manifest.json'));
const icon = /'(data:[^']+)'/.exec(src('icon.js'))[1];
const SITE = 'https://github.com/gavostar/uis2';
const RAW = 'https://raw.githubusercontent.com/gavostar/uis2/main/stiahnut/';
const style = src('style.css').replace(/[\\`]|\$\{/g, '\\$&');

// Celé UIS 2 v jednom kuse.
const code = `(function boot() {
'use strict';
const UIS2_VERSION = '${version}';
globalThis.UIS2_BOOT = \`(\${boot})()\`;
const CSS = \`
${style}
\`;

const run = () => {
if (document.documentElement.hasAttribute('data-uis2')) return; // už beží
const style = document.createElement('style');
style.textContent = CSS;
document.documentElement.prepend(style);

${['icon.js', 'i18n.js', 'meniny.js', 'oslavy.js', 'content.js'].map(src).join('\n\n')}
};

// Niektoré prehliadače spustia skript skôr, než vznikne samotná stránka.
if (document.documentElement) run();
else new MutationObserver((_, o) => { if (document.documentElement) { o.disconnect(); run(); } }).observe(document, { childList: true });
})();
`;
const backup = `globalThis.UIS2_ZALOHA = () => {\n${code}};\n`;
const loader = src('spustac.js').replace('{{VERZIA}}', version).replace('{{KLUC}}', pub);

out('uis2/uis2.js', backup);
out('uis2/spustac.js', `${loader}\n`);
out('uis2/stahovac.js', `${src('stahovac.js')}\n`);

const signature = sign('sha256', Buffer.from(`${version}\n${code}`), { key, dsaEncoding: 'ieee-p1363' }).toString('base64');
out('stiahnut/uis2.kod.js', `//${version} ${signature}\n${code}`);

const meta = `// ==UserScript==
// @name         UIS 2
// @namespace    ${SITE}
// @version      ${version}
// @description  Prehľadný vzhľad pre UIS Ekonomickej univerzity v Bratislave. Neoficiálne, zadarmo.
// @author       double_g.__
// @homepageURL  ${SITE}
// @icon         ${icon}
${matches.map((m) => `// @match        ${m}`).join('\n')}
// @run-at       document-start
// @inject-into  content
// @grant        none
// @updateURL    ${RAW}uis2.meta.js
// @downloadURL  ${RAW}uis2.user.js
// ==/UserScript==
`;
out('stiahnut/uis2.meta.js', meta);
out('stiahnut/uis2.user.js', `${meta}
${backup}
// Tampermonkey sa aktualizuje sám.
if (typeof GM_info !== 'undefined' && GM_info?.scriptHandler === 'Tampermonkey') globalThis.UIS2_ZALOHA();
else {
${loader}

${src('stahovac.js')}
}
`);

// Rozšírenie pre Chrome, Edge, Operu, Brave a Vivaldi. Súbory sú v koreni ZIPu, aby po rozbalení nevznikol priečinok v priečinku.
execFileSync('zip', ['-q', '-X', '-r', '-FS', fileURLToPath(at('stiahnut/UIS2.zip')), 'manifest.json', 'uis2.js', 'spustac.js', 'stahovac.js', 'icons', '-x', '*.DS_Store'], { cwd: fileURLToPath(at('uis2/')) });
console.log(`UIS 2 ${version}: hotovo`);
