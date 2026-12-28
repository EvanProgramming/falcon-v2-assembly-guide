import {materialAnswer, materials, stepKit, timeFor, timingNote} from './manual.js?rev=e3a';
import {zh} from './locale.js?rev=e3a';
import {answerChinese} from './zh-answers.js?rev=e3a';
import { stages, tasks } from './stages.js?rev=e3a';

// Only return answers written for this airframe. No prompts or API keys leave the browser.
const task = id => tasks.find(t => t.id === id);
const stop = new Set(('a an the how where do i does have has is it in and on can cannot could my one go there you your need of with which what whats should would will please about me tell help we to this that from any much many used use for at or if are here be make recommend its fit into put get size length long mm set mount assembly assemble attach install connect build want like show more them these').split(' '));
const synonyms = {bolts:'screw',bolt:'screw',fastener:'screw',hardware:'screw',adhesive:'glue',stick:'glue',bond:'glue',bonding:'glue',
 wires:'wire',wiring:'wire',lead:'wire',cable:'wire',electricity:'power',voltage:'power',volt:'power',lipo:'battery',prop:'propeller',servoes:'servo',
 tyres:'wheel',tyre:'wheel',tire:'wheel',mounts:'mount',rudders:'rudder',bearing:'bearing',rollers:'wheel',underside:'below',
 distances:'spacing',spaced:'spacing',spin:'rotation',turn:'rotation',motorised:'motor',spinning:'rotation',attaching:'attach',sticky:'glue',
 'dp-490':'dp490',loctite:'416',lenght:'length',caliper:'tool',filming:'camera',escs:'esc',regs:'regulator',gyro:'imu',sensor:'imu',pitching:'pitch',tower:'stator'};
function normal(text) {
  return text.toLowerCase().replace(/tiny\s*1[\s-]*c/g,'tiny1c').replace(/dp[\s-]*490/g,'dp490').replace(/du[\s-]*bro/g,'dubro')
    .replace(/tail[\s-]*wheel/g,'tailwheel').replace(/(\d)\s+mm\b/g,'$1mm').replace(/[×]/g,'x').replace(/[^a-z0-9.]+/g,' ').trim();
}
function tokens(text) {
  const words=normal(text).split(' ').map(w=>w.replace(/\.$/,'')).map(w=>synonyms[w] || (w.length>3?w.replace(/s$/,''):w)).map(w=>synonyms[w]||w);
  return [...new Set(words.filter(w=>w && !stop.has(w)))];
}
const index = tasks.map(t=>({ t, keys:tokens(t.words+' '+t.title), all:tokens(t.action+' '+t.notes.join(' ')) }));
const idsFor = stage => stage.tasks.map(t=>t.id);
const groupFor = id => stages.find(s=>idsFor(s).includes(id));
const one = (id, text) => ({id, text, links:[id]});
const rules = [
  [/\b(416|dp490|epoxy|threadlock\w*|ab glue|structural adhesive)\b/, 'd2', task('d2').notes[0]+' '+task('d6').notes[0]],
  [/(gear.*(weigh|mass|lighter)|(weight|mass|heavy).*gear)/, 'd7', task('d7').notes[1]],
  [/(carbon|cut|65c|retrofit|p1s).*(wheel|gear)|gear.*(cut|carbon|65c|p1s)|cut.*carbon|carbon.*cut/, 'd1', task('d1').action+' '+task('d1').notes[0]],
  [/\b(torque settings?|nm|n m|tightening torque|how tight|torque values?)\b/,'a3','The guide has no approved screw torque values. Identify the exact motor and fastener and use the manufacturer’s limits. Stop if the permitted thread depth or torque is uncertain.'],
  [/\b(t65535|ams|p2s warning)\b/,'p1','The P2S slicer flagged T65535 in the AMS unload sequence. Verify the official preset, firmware and end sequence. Resolve the warning before printing.'],
  [/\b(gear|wheel|tailwheel)\b.*\b(print\w*|plastic|printed|stl)\b|\b(print\w*|stl)\b.*\b(gear|wheel|tailwheel)\b/,'d1',task('d1').action+' '+task('d2').action],
  [/\b(plate|part|id)\s*41\b|servo cradle/,'a6','Keep part 41, the fixed gimbal receiver on plate 17 of the full D project. Omit the old B servo cradle, which used B part ID 41 on plate 16.'],
  [/\b(plate 1[56]|reprint|slicer|petg|print settings?|infill|wall loops?|mount kit|what do i (need to )?print)\b/,'p1','Use gauge 00 first. In the mount kit use plate 1 for the gauge and plate 2 for both mounts. In the full D project use plates 15 and 16. Print the gauge and mounts in dry PETG HF at 100%, 0.20 mm layers, 5 walls, 6 top and bottom layers and 50% Gyroid. Keep supports off.'],
  [/\b(yaw|pitch)\b.*\b(stop|pin)\b|\bstop pin\b/,'g3','The yaw stop is a Ø3 × 6 mm pin in the cartridge, projecting 3.4 mm below its face. The pitch stop is Ø2 × 6 mm in the fork, projecting 2.7 mm inboard. Verify engagement and clearance by hand before power.'],
  [/\b(12v|12 v|power|voltage|supply|usb)\b.*\b(gimbal|camera|basecam|controller|imu)\b|\b(gimbal|camera|basecam|imu)\b.*\b(12v|power|voltage|supply|usb)\b/,'f3',task('f3').notes[0]],
  [/\b(pin|dowel)\w*\b.*\b(axle|steel|wheel|liner)\b|\b(axle|steel|wheel|liner)\b.*\b(pin|dowel)/,'d4',task('d4').notes[0]],
  [/\b(pilot|left|right|mirror|source)\b.*\b(35|36|wing|mount|side|source|mirror)\b|\b(35|36|mirror|source)\b.*\b(left|right|side|mount)\b/,'a3','From the pilot’s seat, 35 is the right mount and 36 is the left. On the mount plate 35 sits on the left of the bed and 36 on the right. Label both as you lift them.'],
  [/\b(fly|flight ready|safe to|takeoff|ready for flight)\b/,'f5','This prototype has no established flight clearance. Validate the mounts under thrust, torque, heat and vibration, the gear under load, and actual balance and control function. Stop for any failed check.']
];
const routes = [
  [/idler|shoulder screw|locknut|shim/,'g4'],[/pitch.*(screw|bolt|motor|bell|stator)|(?:screw|bolt|motor).*pitch|626zz|retainer/,'g3'],
  [/yaw.*(screw|bolt|motor|bell|stator)|(?:screw|bolt|motor).*yaw/,'g2'],[/dock|cartridge.*dowel/,'g1'],
  [/imu|service loop/,'g7'],[/tiny1c|thermal|bezel/,'g6'],[/imx678|rgb|visible camera/,'g5'],[/cowl|gimbal.*(rub|bind|clearance)/,'g8'],
  [/tailwheel.*(spring|servo|steer)|dubro|steering|spring/,'d6'],[/tail (post|strip)|upper strip|lower strip/,'d5'],
  [/axle|liner|collar|end float|washer.*wheel/,'d4'],[/main pad|gear pad|fuselage pad/,'d3'],
  [/spar/,'a4'],[/gauge|bore|shaft|hole pattern|19mm|16mm|motor.*(fit|clearance)/,'p1'],
  [/servo.*(wire|lead)|gps|harness|\besc\b/,'a9'],[/balanc|\bcg\b/,'f4'],[/motor.*(direction|turn|rotat)|clockwise/,'f1']
];
const overview = s => ({text:s.tasks.map(t=>t.title).join(' → ')+'. '+s.check, links:idsFor(s)});
export function answer(question, stage, last=null) {
  if(zh && tasks.some(t=>t.question===question.trim())) return answerChinese(question,stage,last);
  const q=normal(question);
  const context=last ? groupFor(last) : stage;
  const prior=last && task(last);
  const target = tasks.find(t=>new RegExp('(?:^|[^a-z0-9])'+t.id+'(?:$|[^0-9])','i').test(question));

  const requested = [
    [/gimbal|云台/i,'gimbal'],[/camera|相机/i,'cameras'],[/tailwheel|尾轮/i,'tailwheel'],
    [/landing gear|main gear|main wheels|起落架|主轮/i,'gear'],[/motor mounts?|电机座/i,'motors'],
    [/wings?|机翼/i,'wings'],[/fuselage|机身/i,'airframe'],[/electronics|电子设备/i,'electronics']
  ].find(([pattern])=>pattern.test(question));
  const chapter = target ? groupFor(target.id) : requested ? stages.find(s=>s.id===requested[1]) : context;
  const focus = target || (!requested && prior);
  const requestedKit = /what (parts|tools|do (i|we) need|should i gather)|哪些零件|哪些工具|需要什么|准备什么|用什么零件/i.test(question);
  if (!target && requested && requestedKit && !/print|打印|胶|glue/i.test(question))
    return {text:materialAnswer(chapter),links:idsFor(chapter)};
  if (/^(what (do i|should i|do we|parts do i) (need to )?print|what needs printing|要打印什么|需要打印什么|哪些要打印|需要打印哪些零件)[？?]?$/i.test(question.trim()) || (requested && /what .*print|需要打印什么|打印哪些|要打印什么/i.test(question))) {
    const chapters=chapter.id==='prepare' ? [stages[1],stages[4]] : [chapter];
    return {text:chapters.map(s=>s.label+' · '+materials[s.id][2]).join('\n\n'), links:chapters.map(s=>s.tasks[0].id)};
  }
  if (/b\s*4[12]\b|d\s*41\b|41\s*号|42\s*号|part\s*4[12]\b/i.test(question))
    return one('a6',task('a1').notes[0]);

  if (/how long (will|does|to assemble|to build)|assembly time|hands.on time|用时|多久|装配时间|需要多长时间/i.test(question) && !/print|打印|pin|rod|cure|glue|固化/i.test(question))
    return {text:(focus?focus.title:chapter.label)+' · '+timeFor(focus?[focus]:chapter.tasks)+'. '+timingNote,links:focus?[focus.id]:idsFor(chapter)};
  if (/^(what (do i|do we|will i) need( for (this (step|chapter)|[a-z]\d))?|parts and tools|what should i get ready|what parts do i need)$/i.test(q) || /^(这一步|本章|这章|[a-z]\d)?(需要准备什么|需要哪些零件|要准备什么|需要什么|用什么零件)[？?]?$/i.test(question.trim())) {
    return focus?one(focus.id,stepKit[focus.id][2]):{text:materialAnswer(chapter),links:idsFor(chapter)};
  }
  if (zh) return answerChinese(question,stage,last);
  const exact=tasks.find(t=>q===normal(t.question) || q===t.id || q==='step '+t.id);
  if(exact?.id==='d2') return one('d2',exact.notes[0]+' '+task('d6').notes[0]);
  if(exact) return one(exact.id,[exact.action,...exact.notes].join('\n\n'));
  const gear = /gear|wheel|e2|cuff|clamp|keeper|957|carrier/.test(q) || ['gear','tailwheel'].includes(context?.id);
  if (gear && /function|does it work|fit check|can i use|will it work|safe to|ready to|land(ing)? safely/.test(q))
    return one('f5','Do not use E2 for ground runs or flight. Its six clamp pins and servo keeper have no mechanical capture. A clamp or the steering servo could come loose. '+task('f5').notes[1]+' '+task('f5').notes[2]);
  if (/\b(taxi|takeoff|fly|push test|ground roll|roll|grass|dirt|flight ready)\b/.test(q))
    return one('f5',task('f5').action+' '+task('f5').notes.at(-1));
  if (gear && !/gimbal|wing|motor|camera/.test(q)) {
    if (/416|glue|threadlock|epoxy/.test(q)) return {text:task('d2').notes[0]+' '+task('d6').notes[0],links:['d2','d6']};
    if (/weight|weigh|mass|lighter|heavy/.test(q)) return one('d7',task('d7').notes[1]);
    if (/bom|buy|purchase|shopping/.test(q)) return one('d1',task('d1').notes[3]);
    if (/carbon|cut|reprint.*(plane|fuse)/.test(q)) return one('d1',task('d1').notes[0]);
    if (/retract|fixed|removable/.test(q)) return one('d7',task('d7').action+' '+task('d6').action);
    if (/keeper|loose|stop pin|filament pin|retention/.test(q)) return one('d2',task('d2').notes[2]+' '+task('f5').action);
    if (/print|stl|3mf|plate|which parts/.test(q) && !/infill|setting|material/.test(q))
      return {text:task('d1').notes[1]+' '+task('d2').notes[1]+' '+task('f5').action,links:['d1','d2']};
    if (/servo|steer|horn|957|wire|cable/.test(q)) return one('d6',task('d6').notes.join('\n\n'));
    if (/tailwheel|tail clamp|carrier/.test(q)) return one('d5',task('d5').notes.join('\n\n'));
    if (/attach|tie|strap|fix|install|clamp|mount|fit to|connect|fasten|secure|cuff/.test(q))
      return {text:[task('d3').action,task('d3').notes[1],task('d5').action,task('f5').action].join('\n\n'),links:['d3','d5','d2']};
  }
  if(/^(hi|hello|hey|help|start|how do i start|where do i start|what do i do|what should i do here)$/.test(q)) return overview(stage);
  if(/^(next|what next|what s next|what is next|what comes next|then what|what do i do next)$/.test(q)) {
    const next=last ? tasks[tasks.indexOf(prior)+1] : stage.tasks[0];
    return next ? one(next.id,next.title+'. '+next.action) : overview(stages.at(-1));
  }
  if(/^(tools|parts|what (parts|tools|do i need|supplies).*)$/.test(q) && !/print|motor|gear|gimbal|wing|camera/.test(q))
    return {text:materialAnswer(context),links:idsFor(context)};
  if ((['gear','tailwheel'].includes(context?.id) || /landing gear|wheel/.test(q)) && /infill|filament|petg|material|settings|wall loops/.test(q))
    return {text:'E2 uses a separate ABS project for your printer at 100%, with a 0.4 mm nozzle, 0.20 mm layers, 3 walls, 4 top and bottom layers and 28% Gyroid. Verify the saved bed setting for your spool. '+task('d2').notes[2],links:['d1','d2']};
  for(const [re,id,text] of rules) if(re.test(q)) return one(id,text);
  if(/mount (the )?gimbal|attach (the )?gimbal|gimbal (mount|dock|attach)|remove (the )?gimbal/.test(q)) return one('g1',task('g1').notes.join('\n\n'));
  if(/\b(gimbal|gimble)\b/.test(q) && !/screw|bolt|glue|power|rub|bind|volt|camera|wire|cable|dock|motor|pin|stop|clearance|imu|idler|yaw|pitch|heat|vibrat|usb|current|receiver|mount/.test(q))
    return {text:'Start with the receiver and cartridge, then install the yaw motor, pitch drum and idler. Fit the cameras and route the leads before closing the cowl. Check both axes unpowered before the bench test.',links:['g1','g2','g3','g4','g5','g6','g7','g8']};
  if(/(adhesive|bond|glue)/.test(q) && !/dowel|gimbal|wing|hinge|shell|spar|nose|motor|receiver|canopy|tail post/.test(q))
    return {text:task('d2').notes[0]+' '+task('d6').notes[0],links:['d2','d6']};
  if(/gimbal (motor|screw|bolt)|gimbal.*fastener/.test(q) && !/pitch|yaw/.test(q)) return {text:'Each GB2208 stator uses four M3×10 screws and 5 mm sleeves. The yaw bell takes four M2×10 and the pitch bell four M2×4. Verify permitted motor thread insertion before tightening.',links:['g2','g3']};
  if(/(how to|how do i|assemble|build|install|what is|^)( the)? landing gear|^gear$/.test(q) && !/print|screw|height|pad|attach|wheel|clearance/.test(q))
    return {text:task('d1').action+' '+task('d3').action+' '+task('d6').notes[0],links:['d1','d2','d3','d4','d5','d6','d7']};
  if(/^(gimbal|gimble) camera|^camera(s)?$|camera assembly|install (both |the )?cameras/.test(q)) return overview(stages[7]);
  if(/^(gimbal )?(guide|parts|tools|materials|supplies|hardware)$/.test(q)) return {text:materialAnswer(context),links:idsFor(context)};
  const key=tokens(q);
  let pick=routes.find(([re])=>re.test(q))?.[1];
  if(!pick && prior && /^(tell me more|more|why|how|which screws|what screws|which bolts|what size|how many|what about the screws|and the screws|how long|where does it go|what order)$/.test(q)) pick=last;
  if(!pick) {
    const ranked=index.map(({t,keys,all})=>{
      const matched=key.filter(w=>keys.includes(w)||all.includes(w));
      const points=matched.reduce((sum,w)=>sum+(keys.includes(w)?3:1),0);
      const bias=last===t.id?1.7:context.tasks.includes(t)?1:0;
      return {t,points,score:points+bias,matched};
    }).sort((a,b)=>b.score-a.score);
    const [first,second]=ranked;
    if(first.points>=2 && first.matched.length>=Math.max(1,Math.ceil(key.length*.35))) {
      if(first.score===second.score && key.length<3) return {text:'Which part are you working on? Open a step below or include the part name in your question.',links:ranked.filter(x=>x.score===first.score).slice(0,4).map(x=>x.t.id)};
      pick=first.t.id;
    }
  }
  if(!pick) return {text:'I couldn’t find a specific answer in the Falcon guide. Try a part name or a step ID, or choose one of these instructions. Check with the component maker for missing specifications.',links:idsFor(context)};
  const t=task(pick);
  return one(pick,t.notes.join('\n\n'));
}
