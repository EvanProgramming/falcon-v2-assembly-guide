import {pick, query, refUrl} from './locale.js?rev=e2';
import { stages, tasks, progressKey, readProgress, referenceLink } from './stages.js?rev=e2';
import { ask } from './ask.js?rev=e2';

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
const closeButton = '<button class="close" ' + pick('aria-label="Close"','aria-label="关闭"') + ' data-close>' + icon('close') + '</button>';
const pad = x => String(x).padStart(2,'0');
const item = id => tasks.find(t => t.id === id);
const detail = $('#detail');
const menu = $('#menu-dialog');
const notice = $('#notice');
const zoom = $('#image-view');
const canonical = $('link[rel=canonical]').href;
const reference = refUrl + '#';
const resources = [
  [[pick('Tools & hardware','工具和五金'),'kit'],[pick('Print list','打印清单'),'print-inventory']],
  [[pick('Motor fit sheet','电机试装表'),'Fit_check.pdf'],[pick('Mount files','电机座文件'),'slicer-projects']],
  [[pick('Spar diagram','翼梁图'),'step-a4'],[pick('Base manual','原厂手册'),'Falcon_V2_User_Manual.pdf']],
  [[pick('Wiring diagram','布线图'),'step-a9'],[pick('Receiver detail','固定座详图'),'step-a6']],
  [[pick('E2 · 4 plates','E2 · 四盘工程'),'Falcon_E2_fixed_P1S.3mf'],[pick('Carrier only','仅尾轮托架'),'Falcon_E2_carrier_P1S.3mf'],[pick('Offline kit','离线包'),'Falcon_E2_fixed_gear.zip']],
  [[pick('Carrier only','仅尾轮托架'),'Falcon_E2_carrier_P1S.3mf'],[pick('Servo detail','舵机详图'),'step-d6'],[pick('Offline kit','离线包'),'Falcon_E2_fixed_gear.zip']],
  [[pick('Gimbal hardware','云台五金'),'Falcon_light_frame_BOM.csv'],[pick('Gimbal reference','云台手册'),'gimbal']],
  [[pick('Camera hardware','相机五金'),'Falcon_light_frame_BOM.csv'],[pick('Cowl check','前罩检查'),'step-g8']],
  [[pick('Wiring diagram','布线图'),'step-a9'],[pick('Power checks','电源检查'),'step-f1']],
  [[pick('Balance check','重心检查'),'step-f4'],[pick('Gear checks','起落架检查'),'step-d7']]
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
  catch { storageOK = false; toast(pick('Storage unavailable. Checks last for this visit.','无法使用本地存储，勾选记录仅在本次访问期间有效。')); }
  progress();
}
function navigation() {
  return stages.map((s,i) => {
    const finished = complete(s);
    const here = i === current;
    return '<a class="stage-link' + (here?' current':'') + (finished?' done':'') + '" href="#' + s.id + '"' +
      (here?' aria-current="step"':'') + '><span class="bubble" aria-hidden="true">' +
      (finished ? icon('check') : pad(i+1)) + '</span><span>' + s.label + '</span>' +
      (finished ? '<span class="sr">' + pick('Complete','已完成') + '</span>' : s.tasks.some(t => done.has(t.id)) ? '<i class="signal"></i>' : '') + '</a>';
  }).join('');
}
function progress() {
  $('#stations').innerHTML = navigation();
  $('#progress').textContent = done.size + ' / ' + tasks.length;
  $('#meter').value = done.size;
  $('#count').textContent = stage().tasks.filter(t=>done.has(t.id)).length + ' / ' + stage().tasks.length + pick(' done',' 已完成');
  $('#saved').textContent = storageOK ? pick('Saved in this browser','已保存在此浏览器中') : pick('This visit only','仅本次访问有效');
  for(const el of document.querySelectorAll('input[data-task]')) el.checked = done.has(el.dataset.task);
  const toggle = $('#toggle-task');
  if(toggle) toggle.textContent = done.has(toggle.dataset.id) ? pick('Undo completion','撤销完成') : pick('Mark complete','标记为完成');
}
function render() {
  const s = stage();
  document.title = s.label + pick(' · Falcon V2 assembly guide',' · Falcon V2 装配指南');
  $('#position').textContent = pick('Stage ','阶段 ') + pad(current+1) + ' / ' + stages.length;
  $('#heading').textContent = s.title;
  $('.gear-start').hidden = s.id !== 'prepare';
  $('.fit-alert').hidden = !['gear','tailwheel','checks','electronics'].includes(s.id);
  const url = 'assets/img/' + s.image;
  if ($('#diagram').getAttribute('src') !== url) $('#diagram').src = url;
  $('#diagram').alt = s.caption;
  $('#caption').textContent = s.caption;
  $('#figure').className = current === 0 ? 'soft hero' : s.image.startsWith('stills/') ? 'soft' : '';
  $('#equipment').textContent = s.kit;
  $('#gate').textContent = s.check;
  $('#resources').innerHTML = resources[current].map(([title,file]) =>
    '<a href="' + (file.includes('.')?'assets/files/':reference) + file + (file.includes('.') ? '" download>' : '">') + title + icon('open') + '</a>').join('');
  $('#rows').innerHTML = s.tasks.map(t => '<div class="task"><input type="checkbox" data-task="' + t.id +
    '" ' + pick('aria-label="Complete ','aria-label="完成 ') + t.title + '"><button class="task-open" data-id="' + t.id + '" aria-haspopup="dialog"><span class="task-name">' +
    t.title + '</span><small>' + t.action + '</small>' + icon('chevron') + '</button></div>').join('');
  $('#previous').disabled = current === 0;
  $('#next').innerHTML = icon('forward') + (current < stages.length-1 ? pick('Next · ','下一步 · ') + stages[current+1].label : pick('Review checklist','复查清单'));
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
    (action?'<div class="modal-actions"><button data-close>' + pick('Cancel','取消') + '</button><button class="primary">' + action + '</button></div>':'');
  if(callback) notice.querySelector('.primary').onclick = () => {notice.close();callback();};
  notice.showModal();
}
function zoomImage(url,alt) {
  zoom.innerHTML = '<div class="zoom-bar"><button id="scale">' + pick('Zoom in','放大') + '</button>' + closeButton + '</div><div id="zoom-pane"><img alt="' + alt + '" src="' + url + '"></div>';
  const pane = $('#zoom-pane');
  function scale() {
    const big = pane.classList.toggle('enlarged');
    $('#scale').textContent = big ? pick('Fit image','适应窗口') : pick('Zoom in','放大');
    pane.scrollTo((pane.scrollWidth-pane.clientWidth)/2,(pane.scrollHeight-pane.clientHeight)/2);
  }
  $('#scale').onclick = scale;
  pane.onclick = scale;
  zoom.showModal();
}
function showDetail(t) {
  const src = 'assets/img/' + t.drawing;
  const fileChoices = t.id === 'd1' ? '<div class="resources">'+$('#resources').innerHTML+'</div>' : '';
  const gearStep = /^d[1-7]$/.test(t.id);
  const caution = gearStep ? '<p class="step-warning">'+item('f5').action+'</p>' : '';
  const notes = gearStep || t.id === 'f5' ? [t.action,...t.notes.filter(n=>n!==item('f5').action)] : t.notes;
  detail.innerHTML = '<div class="modal-header"><div><span class="mini">' + stage().label + ' · ' + t.id.toUpperCase() +
    '</span><h2 id="detail-title">' + t.title + '</h2></div>' + document.querySelector('.bar .language').outerHTML + closeButton + '</div><div class="detail-body">' +
    '<button class="detail-image" ' + pick('aria-label="Enlarge drawing"','aria-label="放大图纸"') + '><img src="' + src + '" alt="' + t.title + '"><span>' + icon('expand') +
    '</span></button><div>' + caution + '<ol class="instructions">' + notes.map(n=>'<li>'+n+'</li>').join('') + '</ol>' + fileChoices + '</div></div>' +
    '<div class="modal-actions"><a href="' + referenceLink(t.id) + '">' + pick('Full reference ↗','技术手册 ↗') + '</a><button id="ask-task">' + pick('Ask about this','询问这一步') + '</button>' +
    '<button id="toggle-task" class="primary" data-id="' + t.id + '"></button></div>';
  detail.querySelector('.language').hash = t.id;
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
  menu.innerHTML = '<header><b>' + pick('Assembly line','装配流程') + '</b>' + closeButton + '</header><div class="rail-inner"><nav>' +
    navigation() + '</nav><div class="rail-foot">' + $('.rail-foot').innerHTML.replace(/id="[^"]*"/g,'') + '</div></div>';
  menu.querySelector('.rail-foot button').onclick = () => {menu.close();$('#reset').click();};
  menu.showModal();
  menu.querySelector('[aria-current]').scrollIntoView({block:'nearest'});
}
function review() {
  const missing = stages.filter(s=>!complete(s));
  promptBox(missing.length ? pick('Checks still open','还有未完成的项目') : pick('Checklist complete','清单已完成'),
    (missing.length ? '<p>' + pick('Open a stage to finish its unchecked tasks.','打开以下阶段，完成尚未勾选的任务。') + '</p>' + missing.map(s=>'<a href="#'+s.id+'">'+s.label+
      ' · '+s.tasks.filter(t=>!done.has(t.id)).length + pick(' remaining',' 项未完成')+'</a>').join('') : '<p>' + pick('All tasks are checked in this browser. Keep a record of your bench tests and any unresolved issues.','此浏览器中的所有任务均已勾选。请记录台架试验结果和待解决的问题。') + '</p>') +
    '<p>' + item('f5').action + '</p>');
}
function printList() {
  $('#paper').innerHTML = '<h1>' + pick('Falcon V2 · D + E2 assembly checklist','Falcon V2 · D + E2 版装配清单') + '</h1>' + stages.map((s,i) =>
    '<article><h2>' + pad(i+1) + ' / ' + s.label + '</h2>' + (s.id === 'gear' ? '<p class="hold">'+item('f5').action+'</p>' : '') + s.tasks.map(t => '<p>' + (done.has(t.id)?'☑':'☐') +
      ' <b>' + t.title + pick('.','。') + '</b> ' + t.action + '</p>').join('') + '<p class="hold">' + pick('Check · ','检查 · ') + s.check + '</p></article>').join('');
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
$('#reset').onclick = () => promptBox(pick('Clear assembly checks?','清空装配进度？'), pick('This resets the checkmarks in both views on this browser. Your parts inventory stays saved.','将清空此浏览器中简明指南与技术手册的装配进度。零件库存记录将保留。'), pick('Clear checks','清空进度'), () => {done.clear();save();});
$('#share').onclick = async () => {
  const url = canonical + query + '#' + stage().id;
  try { await navigator.clipboard.writeText(url); toast(pick('Stage link copied','已复制本阶段链接')); }
  catch {
    promptBox(pick('Share this stage','分享本阶段'),'<input readonly ' + pick('aria-label="Stage address"','aria-label="阶段链接"') + ' value="' + url + '">');
    notice.querySelector('input').select();
  }
};
window.addEventListener('beforeprint',printList);
window.addEventListener('hashchange',handleRoute);
window.addEventListener('storage',event=>{ if(event.key===progressKey) {done=readProgress();progress();} });
window.addEventListener('pageshow',()=>{done=readProgress();progress();});
handleRoute();
