import {pick, homeUrl} from './locale.js?rev=m1';
import { stages, tasks } from './stages.js?rev=m1';
import { answer } from './guide-answers.js?rev=m1';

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
  const result=answer(q,context,last);
  last=result.id || null;
  const bubble=message(result.text);
  const refs=add('div',bubble,'');
  refs.className='chat-refs';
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
