// Zo zdrojov v uis-po-starom/ poskladá docs/uis2.user.js a docs/uis2.meta.js.
// Spustenie: node build.mjs   (pred vydaním zvýš verziu v uis-po-starom/manifest.json)
import { readFileSync, writeFileSync } from 'node:fs';

const src = (f) => readFileSync(new URL(`uis-po-starom/${f}`, import.meta.url), 'utf8').trim();
const out = (f, s) => writeFileSync(new URL(`docs/${f}`, import.meta.url), s);
const { version, content_scripts: [{ js, css, matches }] } = JSON.parse(src('manifest.json'));
const icon = /'(data:[^']+)'/.exec(src('icon.js'))[1];
const SITE = 'https://gavostar.github.io/uis2/';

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
// @updateURL    ${SITE}uis2.meta.js
// @downloadURL  ${SITE}uis2.user.js
// ==/UserScript==
`;

const style = css.map(src).join('\n').replace(/[\\`]|\$\{/g, '\\$&');
out('uis2.meta.js', meta);
out('uis2.user.js', `${meta}
(function boot() {
'use strict';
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
console.log(`UIS 2 ${version}: docs/uis2.user.js, docs/uis2.meta.js`);
