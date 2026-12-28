import {pick as t, machine, setPrinter, refUrl, printers} from './locale.js?rev=m2';
import {estimates} from './times.js?rev=m2';
import {PLATES} from './data.js?rev=m2';

const scopes = {all:['gear','carrier','mounts','base'], gear:['gear','carrier'], mounts:['mounts'], base:['base']};
const labels = {
  gear: t('E2 fixed gear · 4 plates','E2 固定式起落架 · 4 盘'),
  carrier: t('E2 tailwheel carrier only','仅 E2 尾轮托架'),
  mounts: t('Motor mounts · 2 plates','电机座 · 2 盘'),
  base: t('D airframe and gimbal · 20 plates','D 版机体与云台 · 20 盘')
};
const steps = {
  gear:t('First E2 build? Print plate 1 only. Check all three gauges and keep the clip.','首次打印 E2 时先只打第 1 盘。试配三个检具，保留滑扣。'),
  carrier:t('Only for an earlier E set. Skip this download if using E2 plate 4.','仅用于升级旧 E 版。E2 第 4 盘已含此件，无需重复下载。'),
  mounts:t('Use gauge 00 on plate 1 for both motors. Plate 2 contains mounts 35 and 36.','第 1 盘的 00 号检具供两台电机共用。第 2 盘为 35 和 36 号电机座。'),
  base:t('For new builds. Keep existing B shells. Includes mounts on plate 16. Get E2 separately.','用于新机。保留已打印的 B 版机身。第 16 盘已含电机座，E2 起落架需单独下载。')
};
const prefixes = {gear:'Falcon_E2_fixed_',carrier:'Falcon_E2_carrier_',mounts:'Falcon_mounts_',base:'Falcon_V2_D_'};
function time(seconds) {
  const m = Math.round(seconds/60), h = Math.floor(m/60);
  return (h ? h+t(' h ',' 小时 ') : '') + m%60 + t(' min',' 分钟');
}
function card(kind) {
  const name = prefixes[kind]+machine+'.3mf';
  const file = kind==='base' && PLATES[machine] ? 'Falcon_V2_'+machine+'_base.3mf' : name;
  const rows = estimates[machine][kind] || (kind==='base' ? PLATES[machine] : null);
  const material = kind==='base' ? t('1–14 ABS · 15–20 PETG HF','第 1–14 盘 ABS · 第 15–20 盘 PETG HF') : kind==='mounts' ? 'PETG HF' : 'ABS';
  const total = key => rows.reduce((n,r)=>n+r[key],0);
  const stats = rows ? ' · ≈ '+time(total('seconds'))+' · '+total('grams').toFixed(2)+' g' : '';
  const plates = kind==='gear' || kind==='mounts' ? '<span class="pr-time">'+t('Plate 1','第 1 盘')+' ≈ '+
    (rows ? time(rows[0].seconds) : (machine==='P1S'?9:10)+t(' min',' 分钟'))+'</span>' : '';
  return '<a class="pr-card" data-kit="'+kind+'" href="assets/files/'+file+'" download="'+name+'">'+
    '<strong>'+labels[kind]+'</strong><span>'+steps[kind]+'</span><small>'+material+stats+'</small>'+
    '<span class="pr-action"><b>↓ '+machine+' · 3MF</b>'+plates+'</span></a>';
}
function content(scope) {
  const slicer = machine==='U1' ? 'Snapmaker Orca' : machine==='S1' ? 'Anycubic Slicer Next' : 'Bambu Studio';
  const message = machine==='P2S' ? t('Resolve the T65535 AMS unload warning before printing.','打印前请解决 AMS 退料警告 T65535。') :
    machine==='P1S' ? '' : t('The slicer flagged bed exclusion zones. Verify printable boundaries.', '切片软件提示禁打区域异常，请核对打印范围。')+
      (scopes[scope].includes('base') ? t(' The D project also flagged support calculations. Inspect supports on each plate.','D 版工程还提示支撑计算异常，请逐盘检查支撑。') : '');
  const fit = scopes[scope].includes('gear') ? t('E2 is for unpowered fit checks only. The pins can slip out. Keep weight off the wheels. No rolling, taxiing or flight.','E2 仅限断电试装，止销可能滑出。禁止机轮承重、推行、滑行或飞行。') : '';
  const times = scopes[scope].includes('gear') ? '<p class="pr-note">'+t('E2 print estimates','E2 打印时间估算')+' · '+
    estimates[machine].gear.map((row,i)=>t('Plate '+(i+1),'第 '+(i+1)+' 盘')+' ≈ '+time(row.seconds)).join(' / ')+'</p>' : '';
  return '<div class="pr-options" role="group" aria-label="'+t('Printer','打印机')+'">'+
    Object.entries(printers).map(([id,label])=>'<button type="button" data-printer="'+id+'" aria-pressed="'+(machine===id)+'">'+label+'</button>').join('')+
    '</div><p class="pr-note">'+t('Open as a project in ','用 ')+'<b>'+slicer+'</b>'+t('. Check filament assignments, slice again and review the preview before printing.',' 打开为工程。核对耗材分配，重新切片并检查打印预览。')+' '+message+'</p>'+
    (fit ? '<p class="pr-caution">'+fit+'</p>' : '')+
    '<div class="pr-grid" aria-live="polite">'+scopes[scope].map(card).join('')+'</div>'+times;
}
export function printerPanel(scope) {
  if (!scopes[scope]) return '';
  return '<div class="pr-panel" data-scope="'+scope+'"><div class="pr-head"><strong>'+t('Choose your printer','选择打印机')+' · 0.4 mm</strong>'+
    (scope==='all' ? '' : '<a href="'+refUrl+'#slicer-projects">'+t('All projects ↗','全部工程 ↗')+'</a>')+
    '</div><div class="pr-body">'+content(scope)+'</div></div>';
}
document.addEventListener('click', event => {
  const button = event.target.closest('button[data-printer]');
  if (!button || button.dataset.printer===machine) return;
  const panel = button.closest('.pr-panel');
  setPrinter(button.dataset.printer);
  for (const box of document.querySelectorAll('.pr-panel')) {
    box.querySelector('.pr-body').innerHTML = content(box.dataset.scope);
  }
  panel.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
});
