# UIS 2

Neoficiálny, prehľadnejší vzhľad pre UIS Ekonomickej univerzity v Bratislave. Zadarmo, na iPhone, Android, tablet aj počítač.

**[Návod na inštaláciu krok za krokom](https://gavostar.github.io/uis2/)**

| Zariadenie | Prehliadač | Doplnok |
|---|---|---|
| iPhone, iPad | Safari | Userscripts |
| Android | Firefox | Tampermonkey |
| Windows, Mac, Linux | Chrome, Edge, Firefox, Opera, Brave, Vivaldi | Tampermonkey |
| Mac | Safari | Userscripts |

## Súkromie

UIS 2 beží len v prehliadači študenta a len na `is.euba.sk`. Nikam neposiela heslo, známky ani iné údaje. Na skúšku nikdy neprihlási ani neodhlási samo, vždy sa najprv opýta.

## Pre vývojárov

- `uis-po-starom/` je zdrojový kód. Dá sa načítať aj ako rozšírenie Chromu (`chrome://extensions` → Režim pre vývojárov → Načítať rozbalené).
- `node build.mjs` z neho poskladá `docs/uis2.user.js` a `docs/uis2.meta.js`. Pred vydaním zvýš verziu v `uis-po-starom/manifest.json`, inak sa používateľom neaktualizuje.
- `docs/` je webová stránka s návodom (GitHub Pages).

## Upozornenie

Projekt nepatrí Ekonomickej univerzite v Bratislave a škola zaň nezodpovedá. Pripomienky a návrhy: [Instagram](https://www.instagram.com/double_g.__/).
