import {savedSteps} from './locale.js?rev=e1';
import {zh, pick} from './locale.js?rev=e1';
import './zh-reference.js?rev=e1';
import {chinesePart, plateTitles} from './zh-parts.js?rev=e1';
import { createViewer } from './viewer.js?rev=e1';
import { PRINT_PARTS, PLATES } from './data.js?rev=d13';

/* ==========================================================================
   Falcon V2 · Revision D Assembly Guide — page interactions
   ========================================================================== */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = value => String(value).replace(/[&<>"']/g, ch => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[ch]));
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ==========================================================================
   Build progress (31 steps, saved locally)
   ========================================================================== */

const STORAGE_KEY = 'falcon-v2-rev-e-progress-v1';
const TOTAL_STEPS = 31;
const CHAPTER_STEPS = {
  prepare: ['p1', 'p2'],
  airframe: ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8', 'a9'],
  gimbal: ['g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7', 'g8'],
  gear: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7'],
  finish: ['f1', 'f2', 'f3', 'f4', 'f5']
};

const stepInputs = $$('.step-input[data-step]');
const stepById = new Map(stepInputs.map(input => [input.dataset.step, input]));

function readSavedSteps() {
  try {
    const raw = savedSteps();
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(id => stepById.has(id));
  } catch (err) {
    return [];
  }
}

function saveProgress() {
  const done = stepInputs.filter(input => input.checked).map(input => input.dataset.step);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
  } catch (err) {
    /* Private browsing or blocked storage: progress still works for this visit. */
  }
}

function syncStepVisual(input) {
  const pill = input.closest('.step-check');
  if (pill) {
    pill.classList.toggle('is-done', input.checked);
    const label = $('.check-text', pill);
    if (zh && label) label.textContent = input.checked ? '已完成' : '标为完成';
  }
  const container = input.closest('.step-card, .finish-step, .step-row');
  if (container) container.classList.toggle('is-complete', input.checked);
}

function updateProgressUI() {
  const done = stepInputs.filter(input => input.checked).length;
  const pct = Math.round((done / TOTAL_STEPS) * 100);

  const pctEl = $('#progress-pct');
  const ringEl = $('#progress-ring');
  const countEl = $('#progress-count');
  const pill = $('#progress-pill');
  if (pctEl) pctEl.textContent = `${pct}%`;
  if (ringEl) ringEl.style.setProperty('--p', String(pct));
  if (countEl) countEl.textContent = `${done} / ${TOTAL_STEPS}${pick(' steps',' 步')}`;
  if (pill) pill.setAttribute('aria-label', pick(`Build progress: ${done} of ${TOTAL_STEPS} steps complete`, `装配进度，已完成 ${done} / ${TOTAL_STEPS} 步`));

  const footerProgress = $('#footer-progress');
  if (footerProgress) {
    footerProgress.textContent = zh ? `已完成 ${done} / ${TOTAL_STEPS} 步。进度仅保存在本浏览器中。` : done === TOTAL_STEPS
      ? `All ${TOTAL_STEPS} steps complete. Progress is saved in this browser only.`
      : `${done} of ${TOTAL_STEPS} steps complete. Progress is saved in this browser only.`;
  }

  // Chapter headers
  for (const [chapter, ids] of Object.entries(CHAPTER_STEPS)) {
    const doneHere = ids.filter(id => stepById.get(id)?.checked).length;
    const share = Math.round((doneHere / ids.length) * 100);
    const panel = document.querySelector(`[data-chapter-progress="${chapter}"]`);
    if (panel) {
      const fill = $('.map-bar i', panel);
      const label = $('b', panel);
      if (fill) fill.style.width = `${share}%`;
      if (label) label.textContent = `${doneHere} / ${ids.length}`;
    }
  }

  // System cards on the build map
  for (const chapter of ['airframe', 'gimbal', 'gear']) {
    const card = document.querySelector(`[data-map-chapter="${chapter}"]`);
    if (!card) continue;
    const ids = CHAPTER_STEPS[chapter];
    const doneHere = ids.filter(id => stepById.get(id)?.checked).length;
    const fill = $('.map-bar i', card);
    const label = $('.map-progress-text', card);
    if (fill) fill.style.width = `${Math.round((doneHere / ids.length) * 100)}%`;
    if (label) label.textContent = `${doneHere} / ${ids.length}`;
  }
}

function initProgress() {
  const saved = new Set(readSavedSteps());
  stepInputs.forEach(input => {
    input.checked = saved.has(input.dataset.step);
    syncStepVisual(input);
    input.addEventListener('change', () => {
      syncStepVisual(input);
      saveProgress();
      updateProgressUI();
    });
  });
  updateProgressUI();

  function restoreChecks() {
    const saved = new Set(readSavedSteps());
    stepInputs.forEach(input => {
      input.checked = saved.has(input.dataset.step);
      syncStepVisual(input);
    });
    updateProgressUI();
  }
  window.addEventListener('storage', event => {
    if (event.key === STORAGE_KEY) restoreChecks();
  });
  window.addEventListener('pageshow', event => { if (event.persisted) restoreChecks(); });

  const resetBtn = $('#reset-progress');
  if (resetBtn) {
    let resetTimer = 0;
    resetBtn.addEventListener('click', () => {
      stepInputs.forEach(input => {
        input.checked = false;
        syncStepVisual(input);
      });
      saveProgress();
      updateProgressUI();
      resetBtn.textContent = pick('Progress cleared','已清空进度');
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => { resetBtn.textContent = pick('Reset progress','重置进度'); }, 1800);
    });
  }
}

/* ==========================================================================
   Print plan table
   ========================================================================== */

const CAT_ZH = { airframe:'机体', mounts:'电机座与舱盖', gimbal:'云台', gauge:'检具' };
const CAT_LABEL = { airframe: 'Airframe', mounts: 'Mounts and covers', gimbal: 'Gimbal', gauge: 'Gauge' };
const CAT_COLOR = { airframe: '#819caf', mounts: '#0c8b84', gimbal: '#f05a24', gauge: '#bc8214' };
const INVENTORY_KEY = 'falcon-v2-d-13mm-parts-v1';
const printState = { filter: 'all', query: '' };
const partId = id => String(id).padStart(2, '0');
const inventory = new Set();

function inventoryWarning() {
  $('#inventory-help').textContent = pick('Browser storage unavailable. Your ticks will only last until you reload the page.','无法使用本地存储。重新加载后勾选记录将丢失。');
}

function updateInventory() {
  const installed = inventory.size - Number(inventory.has(0));
  $('#inventory-status').textContent = installed + pick(' / 51 installed parts on hand · gauge ',' / 51 件装机零件已备齐 · 检具') + (inventory.has(0) ? pick('ready','已备齐') : pick('unchecked','未勾选'));
}

function printRow(part) {
  const matClass = part.material.startsWith('ABS') ? 'mat-abs' : 'mat-petg';
  const name = esc((zh && chinesePart(part.part)?.name) || part.part.replaceAll('_', ' '));
  const id = partId(part.id);
  return [
    '<tr><td><input type="checkbox" data-have="' + id + '" ' + pick('aria-label="Have ','aria-label="已备齐 ') + id + ' ' + name + '"' + (inventory.has(part.id) ? ' checked' : '') + '></td>',
    '<td>' + id + '</td><td>' + partId(part.plate) + '</td>',
    '<td><span class="part-cat-dot" style="--cat:' + CAT_COLOR[part.cat] + '"></span>' + name + '</td>',
    '<td><span class="mat-pill ' + matClass + '">' + esc(part.material) + '</span></td>',
    '<td class="num">' + part.mass.toFixed(2) + '</td>',
    '<td>' + part.layer.toFixed(2) + ' mm</td><td>' + part.walls + '</td>',
    '<td>' + esc(part.infill) + ' ' + (part.pattern === 'gyroid' ? pick('Gyroid','螺旋体') : pick('Adaptive Cubic','自适应立方体')) + '</td>',
    '<td ' + pick('title="Bed ','title="热床 ') + part.bed + ' °C">' + esc(part.nozzle) + '</td></tr>'
  ].join('');
}

function renderPrintTable() {
  const body = $('#print-table-body');
  const q = printState.query.trim().toLowerCase().replaceAll('_', ' ');
  const plate = q.match(/^(?:plate|盘号|打印盘)\s*0*(\d+)$/) || q.match(/^(?:第\s*)?(\d+)\s*盘$/);
  const id = q.match(/^(?:id\s*|编号\s*|#)?(\d+)号?$/);
  const rows = PRINT_PARTS.filter(part => {
    if (printState.filter !== 'all' && part.cat !== printState.filter) return false;
    if ($('#unchecked-only').checked && inventory.has(part.id)) return false;
    if (plate) return part.plate === Number(plate[1]);
    if (id) return part.id === Number(id[1]);
    const terms = [part.part, chinesePart(part.part)?.name, CAT_LABEL[part.cat], part.material].join(' ').toLowerCase().replaceAll('_', ' ');
    return terms.includes(q) || q === CAT_ZH[part.cat];
  });
  body.innerHTML = rows.length ? rows.map(printRow).join('')
    : '<tr class="empty-row"><td colspan="10">' + pick('No matching parts. Clear the search or change the filters.','没有匹配的零件。请清空搜索框或更改筛选条件。') + '</td></tr>';
  $('#print-summary').textContent = pick('Showing ','显示 ') + rows.length + pick(' of ',' / ') + PRINT_PARTS.length;
  updateInventory();
}

function renderPlates() {
  function estimate(item) {
    const minutes = Math.round(item.seconds / 60);
    return Math.floor(minutes / 60) + 'h ' + partId(minutes % 60) + 'm / ' + item.grams.toFixed(2) + ' g';
  }
  $('#plate-body').innerHTML = PLATES.P1S.map((p, i) => {
    const values = [partId(p.plate), pick(p.name,plateTitles[p.plate-1]), p.ids.map(partId).join(' · '), p.material, estimate(p), estimate(PLATES.P2S[i])];
    return '<tr>' + values.map(v => '<td>' + esc(v) + '</td>').join('') + '</tr>';
  }).join('');
}

function initPrintTable() {
  const search = $('#print-search');
  const unchecked = $('#unchecked-only');
  const body = $('#print-table-body');
  const scroller = body.closest('.table-scroll');
  try {
    const saved = JSON.parse(localStorage.getItem(INVENTORY_KEY) || '[]');
    if (Array.isArray(saved)) PRINT_PARTS.forEach(p => { if (saved.includes(p.id)) inventory.add(p.id); });
  } catch { inventoryWarning(); }

  function refresh() {
    printState.query = search.value;
    renderPrintTable();
    scroller.scrollTo(0, 0);
  }
  body.addEventListener('change', event => {
    const box = event.target.closest('[data-have]');
    if (!box) return;
    const id = Number(box.dataset.have);
    if (box.checked) inventory.add(id);
    else inventory.delete(id);
    try { localStorage.setItem(INVENTORY_KEY, JSON.stringify([...inventory])); }
    catch { inventoryWarning(); }
    if (unchecked.checked) {
      const row = box.closest('tr');
      const next = row.nextElementSibling || row.previousElementSibling;
      const focus = next?.querySelector('input').dataset.have;
      renderPrintTable();
      (body.querySelector('[data-have="' + focus + '"]') || unchecked).focus({ preventScroll: true });
    } else updateInventory();
  });
  unchecked.addEventListener('change', refresh);
  $$('[data-print-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      printState.filter = btn.dataset.printFilter;
      $$('[data-print-filter]').forEach(other => {
        other.classList.toggle('is-active', other === btn);
        other.setAttribute('aria-pressed', String(other === btn));
      });
      refresh();
    });
  });
  search.addEventListener('input', refresh);
  search.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      search.value = '';
      refresh();
    }
  });
  $$('[data-print-jump]').forEach(btn => {
    btn.addEventListener('click', () => {
      search.value = '';
      unchecked.checked = false;
      $('[data-print-filter="' + btn.dataset.printJump + '"]').click();
      $('.print-table-panel').scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  });
  renderPlates();
  refresh();
}

/* ==========================================================================
   Weigh-in calculator
   ========================================================================== */

const MASS_DEFAULTS = { airframe: 6218.11, gear: 176.47 };
const MASS_CEILING = 6900; // grams, ready to fly
const MASS_REFERENCE = MASS_DEFAULTS.airframe + MASS_DEFAULTS.gear;
const massFormat = new Intl.NumberFormat('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

function parseMass(value) {
  const raw = String(value ?? '').trim().replace(',', '.');
  if (!raw) return NaN;
  const n = Number(raw);
  return Number.isFinite(n) && n >= 0 ? n : NaN;
}

function updateMass() {
  const airInput = $('#mass-airframe');
  const gearInput = $('#mass-gear');
  const result = $('#mass-result');
  const totalEl = $('#mass-total');
  const statusEl = $('#mass-status');
  const marginEl = $('#mass-margin');
  const meterFill = $('#mass-meter-fill');
  const noteEl = $('#mass-note');
  if (!airInput || !gearInput || !result || !totalEl) return;

  const nonGear = parseMass(airInput.value);
  const gear = parseMass(gearInput.value);
  const valid = Number.isFinite(nonGear) && Number.isFinite(gear);

  [airInput, gearInput].forEach(input => {
    const ok = Number.isFinite(parseMass(input.value));
    input.closest('label')?.classList.toggle('is-invalid', !ok);
    input.setAttribute('aria-invalid', ok ? 'false' : 'true');
  });

  if (!valid) {
    result.dataset.state = 'invalid';
    totalEl.innerHTML = '—';
    if (statusEl) statusEl.textContent = pick('Check inputs','检查输入值');
    if (marginEl) marginEl.textContent = pick('Enter both masses in grams','请用克填写两项重量');
    if (meterFill) meterFill.style.width = '0%';
    if (noteEl) noteEl.textContent = pick('Enter both masses as positive numbers in grams to see your total and margin against the 6,900 g ceiling.','请填入两个以克为单位的正数，即可查看总重和距 6,900 g 上限的余量。');
    return;
  }

  const total = nonGear + gear;
  const margin = MASS_CEILING - total;
  const maxNonGear = Math.max(0, MASS_CEILING - gear);
  const share = Math.max(0, Math.min(100, (total / MASS_CEILING) * 100));

  totalEl.innerHTML = `${massFormat.format(total)}<small>g</small>`;
  if (meterFill) meterFill.style.width = `${share.toFixed(2)}%`;

  let state = 'ok';
  if (margin < 0) state = 'over';
  else if (margin < 100) state = 'warn';
  result.dataset.state = state;

  const limit = `起落架重 ${massFormat.format(gear)} g 时，其余部分合计不得超过 <b>${massFormat.format(maxNonGear)} g</b>。`;
  if (state === 'over') {
    if (statusEl) statusEl.textContent = pick('Over the ceiling','超出上限');
    if (marginEl) marginEl.textContent = pick(`${massFormat.format(Math.abs(margin))} g above 6,900 g`, `超出上限 ${massFormat.format(Math.abs(margin))} g`);
    if (noteEl) {
      noteEl.innerHTML = zh ? `已超重 <b>${massFormat.format(Math.abs(margin))} g</b>。${limit}请先减重。` : `Over the ceiling by <b>${massFormat.format(Math.abs(margin))} g</b>. At a ${massFormat.format(gear)} g gear mass, non-gear mass must stay at or below <b>${massFormat.format(maxNonGear)} g</b>. Lighten the build before flight.`;
    }
  } else if (state === 'warn') {
    if (statusEl) statusEl.textContent = pick('Close to ceiling','接近上限');
    if (marginEl) marginEl.textContent = pick(`${massFormat.format(margin)} g below the ceiling`, `距上限还有 ${massFormat.format(margin)} g`);
    if (noteEl) {
      noteEl.innerHTML = zh ? `仅剩 <b>${massFormat.format(margin)} g</b> 余量。${limit}请复核称重，确保起飞重量低于 6,900 g。` : `Only <b>${massFormat.format(margin)} g</b> of margin left. At a ${massFormat.format(gear)} g gear mass, non-gear mass must stay at or below <b>${massFormat.format(maxNonGear)} g</b>. Recheck the scale and keep the ready-to-fly total under 6,900 g.`;
    }
  } else {
    if (statusEl) statusEl.textContent = pick('Within budget','未超重');
    if (marginEl) marginEl.textContent = pick(`${massFormat.format(margin)} g below the ceiling`, `距上限还有 ${massFormat.format(margin)} g`);
    if (noteEl) {
      noteEl.innerHTML = zh ? `${limit}请预留称重误差，确保起飞重量低于 6,900 g。` : `At a ${massFormat.format(gear)} g gear mass, non-gear mass must stay at or below <b>${massFormat.format(maxNonGear)} g</b>. Ready-to-fly weight must be under 6,900 g with allowance for scale uncertainty.`;
    }
  }
}

function initMassCalculator() {
  const airInput = $('#mass-airframe');
  const gearInput = $('#mass-gear');
  if (!airInput || !gearInput) return;
  [airInput, gearInput].forEach(input => {
    input.addEventListener('input', updateMass);
    input.addEventListener('change', updateMass);
  });
  const resetBtn = $('#mass-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      airInput.value = String(MASS_DEFAULTS.airframe);
      gearInput.value = String(MASS_DEFAULTS.gear);
      updateMass();
    });
  }
  updateMass();
}

/* ==========================================================================
   Figure lightbox
   ========================================================================== */

function initLightbox() {
  const dialog = $('#lightbox');
  const img = $('#lightbox-img');
  const caption = $('#lightbox-caption');
  const closeBtn = $('#lightbox-close');
  if (!dialog || !img || !caption || typeof dialog.showModal !== 'function') return;

  const close = () => {
    if (dialog.open) dialog.close();
  };

  $$('[data-zoom]').forEach(btn => {
    btn.addEventListener('click', () => {
      const source = btn.dataset.zoom;
      if (!source) return;
      const thumb = $('img', btn);
      img.src = source;
      img.alt = thumb?.alt || btn.dataset.caption || pick('Enlarged figure','放大图');
      caption.textContent = btn.dataset.caption || '';
      dialog.showModal();
      document.body.classList.add('lightbox-open');
    });
  });

  closeBtn?.addEventListener('click', close);
  dialog.addEventListener('click', event => {
    if (event.target === dialog) close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('lightbox-open');
    img.removeAttribute('src');
    caption.textContent = '';
  });
}

/* ==========================================================================
   3D viewer boot + "Inspect in 3D" actions
   ========================================================================== */

let viewer = null;
const viewerPromise = createViewer({
  mount: $('#viewer'),
  onStateChange: () => { /* Stage label, chips and part cards are handled inside viewer.js. */ }
}).then(api => {
  viewer = api;
  window.falconViewer = api;
  return api;
}).catch(err => {
  console.warn('3D viewer could not start:', err);
  return null;
});

async function inspectInViewer(rawName, viewName) {
  const viewerEl = $('#viewer');
  const behaviour = prefersReducedMotion() ? 'auto' : 'smooth';
  viewerEl?.scrollIntoView({ behavior: behaviour, block: 'center' });
  const api = await viewerPromise;
  if (!api) return;
  if (viewName && api.views[viewName]) api.applyView(viewName);
  if (rawName) {
    const part = api.selectPartByRaw(rawName);
    if (!part) console.warn(`No 3D part named "${rawName}"`);
  }
  if (viewerEl) viewerEl.focus({ preventScroll: true });
}

function initViewerActions() {
  document.addEventListener('click', event => {
    const inspectBtn = event.target.closest('[data-inspect-part]');
    if (inspectBtn) {
      event.preventDefault();
      inspectInViewer(inspectBtn.dataset.inspectPart, inspectBtn.dataset.openView || null);
      return;
    }
    const viewBtn = event.target.closest('[data-open-view]');
    if (viewBtn) {
      event.preventDefault();
      inspectInViewer(viewBtn.dataset.inspectPart || null, viewBtn.dataset.openView);
    }
  });
}

/* ==========================================================================
   Navigation: mobile menu, active link, scroll progress bar
   ========================================================================== */

function initNavigation() {
  const menuToggle = $('#menu-toggle');
  const siteNav = $('#site-nav');
  const scrollBar = $('#scroll-bar');

  const setMenu = open => {
    if (!menuToggle || !siteNav) return;
    siteNav.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuToggle.setAttribute('aria-label', open ? pick('Close menu','关闭菜单') : pick('Open menu','打开菜单'));
  };

  menuToggle?.addEventListener('click', () => {
    setMenu(!siteNav.classList.contains('is-open'));
  });
  siteNav?.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('click', event => {
    if (!siteNav?.classList.contains('is-open')) return;
    if (!siteNav.contains(event.target) && !menuToggle?.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && siteNav?.classList.contains('is-open')) {
      setMenu(false);
      menuToggle?.focus();
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1080) setMenu(false);
  });

  const navIds = ['overview', 'model', 'prepare', 'airframe', 'gimbal', 'gear', 'finish', 'files'];
  const navLinks = new Map($$('.nav-link').map(link => [link.getAttribute('href').slice(1), link]));
  let ticking = false;

  const updateOnScroll = () => {
    const y = window.scrollY || window.pageYOffset || 0;
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);
    if (scrollBar) scrollBar.style.width = `${Math.min(100, Math.max(0, (y / max) * 100)).toFixed(2)}%`;

    const topbarH = parseFloat(getComputedStyle(doc).getPropertyValue('--topbar-h')) || 74;
    const marker = y + topbarH + 130;
    let current = 'overview';
    for (const id of navIds) {
      const el = document.getElementById(id);
      if (!el) continue;
      const top = el.getBoundingClientRect().top + y;
      if (top <= marker) current = id;
    }
    if (y >= max - 2) current = 'files';

    navLinks.forEach((link, id) => {
      const on = id === current;
      link.classList.toggle('is-active', on);
      if (on) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };

  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      updateOnScroll();
    });
  }, { passive: true });
  window.addEventListener('resize', updateOnScroll);
  updateOnScroll();
}

/* ==========================================================================
   Boot
   ========================================================================== */

initProgress();
initPrintTable();
initMassCalculator();
initLightbox();
initViewerActions();
initNavigation();

// Small public handle for debugging and automated checks.
window.falconGuide = {
  getViewer: () => viewer,
  updateProgressUI,
  renderPrintTable,
  updateMass
};
