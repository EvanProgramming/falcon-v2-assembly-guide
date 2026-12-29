import {pick, homeUrl, refUrl, query} from './locale.js?rev=e4e';
import { stages, tasks } from './stages.js?rev=e4e';
import { answer } from './guide-answers.js?rev=e4e';

const panel = document.createElement('dialog');
panel.id = 'guide-chat';
panel.setAttribute('aria-labelledby','chat-title');
panel.innerHTML = '<header><div><h2 id="chat-title">' + pick('Ask the guide','装配问答') + '</h2><p id="chat-context"></p></div>' +
  '<button type="button" class="chat-x" aria-label="' + pick('Close chat','关闭问答') + '">×</button></header>' +
  '<div class="chat-body"><div class="messages" role="log" aria-live="polite"></div><div class="prompts"></div></div>' +
  '<form><div class="compose"><input aria-label="' + pick('Question about assembly','装配问题') + '" placeholder="' + pick('Ask about a part or step…','输入零件名称或装配问题…') + '" maxlength="320" autocomplete="off" required>' +
  '<button type="submit" aria-label="' + pick('Send question','发送问题') + '"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20V4M5 11l7-7 7 7"/></svg></button></div>' +
  '<div class="chat-foot"><span>' + pick('Searches this guide on your device.','仅在本机检索装配指南。') + '</span><button type="button">' + pick('Clear chat','清空对话') + '</button></div></form>';
document.body.append(panel);
const find = s=>panel.querySelector(s);
const input = find('input');
const log = find('.messages');
const body = find('.chat-body');
let context,focusTask,last;

function add(tag,container,txt) {
  const child=document.createElement(tag);
  child.textContent=txt;
  container.append(child);
  return child;
}
function message(text,fromUser=false) {
  const bubble=add('div',log,text);
  bubble.className=fromUser?'query':'reply';
  return bubble;
}
function prompts(questions) {
  const list=find('.prompts');
  list.replaceChildren();
  for(const prompt of questions) {
    const btn=add('button',list,prompt);
    btn.onclick=()=>reply(prompt);
  }
}
function begin() {
  last=focusTask?.id || null;
  log.replaceChildren();
  input.value='';
  message(pick('I can look up the Falcon V2 build notes and show the matching drawings. What are you working on?','我可以帮你查找 Falcon V2 的装配说明和对应图纸。你正在安装哪个零件？'));
  const questions=context.tasks.map(t=>t.question);
  if(focusTask) questions.sort((a,b)=>Number(b===focusTask.question)-Number(a===focusTask.question));
  if(context.id==='prepare') questions.push(pick('How do I assemble the gimbal?','云台怎么组装？'), pick('Can I use 416 on the gear?','起落架能用 416 胶吗？'));
  questions.unshift(pick('What do I need?','需要准备什么？'),pick('Assembly time?','装配时间？'));
  prompts(questions);
  body.scrollTop=0;
}
function reply(q) {
  if(!q.trim()) return;
  const prompt=message(q,true);
  const findProject = /snapmaker|anycubic|kobra|ender.?3|v3 ?se|creality|创想三维|快造|纵维立方|打印机型号|下载工程|printer project|download.*3mf|\b(?:u1|s1|p1s|p2s|a1(?=.*print|.*3mf|.*打印))\b/i.test(q) && !/t65535|ams|warning|警告|65c|r2/i.test(q);
  const e3 = /\be3\b|e3版/i.test(q);
  const e4 = !e3 && /\be4\b|e4版|petg.*(gear|起落架)|(gear|起落架).*petg|thread.?lock|螺纹锁固/i.test(q) && !/weight|mass|重量|多重|where|how|怎么|如何|安装|位置|settings|参数/i.test(q);
  const adhesion = /brim|adhesion|stick to|sticking|first layer|起翘|翘边|粘板|首层|不粘|不黏/i.test(q) && !/gimbal|wing|motor|云台|机翼|电机/i.test(q);
  const result = adhesion ? {text:pick('E4 · Grip 15. Clean and re-level the textured PEI plate. Check 245 °C nozzle, 75 °C bed and 15 mm/s walls on the first layer. Confirm an outer brim of 5 mm (4 mm on S1). Keep 416 off the bed.','E4 · Grip 15。清洁纹理 PEI 打印板并重新调平。核对首层喷嘴 245 °C、热床 75 °C、墙速 15 mm/s。外侧防翘边 5 mm（S1 为 4 mm）。禁止在打印板上使用 416 胶。'),links:[]} : e4 ? {text:pick('E4 uses 27 PETG HF parts. Keep the servo and two 957 springs. Each printed pin takes one short clip. Use plates 1–4 for clamps, tailwheel, front frame and rear frame respectively. The original 957 screw requires threadlocker. Do not use 416 there. E4 avoids that screw. Bench only, no taxiing or flight.','E4 有 27 个 PETG HF 装机件。沿用舵机和两根 957 弹簧，每根打印圆销配一根短叉销。第 1 盘抱箍，第 2 盘尾轮，第 3 盘前架，第 4 盘后架。原装 957 螺钉需要螺纹锁固剂，不可用 416 替代。E4 取消了这颗螺钉。仅供台架试验，禁止滑行或飞行。'),links:[]} : e3 ? {text:pick('E3 uses 21 PETG HF parts and eight headed forks. The hooks have only been checked in CAD. Keep the wheels unloaded and steering disconnected. No taxiing or flight.','E3 共 21 个 PETG HF 装机件，包含八根带头叉销。倒钩仅经过模型检查。禁止机轮承重、滑行或飞行，转向舵机保持断电。'),links:[]} : findProject ? {text:pick(
    'Choose your 0.4 mm printer under All projects. Use Snapmaker Orca for U1 or Ender-3 V3 SE, Anycubic Slicer Next for Kobra S1 or S1 Combo, and Bambu Studio for A1, P1S or P2S. E4 uses PETG HF. Both main frames exceed the V3 SE bed. Open the 3MF as a project, re-slice and review all warnings.',
    '在“全部工程”中选择 0.4 mm 喷嘴机型。U1 或 Ender-3 V3 SE 用 Snapmaker Orca，Kobra S1 或 S1 Combo 用 Anycubic Slicer Next，A1、P1S 或 P2S 用 Bambu Studio。E4 使用 PETG HF。两个主架均超出 V3 SE 打印范围。将 3MF 作为工程打开，重新切片并检查所有警告。'
  ), links:[]} : answer(q,context,last);
  last=result.id || null;
  const bubble=message(result.text);
  const refs=add('div',bubble,'');
  refs.className='chat-refs';
  if (e4 || adhesion) {
    const link=add('a',refs,pick('E4 manual ↗','E4 试装手册 ↗'));
    link.href='e4.html'+query;
  } else if (e3) {
    const link=add('a',refs,pick('E3 manual ↗','E3 试装手册 ↗'));
    link.href='e3.html'+query;
  } else if (findProject) {
    const link=add('a',refs,pick('All projects ↗','全部工程 ↗'));
    link.href=refUrl+'#slicer-projects';
    link.onclick=()=>panel.close();
  }
  result.links.forEach(id=>{
    const t=tasks.find(t=>t.id===id);
    const link=add('a',refs,id.toUpperCase()+' · '+t.title+' ↗');
    link.href=(document.querySelector('#work') ? '' : homeUrl)+'#'+id;
    link.onclick=e=>{
      if(e.ctrlKey || e.metaKey || e.shiftKey) return;
      panel.close();
      if(document.querySelector('#work') && location.hash==='#'+id) {
        e.preventDefault();
        window.dispatchEvent(new Event('hashchange'));
      }
    };
  });
  const group=stages.find(s=>s.tasks.some(t=>t.id===last)) || context;
  prompts([...group.tasks.filter(t=>t.id!==last).slice(0,2).map(t=>t.question),pick('What comes next?','下一步做什么？')]);
  input.value='';
  input.focus({preventScroll:true});
  body.scrollTop+=prompt.getBoundingClientRect().top-body.getBoundingClientRect().top-16;
}
find('form').onsubmit=e=>{e.preventDefault();reply(input.value);};
find('.chat-x').onclick=()=>panel.close();
find('.chat-foot button').onclick=begin;
panel.onclick=e=>{
  if(e.target===panel && e.clientX<panel.getBoundingClientRect().left) panel.close();
};
export function ask(s,t=null) {
  const changed=context!==s || focusTask!==t;
  context=s;
  focusTask=t;
  find('#chat-context').textContent='Falcon V2  /  '+(t?t.id.toUpperCase()+' · '+t.title:s.label);
  panel.showModal();
  if(changed) begin();
  if(matchMedia('(min-width:760px)').matches) input.focus({preventScroll:true});
}
