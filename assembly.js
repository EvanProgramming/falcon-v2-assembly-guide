import {printerPanel} from './printers.js?rev=e4a';
import {categories, materials, stepKit, timeFor, timingNote} from './manual.js?rev=e4a';
import {pick, query, refUrl} from './locale.js?rev=e4a';
import { stages, tasks, referenceLink } from './stages.js?rev=e4a';
import { ask } from './ask.js?rev=e4a';

const $ = s => document.querySelector(s);
const symbols = {
  download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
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
const menu = $('#menu-dialog');
const notice = $('#notice');
const zoom = $('#image-view');
const canonical = $('link[rel=canonical]').href;
const projectScopes = {prepare:'all', motors:'mounts', wings:'base', airframe:'base', gear:'gear', tailwheel:'gear', gimbal:'base', cameras:'base'};
const resources = [
  [[pick('Tools & hardware','工具和五金'),'kit'],[pick('E2 wheel guide','E2 机轮安装指南'),'#gear']],
  [[pick('Motor fit sheet','电机试装表'),'Fit_check.pdf']],
  [[pick('Spar diagram','翼梁图'),'step-a4'],[pick('Base manual','原厂手册'),'Falcon_V2_User_Manual.pdf']],
  [[pick('Wiring diagram','布线图'),'step-a9'],[pick('Receiver detail','固定座详图'),'step-a6']],
  [[pick('Offline kit','离线包'),'Falcon_E2_six_printers.zip']],
  [[pick('Servo detail','舵机详图'),'step-d6'],[pick('Offline kit','离线包'),'Falcon_E2_six_printers.zip']],
  [[pick('Gimbal hardware','云台五金'),'Falcon_light_frame_BOM.csv'],[pick('Gimbal reference','云台手册'),'gimbal']],
  [[pick('Camera hardware','相机五金'),'Falcon_light_frame_BOM.csv'],[pick('Cowl check','前罩检查'),'step-g8']],
  [[pick('Wiring diagram','布线图'),'step-a9'],[pick('Power checks','电源检查'),'step-f1']],
  [[pick('Mass calculator','重量计算器'),'mass-airframe'],[pick('Gear checks','起落架检查'),'step-d7']]
];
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

let current = 0;
const chapter = () => stages[current];
const navigation = () => stages.map((s,i) =>
  '<a href="#'+s.id+'" class="stage-link'+(current===i?' current" aria-current="page"':'"')+'><span class="bubble">'+pad(i+1)+'</span>'+s.label+'</a>').join('');
function resource([label,file]){
  const download = file.includes('.');
  const path = download ? 'assets/files/'+file : file.startsWith('#') ? file : refUrl+'#'+file;
  return '<a href="'+path+'"'+(download?' download':'')+'>'+label+icon(download?'download':'open')+'</a>';
}
function drawing(image,caption) {
  return '<figure><button class="drawing" aria-label="'+pick('Enlarge drawing','放大图纸')+'"><img src="assets/img/'+image+'" alt="'+caption+'"><span>'+icon('expand')+'</span></button><figcaption>'+caption+'</figcaption></figure>';
}
function formatStep(t,i) {
  const s = chapter();
  const id=t.id.toUpperCase();
  const caution = ['d1','d3','d5','d6','d7'].includes(t.id) ? '<p class="step-caution">'+pick('Unplug the battery, remove props and support the body. Keep weight off the wheels.','断开电池，拆下螺旋桨，架空机身，机轮禁止承重。')+'</p>' : '';
  const notes = t.notes.filter(n=>n!==item('f5').action);
  return '<article id="'+t.id+'" tabindex="-1">'+
    '<header><div class="mini">'+pick('Step ','步骤 ')+pad(i+1)+' &nbsp; / &nbsp; '+id+'</div><span>'+pick('About ','约 ')+timeFor([t])+'</span></header>'+
    '<h2>'+t.title+'</h2><div class="take"><b>'+pick('Use','本步用料')+'</b> '+stepKit[t.id][2]+'</div>'+
    '<div class="spread">'+drawing(t.drawing,t.drawing===s.image?s.caption:id+' · '+t.title)+
    '<div class="steps">'+caution+'<p class="action">'+t.action+'</p><ol>'+notes.map(n=>'<li>'+n+'</li>').join('')+'</ol>'+
    '<div class="resources"><button data-ask="'+t.id+'">'+icon('chat')+pick('Ask about this step','询问本步')+'</button>'+
    '<a href="'+referenceLink(t.id)+'">'+pick('Technical reference','技术手册')+icon('open')+'</a></div></div></div></article>';
}
function sourceList(s) {
  return '<dl>'+materials[s.id].map((m,i)=>'<div><dt>'+categories[i]+'</dt><dd>'+m+'</dd></div>').join('')+'</dl>';
}
function wholeBuild() {
  return '<details class="all-parts"><summary>'+pick('Parts and tools for all 10 chapters','查看全部 10 章的零件和工具')+'</summary>'+
    '<p>'+pick('Use the B numbers on your printed parts. D numbers match the technical drawings. Bring parts forward between chapters. Repeated items are reused.','按 B 版编号取出已打印件。D 版编号对应技术图纸。各章会沿用之前的零件，重复出现的物品只需备一份。')+'</p>'+
    '<p>'+pick('With this list open, Print gives you all ten parts lists. Close it to print this chapter.','展开时点打印可输出全部十章的备料表。收起后可打印本章。')+'</p>'+
    '<p class="step-caution">'+item('f5').action+'</p>'+
    stages.map((s,i)=>'<section><h3><a href="#'+s.id+'">'+pad(i+1)+' · '+s.label+' ↗</a></h3>'+sourceList(s)+'</section>').join('')+'</details>';
}
function render(){
  const s=chapter();
  document.title=s.label+pick(' · Falcon V2 assembly manual',' · Falcon V2 装配手册');
  $('#stations').innerHTML=navigation();
  $('#position').textContent=pick('Chapter ','章节 ')+pad(current+1)+' / '+stages.length;
  $('#heading').textContent=s.title;
  $('#time-line').innerHTML='<b>'+pick('Hands-on · ','动手时间 · ')+timeFor(s.tasks)+'</b><span>'+timingNote+'</span>';
  $('.fit-alert').hidden=!['gear','tailwheel','checks'].includes(s.id);
  const extra = s.id==='electronics' ? '<p class="fit-alert">'+pick('Secure the airframe independently and remove both propellers. Disconnect E2 steering before separate electronics tests.','单独固定机体，拆下两副螺旋桨，断开 E2 转向舵机，再单独测试电子设备。')+'</p>' : '';
  const newest = ['gear','tailwheel','checks','prepare'].includes(s.id) ? '<a class="pr-e3 pr-e4" href="e4.html'+query+'"><strong>'+pick('E4 · Steerable PETG HF gear ↗','E4 · PETG HF 可转向起落架 ↗')+'</strong><span>'+pick('Printed tailwheel with locking clips. No tail threadlocker. Bench prototype only. The steps and ABS files below are E2.','打印尾轮采用叉销固定，无需尾轮螺纹锁固剂。仅供台架试验。下方步骤及 ABS 文件属于 E2。')+'</span></a><a href="e3.html'+query+'">'+pick('Earlier E3 with 957 · threadlocker required ↗','旧版 E3 配 957 · 需螺纹锁固剂 ↗')+'</a>' : '';
  $('#gather').innerHTML=newest+extra+'<div class="opening"><div><h2 id="parts-heading">'+pick('What you’ll need','先准备这些物品')+'</h2>'+
    sourceList(s)+'</div>'+drawing(s.image,s.caption)+'</div>'+printerPanel(projectScopes[s.id])+'<div class="resources">'+resources[current].map(resource).join('')+'</div>'+(current===0?wholeBuild():'');
  $('#jump').innerHTML=s.tasks.map((t,i)=>'<a href="#'+t.id+'"><b>'+pad(i+1)+'</b>'+t.title+'</a>').join('');
  $('#method').innerHTML=s.tasks.map(formatStep).join('');
  $('#gate').textContent=s.check;
  $('#previous').disabled=!current;
  $('#next').innerHTML=icon('forward')+(current===stages.length-1?pick('Back to start','返回首页'):pick('Next · ','下一章 · ')+stages[current+1].label);
}
function route(){
  const id=location.hash.slice(1).toLowerCase().replace(/^step-/,'');
  if (['model','files','motor-check','kit','finish','print-inventory','slicer-projects','petg-parts','petg-print-note','adhesive'].includes(id)) {
    location.replace(refUrl+'#'+id);return;
  }
  const step=item(id);
  const index=stages.findIndex(s=>s.id===id||s.tasks.includes(step));
  if (id==='work' && $('#work').dataset.stage) { $('#work').focus(); return; }
  for (const dialog of document.querySelectorAll('dialog[open]')) dialog.close();
  current=Math.max(0,index);
  if($('#work').dataset.stage!==chapter().id){
    render();
    $('#work').dataset.stage=chapter().id;
  }
  if (document.querySelector('.all-parts')) $('.all-parts').open=false;
  const target=step ? document.getElementById(id) : $('#work');
  target.focus({preventScroll:true});
  if(step) target.scrollIntoView({block:'start'});
  else window.scrollTo(0,0);
}
for(const el of document.querySelectorAll('[data-symbol]')) el.insertAdjacentHTML('afterbegin',icon(el.dataset.symbol));
document.addEventListener('click',e=>{
  if(e.target.closest('[data-close]')) e.target.closest('dialog').close();
  const a=e.target.closest('a[href^="#"]');
  if(a && a.hash===location.hash){e.preventDefault();route();}
  const image=e.target.closest('.drawing')?.querySelector('img');
  if(image) zoomImage(image.src,image.alt);
  const button=e.target.closest('[data-ask]');
  if(button) ask(chapter(),item(button.dataset.ask));
});
for(const d of [menu,notice,zoom]) d.onclick=e=>{
  if(e.target!==d)return;
  const b=d.getBoundingClientRect();
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom) d.close();
};
$('#mobile-menu').onclick=()=>{
  menu.innerHTML='<header><b>'+pick('Chapters','目录')+'</b>'+closeButton+'</header><div class="rail-inner"><nav>'+navigation()+'</nav></div>';
  menu.showModal();
  menu.querySelector('[aria-current]').scrollIntoView({block:'nearest'});
};
$('#ask').onclick=()=>ask(chapter());
$('#previous').onclick=()=>{if(current)location.hash=stages[current-1].id;};
$('#next').onclick=()=>{location.hash=stages[(current+1)%stages.length].id;};
$('#print').onclick=()=>window.print();
let toastTimeout;
$('#share').onclick=async()=>{
  const url=canonical+query+'#'+chapter().id;
  try{
    await navigator.clipboard.writeText(url);
    $('#toast').textContent=pick('Chapter link copied','章节链接已复制');
    clearTimeout(toastTimeout);
    toastTimeout=setTimeout(()=>$('#toast').textContent='',2200);
  }catch{
    notice.innerHTML='<header class="modal-header"><h2 id="notice-title">'+pick('Share this chapter','分享本章')+'</h2>'+closeButton+'</header><div class="notice-body"><input readonly aria-label="'+pick('Chapter link','章节链接')+'"></div>';
    notice.querySelector('input').value=url;
    notice.showModal();
    notice.querySelector('input').select();
  }
};
window.addEventListener('hashchange',route);
route();
