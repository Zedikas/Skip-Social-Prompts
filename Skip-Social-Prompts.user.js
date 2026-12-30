// ==UserScript==
// @name         Skip Social Prompts
// @namespace    local.reader
// @version      1.0.0
// @description  Display links already included on two landing pages. Keep manual age confirmation.
// @match        https://free-18-sites-ea.pages.dev/*
// @match        https://all-in-one-netflixio.pages.dev/*
// @run-at       document-idle
// @noframes
// @grant        none
// ==/UserScript==
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const hide = node => node?.style.setProperty('display', 'none', 'important');
  if (location.hostname === 'free-18-sites-ea.pages.dev') {
    const age = byId('b1');
    const rows = [...document.querySelectorAll('#list div.site[data-name]')];
    if (!age || age.disabled || !rows.length || !byId('c1') || !byId('lockstate')) return;
    // Read only the embedded JSON dictionary. Never evaluate page source.
    const match = [...document.scripts].map(s =>
      s.textContent.match(/\bconst\s+urls\s*=\s*(\{[^;]*\})\s*;/)
    ).find(Boolean);
    if (!match) return;
    let links;
    try {
      const dict = JSON.parse(match[1]);
      links = rows.map(row => {
        const name = row.dataset.name;
        const dest = dict[name];
        if (typeof dest !== 'string' || !/^[a-z0-9.-]+\.[a-z]{2,}(?:\/[^\s]*)?$/i.test(dest)) throw Error();
        const a = document.createElement('a');
        a.className = 'site';
        a.href = 'https://' + dest;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.append(...[...row.childNodes].map(n => n.cloneNode(true)));
        a.querySelector('.nm').textContent = name;
        a.querySelector('.lock').textContent = 'OPEN';
        return a;
      });
    } catch { return; }
    age.addEventListener('click', event => {
      if (!event.isTrusted || !age.disabled || !byId('c1').textContent.includes('✓')) return;
      rows.forEach((row, i) => row.replaceWith(links[i]));
      byId('lockstate').textContent = 'Directory';
      byId('lockstate').style.color = 'inherit';
    });
    hide(byId('link')?.closest('.step'));
    hide(byId('bf')?.closest('.step'));
    hide(byId('count')?.closest('.row'));
    hide(byId('fill')?.closest('.track'));
  } else if (location.hostname === 'all-in-one-netflixio.pages.dev') {
    const panel = byId('step2');
    const card = panel?.closest('.card');
    if (!card || !panel.querySelector('a.offer[href^="https://"]') || !byId('step1')) return;
    for (const id of ['step1','tgOverlay','pasteOverlay']) hide(byId(id));
    hide(panel.querySelector('.step-label'));
    hide(card.querySelector('.bars'));
    hide(document.querySelector('main > .sub'));
    const heading = byId('h-step2');
    if (heading) heading.textContent = 'Available links';
    panel.hidden = false;
    card.style.removeProperty('display');
    panel.querySelectorAll('a').forEach(a => a.rel = 'noopener noreferrer');
  }
})();
