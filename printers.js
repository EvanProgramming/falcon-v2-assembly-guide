import {pick as t, query, machine, setPrinter, refUrl, printers} from './locale.js?rev=e4e';
import {estimates} from './times.js?rev=e4e';
import {PLATES} from './data.js?rev=e4e';

const scopes = {all:['gear','mounts','base'], gear:['gear'], mounts:['mounts'], base:['base']};
const labels = {
  gear: t('E4 · Grip 15 · 4 plates','E4 起落架 · Grip 15 · 4 盘'),
  mounts: t('Motor mounts · 2 plates','电机座 · 2 盘'),
  base: t('D airframe and gimbal · 20 plates','D 版机体与云台 · 20 盘')
};
const steps = {
  gear:t('1 clamps · 2 steerable tailwheel · 3 front frame · 4 rear frame.','第 1 盘抱箍，第 2 盘转向尾轮，第 3 盘前架，第 4 盘后架。'),
  mounts:t('Use gauge 00 on plate 1 for both motors. Plate 2 contains mounts 35 and 36.','第 1 盘的 00 号检具供两台电机共用。第 2 盘为 35 和 36 号电机座。'),
  base:t('For new builds. Keep existing B shells. Includes mounts on plate 16. Get E4 separately.','用于新机。保留已打印的 B 版机身。第 16 盘已含电机座，E4 起落架需单独下载。')
};
const prefixes = {gear:'Falcon_E4_PETG_HF_',mounts:'Falcon_mounts_',base:'Falcon_V2_D_'};
const gearFile = id => 'Falcon_E4_Grip15_PETG_HF_'+id+'.3mf';
const gearPath = id => 'assets/files/'+prefixes.gear+id+'.3mf?rev=e4e';
function slicerName() {
  return machine==='U1' || machine==='V3SE' ? 'Snapmaker Orca' : machine==='S1' ? 'Anycubic Slicer Next' : 'Bambu Studio';
}
function gearInfo() {
  const small = machine==='V3SE';
  const brim = machine==='S1' ? 4 : 5;
  const warning = {
    S1:t('Use filament 2 on every plate.','所有盘均选用第 2 种耗材。'),
    P2S:t('Resolve the T65535 AMS unload warning before printing.','打印前请解决 AMS 退料警告 T65535。'),
    A1:t('Confirm the embedded A1 preset.','核对内嵌的 A1 机型预设。'),
    V3SE:t('Use the U1 for both frames at 100% scale.','前后架均用 U1 按原尺寸打印。')
  }[machine] || '';
  const limits = ['U1','V3SE','S1'].includes(machine) ? t('Check bed exclusion zones in preview.','请在预览中核对热床禁打区。') : '';
  const frames = small ? '<a class="grip-frames" href="'+gearPath('U1')+'" download="'+gearFile('U1')+'">↓ U1 · '+t('Plates 3–4','第 3–4 盘')+'</a>' : '';
  return '<div class="grip-actions"><a id="grip-download" href="'+gearPath(machine)+'" download="'+gearFile(machine)+'">↓ '+machine+' · 3MF · '+
    (small?t('Plates 1–2 only','仅第 1–2 盘'):t('All 4 plates','全 4 盘'))+'</a>'+frames+'</div>'+
    '<p>'+t('Open the new 3MF as a project in ','用 ')+slicerName()+t('. Keep Grip 15, then slice and preview.',' 打开新版 3MF 工程，保留 Grip 15 工艺，重新切片并预览。')+' '+warning+' '+limits+'</p>'+
    '<div class="grip-settings"><b>'+t('Textured PEI · First layer','纹理 PEI 板 · 首层')+'</b>'+
    '<span>'+t('Nozzle','喷嘴')+' 245 °C</span><span>'+t('Bed','热床')+' 75 °C</span><span>'+t('Walls','墙速')+' 15 mm/s</span>'+
    '<span>'+t('Fill','填充')+' 20 mm/s</span><span>'+t('Outer brim','外侧防翘边')+' '+brim+' mm</span></div>';
}
export function gearStart() {
  return '<div id="gear-start"><div class="grip-row"><label for="gear-machine">'+t('Landing gear','起落架')+' · PETG HF · 0.4 mm</label>'+
    '<select id="gear-machine" aria-label="'+t('Landing gear printer','起落架打印机')+'">'+
    Object.entries(printers).map(([id,label])=>'<option value="'+id+'"'+(machine===id?' selected':'')+'>'+label+'</option>').join('')+
    '</select></div><div id="gear-info" aria-live="polite">'+gearInfo()+'</div></div>';
}
function time(seconds) {
  const m = Math.round(seconds/60), h = Math.floor(m/60);
  return (h ? h+t(' h ',' 小时 ') : '') + m%60 + t(' min',' 分钟');
}
function card(kind) {
  const small = machine==='V3SE' && kind==='gear';
  const open = machine==='V3SE' || machine==='A1';
  const name = prefixes[kind]+machine+'.3mf';
  const title = small ? t('E4 · Grip 15 · 2 plates','E4 小件 · Grip 15 · 2 盘') : labels[kind];
  let note = small?t('Clamps and steering. Print frames on the U1 using plates 3 and 4.','抱箍和尾轮组件。用 U1 打印第 3、4 盘的两个主架。'):steps[kind];
  if (open && kind==='base') note = t('Plates 1–14 are ABS references only. For PETG parts use plates 15–20. Keep existing shells.','第 1–14 盘 ABS 仅供参考。PETG 零件用第 15–20 盘。保留现有机身。');
  const file = kind==='base' && PLATES[machine] ? 'Falcon_V2_'+machine+'_base.3mf' : name;
  const rows = estimates[machine][kind] || (kind==='base' ? PLATES[machine] : null);
  const petg = machine==='V3SE' ? t('Generic PETG','通用 PETG') : 'PETG HF';
  const material = kind==='gear'?'PETG HF':kind==='base'?'1–14 ABS · 15–20 '+petg:petg;
  const total = key => rows.reduce((n,r)=>n+r[key],0);
  const stats = rows ? ' · ≈ '+time(total('seconds'))+' · '+total('grams').toFixed(2)+' g' : '';
  const plates = (kind==='gear' || kind==='mounts') ? '<span class="pr-time">'+t('Plate 1','第 1 盘')+' ≈ '+
    (rows ? time(rows[0].seconds) : (machine==='P1S'?9:10)+t(' min',' 分钟'))+'</span>' : '';
  return '<a class="pr-card" data-kit="'+kind+'" href="'+(kind==='gear'?gearPath(machine):'assets/files/'+file)+'" download="'+(kind==='gear'?gearFile(machine):name)+'">'+
    '<strong>'+title+'</strong><span>'+note+'</span><small>'+material+stats+'</small>'+
    '<span class="pr-action"><b>↓ '+machine+' · 3MF</b>'+plates+'</span></a>';
}
function content(scope) {
  const open = machine==='A1' || machine==='V3SE';
  const slicer = slicerName();
  const message = machine==='A1' ? t('Confirm the A1 profile. The slicer could not locate separate system preset files and used the embedded settings.','请确认 A1 预设。切片软件未找到独立的系统预设文件，使用了工程内嵌设置。') : machine==='P2S' ? t('Resolve the T65535 AMS unload warning before printing.','打印前请解决 AMS 退料警告 T65535。') :
    machine==='P1S' ? '' : t('The slicer flagged bed exclusion zones. Verify printable boundaries.', '切片软件提示禁打区域异常，请核对打印范围。')+
      (scopes[scope].includes('base') ? t(' The D project also flagged support calculations. Inspect supports on each plate.','D 版工程还提示支撑计算异常，请逐盘检查支撑。') : '');
  const gearNote=machine==='S1'?t(' Assign PETG HF to filament 2 on all E4 plates.',' E4 所有盘使用第 2 种耗材 PETG HF。'):'';
  const fit = scopes[scope].includes('gear') ? t('E4 · Keep the Grip 15 profile. Textured PEI first layer at 245 °C nozzle, 75 °C bed and 15 mm/s walls. Remove the brim after cooling.','E4 · 保留 Grip 15 工艺。纹理 PEI 板首层喷嘴 245 °C、热床 75 °C、墙速 15 mm/s。冷却后去除防翘边。')+gearNote : '';
  const limits = open && scopes[scope].includes('base') ? '<p class="pr-caution">'+
    t('Use these ABS layouts for reference only. Keep the specified materials and 100% scale. Use the team’s ABS-capable printer for ABS parts.','此机型的 ABS 排版仅供参考。请保留原材料和 100% 比例，ABS 件请用团队中适合 ABS 的打印机制作。')+'</p>' : '';
  const frames = machine==='V3SE' && fit ? '<p class="pr-note">'+
    t('Do not split or shrink either frame. See ','请勿切分或缩小主架。请查看 ')+
    '<a style="text-decoration:underline" href="'+refUrl.replace('printer=V3SE','printer=U1')+'#slicer-projects">'+
    t('Snapmaker U1 · E4 plates 3 and 4 ↗','Snapmaker U1 · E4 第 3、4 盘 ↗')+'</a></p>' : '';
  const times = scopes[scope].includes('gear') ? '<p class="pr-note">'+t('E4 print estimates','E4 打印时间估算')+' · '+
    estimates[machine].gear.map((row,i)=>t('Plate '+(i+1),'第 '+(i+1)+' 盘')+' ≈ '+time(row.seconds)).join(' / ')+'</p>' : '';
  const link = fit ? '<a class="pr-e3 pr-e4" href="e4.html'+query+'"><strong>'+t('E4 · Assembly and parts ↗','E4 · 装配与零件 ↗')+'</strong><span>'+t('27 installed prints. Keep the original B airframe.','装机打印件 27 件，沿用 B 版机体。')+'</span></a>' : '';
  return '<div class="pr-options" role="group" aria-label="'+t('Printer','打印机')+'">'+
    Object.entries(printers).map(([id,label])=>'<button type="button" data-printer="'+id+'" aria-pressed="'+(machine===id)+'">'+label+'</button>').join('')+
    '</div>'+link+'<p class="pr-note">'+t('Open as a project in ','用 ')+'<b>'+slicer+'</b>'+t('. Check filament assignments, slice again and review the preview before printing.',' 打开为工程。核对耗材分配，重新切片并检查打印预览。')+' '+message+'</p>'+
    limits+frames+(fit ? '<p class="pr-caution">'+fit+'</p>' : '')+
    '<div class="pr-grid" aria-live="polite">'+scopes[scope].map(card).join('')+'</div>'+times;
}
export function printerPanel(scope) {
  if (!scopes[scope]) return '';
  return '<div class="pr-panel" data-scope="'+scope+'"><div class="pr-head"><strong>'+t('Choose your printer','选择打印机')+' · 0.4 mm</strong>'+
    (scope==='all' ? '' : '<a href="'+refUrl+'#slicer-projects">'+t('All projects ↗','全部工程 ↗')+'</a>')+
    '</div><div class="pr-body">'+content(scope)+'</div></div>';
}
function choosePrinter(id) {
  if (id===machine || !Object.hasOwn(printers,id)) return;
  setPrinter(id);
  const selector = document.getElementById('gear-machine');
  if (selector) {
    selector.value = machine;
    document.getElementById('gear-info').innerHTML = gearInfo();
  }
  for (const box of document.querySelectorAll('.pr-panel')) {
    box.querySelector('.pr-body').innerHTML = content(box.dataset.scope);
  }
}
document.addEventListener('change', event => {
  if (event.target.id==='gear-machine') choosePrinter(event.target.value);
});
document.addEventListener('click', event => {
  const button = event.target.closest('button[data-printer]');
  if (!button || button.dataset.printer===machine) return;
  const panel = button.closest('.pr-panel');
  choosePrinter(button.dataset.printer);
  panel.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
});
