// Zo zdrojov v uis2/ poskladá stiahnut/UIS2.zip, uis2.user.js a uis2.meta.js.
// Spustenie: node build.mjs   (pred vydaním zvýš verziu v uis2/manifest.json)
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

mkdirSync(new URL('stiahnut/', import.meta.url), { recursive: true });

const src = (f) => readFileSync(new URL(`uis2/${f}`, import.meta.url), 'utf8').trim();
const out = (f, s) => writeFileSync(new URL(`stiahnut/${f}`, import.meta.url), s);
const { version, content_scripts: [{ js, css, matches }] } = JSON.parse(src('manifest.json'));
const icon = /'(data:[^']+)'/.exec(src('icon.js'))[1];
const SITE = 'https://github.com/gavostar/uis2';
const RAW = 'https://raw.githubusercontent.com/gavostar/uis2/main/stiahnut/';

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

const style = css.map(src).join('\n').replace(/[\\`]|\$\{/g, '\\$&');
out('uis2.meta.js', meta);
out('uis2.user.js', `${meta}
(function boot() {
'use strict';
const UIS2_VERSION = '${version}';
globalThis.UIS2_BOOT = \`(\${boot})()\`;
const CSS = \`
${style}
\`;

const run = () => {
if (document.documentElement.hasAttribute('data-uis2')) return; // už beží rozšírenie UIS2
const style = document.createElement('style');
style.textContent = CSS;
document.documentElement.prepend(style);

${js.map(src).join('\n\n')}
};

// Niektoré prehliadače spustia skript skôr, než vznikne samotná stránka.
if (document.documentElement) run();
else new MutationObserver((_, o) => { if (document.documentElement) { o.disconnect(); run(); } }).observe(document, { childList: true });
})();
`);
// Rozšírenie pre Chrome, Edge, Operu, Brave a Vivaldi. Súbory sú v koreni ZIPu, aby po rozbalení nevznikol priečinok v priečinku.
execFileSync('zip', ['-q', '-X', '-r', '-FS', fileURLToPath(new URL('stiahnut/UIS2.zip', import.meta.url)), 'manifest.json', 'icon.js', 'i18n.js', 'meniny.js', 'oslavy.js', 'content.js', 'style.css', 'icons', '-x', '*.DS_Store'], { cwd: fileURLToPath(new URL('uis2/', import.meta.url)) });
console.log(`UIS 2 ${version}: stiahnut/`);
