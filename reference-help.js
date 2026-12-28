import {pick} from './locale.js?rev=e4c';
import {ask} from './ask.js?rev=e4c';
import {stages} from './stages.js?rev=e4c';

const launch=document.createElement('button');
launch.className='reference-chat';
launch.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7 4h10a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4h-6l-6 4v-5a4 4 0 0 1-2-3V8a4 4 0 0 1 4-4Z"/></svg>'+pick('Ask the guide','装配问答');
document.body.append(launch);
launch.onclick=()=>{
  const line=innerHeight*.45;
  const section=[...document.querySelectorAll('main > section')].find(el=>el.getBoundingClientRect().bottom>line);
  const article=[...section?.querySelectorAll('article[id^="step-"]') || []].find(el=>{
    const box=el.getBoundingClientRect();
    return box.top<=line && box.bottom>line;
  });
  const id=article?.id.slice(5);
  const defaults={gimbal:'gimbal',gear:'gear',airframe:'airframe',finish:'electronics',prepare:'motors'};
  const s=stages.find(s=>s.tasks.some(t=>t.id===id)) || stages.find(s=>s.id===defaults[section?.id]) || stages[0];
  ask(s,s.tasks.find(t=>t.id===id));
};
