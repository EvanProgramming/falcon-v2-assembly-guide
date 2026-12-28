import { stages, tasks, progressKey, readProgress, referenceLink } from './stages.js';
import { ask } from './ask.js';

const $ = s => document.querySelector(s);
const symbols = {
  forward:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7 7-7-7 7-7',chevron:'m9 6 6 6-6 6',
  book:'M12 6C9 4 6 4 2 4v15c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2v15',
  cube:'m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10',
  chat:'M7 4h10a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4h-6l-6 4v-5a4 4 0 0 1-2-3V8a4 4 0 0 1 4-4ZM8 9h8m-8 4h5',
  link:'M9 15l6-6m-5 0 4-4a4 4 0 1 1 6 6l-4 4M8 9l-4 4a4 4 0 1 0 6 6l4-4',
  print:'M7 8V3h10v5M7 17H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-3M7 14h10v7H7zM17 11h1',
  shield:'m12 2 8 3v6q0 7-8 11-8-4-8-11V5zM8 12l3 3 5-6',
  expand:'M4 10V4h6M14 4h6v6m0 4v6h-6m-4 0H4v-6',
  tools:'M15 4a6 6 0 0 0-6 8L3 18a2.2 2.2 0 0 0 3 3l6-6a6 6 0 0 0 8-7l-4 4-4-4 4-4Z',
  menu:'M3 5h18M3 12h18M3 19h18',check:'m5 12 5 5L20 6',close:'M6 6l12 12M18 6 6 18',
  open:'M7 17 17 7M7 7h10v10'
};
const icon = name => '<svg class="symbol" viewBox="0 0 24 24" aria-hidden="true"><path d="' + symbols[name] + '"/></svg>';
const closeButton = '<button class="close" aria-label="Close" data-close>' + icon('close') + '</button>';
const pad = x => String(x).padStart(2,'0');
const item = id => tasks.find(t => t.id === id);
const detail = $('#detail');
const menu = $('#menu-dialog');
const notice = $('#notice');
const zoom = $('#image-view');
const canonical = $('link[rel=canonical]').href;
const reference = 'reference.html#';
const resources = [
  [['Tools & hardware','kit'],['Print list','print-inventory']],
  [['Motor fit sheet','Fit_check.pdf'],['Mount files','slicer-projects']],
  [['Spar diagram','step-a4'],['Base manual','Falcon_V2_User_Manual.pdf']],
  [['Wiring diagram','step-a9'],['Receiver detail','step-a6']],
  [['A4 pattern · p. 6','Falcon_D_wheels.pdf#page=6'],['Cut list','Falcon_D_gear_cuts.csv'],['Bonding guide','adhesive']],
  [['Tailwheel detail','step-d6'],['Gear parts','Falcon_D_gear_BOM.csv']],
  [['Gimbal hardware','Falcon_light_frame_BOM.csv'],['Gimbal reference','gimbal']],
  [['Camera hardware','Falcon_light_frame_BOM.csv'],['Cowl check','step-g8']],
  [['Wiring diagram','step-a9'],['Power checks','step-f1']],
  [['Balance check','step-f4'],['Gear checks','step-d7']]
];
let current = 0;
let done = readProgress();
let storageOK = true;
let toastTimeout;
const stage = () => stages[current];
const complete = s => s.tasks.every(t => done.has(t.id));
function toast(message) {
  $('#toast').textContent = message;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => { $('#toast').textContent = ''; }, 2500);
}
function save() {
  try { localStorage.setItem(progressKey,JSON.stringify([...done])); }
  catch { storageOK = false; toast('Storage unavailable. Checks last for this visit.'); }
  progress();
}
function navigation() {
  return stages.map((s,i) => {
    const finished = complete(s);
    const here = i === current;
    return '<a class="stage-link' + (here?' current':'') + (finished?' done':'') + '" href="#' + s.id + '"' +
      (here?' aria-current="step"':'') + '><span class="bubble" aria-hidden="true">' +
      (finished ? icon('check') : pad(i+1)) + '</span><span>' + s.label + '</span>' +
      (finished ? '<span class="sr">Complete</span>' : s.tasks.some(t => done.has(t.id)) ? '<i class="signal"></i>' : '') + '</a>';
  }).join('');
}
function progress() {
  $('#stations').innerHTML = navigation();
  $('#progress').textContent = done.size + ' / ' + tasks.length;
  $('#meter').value = done.size;
  $('#count').textContent = stage().tasks.filter(t=>done.has(t.id)).length + ' / ' + stage().tasks.length + ' done';
  $('#saved').textContent = storageOK ? 'Saved in this browser' : 'This visit only';
  for(const el of document.querySelectorAll('input[data-task]')) el.checked = done.has(el.dataset.task);
  const toggle = $('#toggle-task');
  if(toggle) toggle.textContent = done.has(toggle.dataset.id) ? 'Undo completion' : 'Mark complete';
}
function render() {
  const s = stage();
  document.title = s.label + ' · Falcon V2 assembly guide';
  $('#position').textContent = 'Stage ' + pad(current+1) + ' / ' + stages.length;
  $('#heading').textContent = s.title;
  const url = 'assets/img/' + s.image;
  if ($('#diagram').getAttribute('src') !== url) $('#diagram').src = url;
  $('#diagram').alt = s.caption;
  $('#caption').textContent = s.caption;
  $('#figure').className = current === 0 ? 'soft hero' : s.image.startsWith('stills/') ? 'soft' : '';
  $('#equipment').textContent = s.kit;
  $('#gate').textContent = s.check;
  $('#resources').innerHTML = resources[current].map(([title,file]) =>
    '<a href="' + (file.includes('.')?'assets/files/':'reference.html#') + file + '">' + title + icon('open') + '</a>').join('');
  $('#rows').innerHTML = s.tasks.map(t => '<div class="task"><input type="checkbox" data-task="' + t.id +
    '" aria-label="Complete ' + t.title + '"><button class="task-open" data-id="' + t.id + '" aria-haspopup="dialog"><span class="task-name">' +
    t.title + '</span><small>' + t.action + '</small>' + icon('chevron') + '</button></div>').join('');
  $('#previous').disabled = current === 0;
  $('#next').innerHTML = icon('forward') + (current < stages.length-1 ? 'Next · ' + stages[current+1].label : 'Review checklist');
  progress();
}
function handleRoute() {
  const id = location.hash.slice(1).toLowerCase().replace(/^step-/,'');
  if (['model','files','motor-check','kit','finish','print-inventory','slicer-projects','petg-parts','petg-print-note','adhesive'].includes(id)) {
    location.replace(reference + id);
    return;
  }
  const entry = item(id);
  const i = stages.findIndex(s => s.id === id || s.tasks.includes(entry));
  current = i < 0 ? 0 : i;
  if (menu.open) menu.close();
  if (zoom.open) zoom.close();
  if (detail.open) detail.close();
  if (notice.open) notice.close();
  render();
  window.scrollTo(0,0);
  if (entry) {
    $('#rows [data-id="' + id + '"]').focus({preventScroll:true});
    showDetail(entry);
  } else if (i>=0) $('#work').focus({preventScroll:true});
}
function promptBox(title,html,action='',callback=null) {
  notice.innerHTML = '<div class="modal-header"><h2 id="notice-title">' + title + '</h2>' + closeButton +
    '</div><div class="notice-body">' + html + '</div>' +
    (action?'<div class="modal-actions"><button data-close>Cancel</button><button class="primary">' + action + '</button></div>':'');
  if(callback) notice.querySelector('.primary').onclick = () => {notice.close();callback();};
  notice.showModal();
}
function zoomImage(url,alt) {
  zoom.innerHTML = '<div class="zoom-bar"><button id="scale">Zoom in</button>' + closeButton + '</div><div id="zoom-pane"><img alt="' + alt + '" src="' + url + '"></div>';
  const pane = $('#zoom-pane');
  function scale() {
    const big = pane.classList.toggle('enlarged');
    $('#scale').textContent = big ? 'Fit image' : 'Zoom in';
    pane.scrollTo((pane.scrollWidth-pane.clientWidth)/2,(pane.scrollHeight-pane.clientHeight)/2);
  }
  $('#scale').onclick = scale;
  pane.onclick = scale;
  zoom.showModal();
}
function showDetail(t) {
  const src = 'assets/img/' + t.drawing;
  detail.innerHTML = '<div class="modal-header"><div><span class="mini">' + stage().label + ' · ' + t.id.toUpperCase() +
    '</span><h2 id="detail-title">' + t.title + '</h2></div>' + closeButton + '</div><div class="detail-body">' +
    '<button class="detail-image" aria-label="Enlarge drawing"><img src="' + src + '" alt="' + t.title + '"><span>' + icon('expand') +
    '</span></button><ol class="instructions">' + t.notes.map(n=>'<li>'+n+'</li>').join('') + '</ol></div>' +
    '<div class="modal-actions"><a href="' + referenceLink(t.id) + '">Full reference ↗</a><button id="ask-task">Ask about this</button>' +
    '<button id="toggle-task" class="primary" data-id="' + t.id + '"></button></div>';
  $('.detail-image').onclick = () => zoomImage(src,t.title);
  $('#ask-task').onclick = () => ask(stage(),t);
  $('#toggle-task').onclick = () => {
    if(done.has(t.id)) done.delete(t.id); else done.add(t.id);
    save();
    detail.close();
  };
  progress();
  detail.showModal();
  detail.scrollTop = 0;
}
detail.addEventListener('close', () => {
  if(!detail.open && item(location.hash.slice(1).replace(/^step-/,''))) history.replaceState(null,'','#'+stage().id);
});
function openMenu() {
  menu.innerHTML = '<header><b>Assembly line</b>' + closeButton + '</header><div class="rail-inner"><nav>' +
    navigation() + '</nav><div class="rail-foot">' + $('.rail-foot').innerHTML.replace(/id="[^"]*"/g,'') + '</div></div>';
  menu.querySelector('.rail-foot button').onclick = () => {menu.close();$('#reset').click();};
  menu.showModal();
  menu.querySelector('[aria-current]').scrollIntoView({block:'nearest'});
}
function review() {
  const missing = stages.filter(s=>!complete(s));
  promptBox(missing.length ? 'Checks still open' : 'Checklist complete',
    (missing.length ? '<p>Open a stage to finish its unchecked tasks.</p>' + missing.map(s=>'<a href="#'+s.id+'">'+s.label+
      ' · '+s.tasks.filter(t=>!done.has(t.id)).length+' remaining</a>').join('') : '<p>All tasks are checked in this browser. Keep a record of your bench tests and any unresolved issues.</p>') +
    '<p>Completing this guide does not certify the aircraft for flight.</p>');
}
function printList() {
  $('#paper').innerHTML = '<h1>Falcon V2 · Revision D assembly checklist</h1>' + stages.map((s,i) =>
    '<article><h2>' + pad(i+1) + ' / ' + s.label + '</h2>' + s.tasks.map(t => '<p>' + (done.has(t.id)?'☑':'☐') +
      ' <b>' + t.title + '.</b> ' + t.action + '</p>').join('') + '<p class="hold">Check · ' + s.check + '</p></article>').join('');
}
for(const el of document.querySelectorAll('[data-symbol]')) el.insertAdjacentHTML('afterbegin',icon(el.dataset.symbol));
document.addEventListener('click',event=>{
  const close = event.target.closest('[data-close]');
  if(close) close.closest('dialog').close();
  const link = event.target.closest('a[href^="#"]');
  if(link) {
    if(menu.open) menu.close();
    if(notice.open) notice.close();
    if(link.hash===location.hash && link.hash!=='#work') handleRoute();
  }
});
for(const d of [menu,notice,zoom,detail]) d.addEventListener('click',e=>{
  if(e.target!==d) return;
  const r=d.getBoundingClientRect();
  if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) d.close();
});
$('#rows').onclick = e => {
  const btn=e.target.closest('[data-id]');
  if(btn) {
    history.replaceState(null,'','#'+btn.dataset.id);
    showDetail(item(btn.dataset.id));
  }
};
$('#rows').onchange = e => {
  const id=e.target.dataset.task;
  if(e.target.checked) done.add(id); else done.delete(id);
  save();
};
$('#mobile-menu').onclick = openMenu;
$('#figure').onclick = () => zoomImage($('#diagram').src,stage().caption);
$('#ask').onclick = () => ask(stage());
$('#previous').onclick = () => { if(current>0) location.hash=stages[current-1].id; };
$('#next').onclick = () => {
  if(current===stages.length-1) review();
  else location.hash=stages[current+1].id;
};
$('#print').onclick = () => {printList();window.print();};
$('#reset').onclick = () => promptBox('Clear assembly checks?', 'This resets the checkmarks in both views on this browser. Your parts inventory stays saved.', 'Clear checks', () => {done.clear();save();});
$('#share').onclick = async () => {
  const url = canonical + '#' + stage().id;
  try { await navigator.clipboard.writeText(url); toast('Stage link copied'); }
  catch {
    promptBox('Share this stage','<input readonly aria-label="Stage address" value="' + url + '">');
    notice.querySelector('input').select();
  }
};
window.addEventListener('beforeprint',printList);
window.addEventListener('hashchange',handleRoute);
window.addEventListener('storage',event=>{ if(event.key===progressKey) {done=readProgress();progress();} });
window.addEventListener('pageshow',()=>{done=readProgress();progress();});
handleRoute();
