// A shared link takes precedence over this browser's last selection.
const preference = 'falcon-v2-language';
function currentLanguage() {
  const lang = new URLSearchParams(globalThis.location?.search).get('lang')?.toLowerCase();
  if (['en', 'zh', 'zh-cn', 'zh-hans'].includes(lang)) {
    const choice = lang === 'en' ? 'en' : 'zh-CN';
    try { localStorage.setItem(preference, choice); } catch { /* URL works without storage. */ }
    return choice;
  }
  try { return localStorage.getItem(preference) === 'zh-CN' ? 'zh-CN' : 'en'; }
  catch { return 'en'; }
}
export const language = currentLanguage();
export const zh = language === 'zh-CN';
export const pick = (en, cn) => zh ? cn : en;
export const printers = {
  U1:'Snapmaker U1', S1:'Anycubic Kobra S1 / S1 Combo', P1S:'Bambu Lab P1S', P2S:'Bambu Lab P2S',
  A1:'Bambu Lab A1', V3SE:'Creality Ender-3 V3 SE'
};
const printerKey = 'falcon-v2-printer';
const validPrinter = id => Object.hasOwn(printers,id);
function initialPrinter() {
  const id = new URLSearchParams(globalThis.location?.search).get('printer')?.toUpperCase();
  try {
    if (validPrinter(id)) localStorage.setItem(printerKey,id);
    const saved = localStorage.getItem(printerKey);
    if (validPrinter(saved)) return saved;
  } catch { /* Private browsing still supports shared links. */ }
  return validPrinter(id) ? id : 'U1';
}
export let machine = initialPrinter(), query, homeUrl, refUrl;
function updatePaths() {
  query = '?lang=' + language + '&printer=' + machine + '&rev=e4b';
  homeUrl = './' + query;
  refUrl = 'reference.html' + query;
}
updatePaths();
export function setPrinter(id) {
  if (!validPrinter(id)) return;
  machine = id;
  try { localStorage.setItem(printerKey,id); } catch {}
  updatePaths();
  const url = new URL(location.href);
  url.search = query;
  history.replaceState(history.state,'',url);
  for (const a of document.querySelectorAll('a[href*="printer="]')) {
    const target = new URL(a.href);
    target.searchParams.set('printer',machine);
    a.href = target.href;
    if (a.textContent.includes('printer=')) a.textContent = a.host + a.pathname + a.search;
  }
}

function translatePage() {
  document.documentElement.lang = language;
  document.title = document.querySelector('#topbar') ? 'Falcon V2 · D + E4 版装配技术手册' : 'Falcon V2 · 装配指南';
  // Only fixed translations from the site's markup contain HTML.
  for (const el of document.querySelectorAll('[data-zh-html]')) el.innerHTML = el.dataset.zhHtml;
  for (const el of document.querySelectorAll('[data-zh-text]')) {
    const text = [...el.childNodes].find(n => n.nodeType === Node.TEXT_NODE && n.data.trim());
    if (text) text.data = el.dataset.zhText;
  }
  for (const name of ['aria-label','placeholder','title','alt']) {
    const attr = 'data-zh-' + name;
    for (const el of document.querySelectorAll('[' + attr + ']')) el.setAttribute(name, el.getAttribute(attr));
  }
}

function configureLinks() {
  for (const a of document.querySelectorAll('a[href="./"],a[href^="reference.html"]')) {
    a.search = query;
  }
  const share = document.querySelector('a[href="https://evanprogramming.github.io/falcon-v2-assembly-guide/"]');
  if (share) {
    share.search = query;
    share.textContent = share.host + share.pathname + query;
  }
  const other = pick('zh-CN', 'en');
  function refresh(link) {
    const url = new URL(location.href);
    url.searchParams.set('lang', other);
    url.searchParams.set('printer',machine);
    url.searchParams.set('rev','e4b');
    if (document.querySelector('#topbar') && !location.hash.startsWith('#step-')) {
      const targets = document.querySelectorAll('main section[id],main article[id],#kit,#motor-check,#print-inventory,#slicer-projects,#adhesive,#petg-parts,#build-map');
      const target = document.getElementById(location.hash.slice(1));
      const marker = Math.max(160, innerHeight * .27);
      const active = [...targets].filter(el => {
        const box = el.getBoundingClientRect();
        return box.top <= marker && box.bottom > marker;
      }).at(-1);
      // Keep an explicit anchor when its content is still in view, including
      // while a diagram or dialog is closing. Otherwise follow the reader.
      const box = target?.getBoundingClientRect();
      const atTarget = box && box.top < innerHeight * .55 && box.bottom > 90 &&
        (!target.matches('section') || box.top >= -50);
      if (!atTarget && active) url.hash = active.id;
    }
    link.href = url.href;
  }
  for (const link of document.querySelectorAll('.language')) {
    link.lang = link.hreflang = other;
    link.textContent = pick('简体中文','English');
    refresh(link);
    for (const event of ['focus','pointerdown','click']) link.addEventListener(event,()=>refresh(link));
    window.addEventListener('hashchange',()=>refresh(link));
  }
}
if (typeof document !== 'undefined') {
  if (zh) translatePage();
  configureLinks();
}
