import { stages, tasks } from './stages.js';
import { answer } from './guide-answers.js';

const panel = document.createElement('dialog');
panel.id = 'guide-chat';
panel.setAttribute('aria-labelledby','chat-title');
panel.innerHTML = '<header><div><h2 id="chat-title">Ask the guide</h2><p id="chat-context"></p></div>' +
  '<button type="button" class="chat-x" aria-label="Close chat">×</button></header>' +
  '<div class="chat-body"><div class="messages" role="log" aria-live="polite"></div><div class="prompts"></div></div>' +
  '<form><div class="compose"><input aria-label="Question about assembly" placeholder="Ask about a part or step…" maxlength="320" autocomplete="off" required>' +
  '<button type="submit" aria-label="Send question"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20V4M5 11l7-7 7 7"/></svg></button></div>' +
  '<div class="chat-foot"><span>Searches this guide on your device.</span><button type="button">Clear chat</button></div></form>';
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
  message('I can look up the Falcon V2 build notes and show the matching drawings. What are you working on?');
  const questions=context.tasks.map(t=>t.question);
  if(focusTask) questions.sort((a,b)=>Number(b===focusTask.question)-Number(a===focusTask.question));
  if(context.id==='prepare') questions.push('How do I assemble the gimbal?', 'Can I use 416 instead of epoxy?');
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
    link.href='./#'+id;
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
  prompts([...group.tasks.filter(t=>t.id!==last).slice(0,2).map(t=>t.question),'What comes next?']);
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
