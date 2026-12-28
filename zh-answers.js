import {stages, tasks} from './stages.js?rev=e4a';

const normalize = text => text.normalize('NFKC').toLowerCase().replace(/[\s.,!?，。！？、-]/g,'');
const ids = stage => stage.tasks.map(t=>t.id);
const find = id => tasks.find(t=>t.id===id);
const details = (id, text) => ({id, text:text || [find(id).action,...find(id).notes].join('\n\n'), links:[id]});
const overview = links => ({text:links.map(id=>find(id).title).join(' → '), links});
const routes = [
  [/试装检具|检具|轴径|孔距|孔位|轴伸|电机.*(适合|适配|能装|尺寸|匹配)|gauge/,'p1'],
  [/偏航|航向轴|yaw/,'g2'], [/支撑件|肩螺钉|隔套|锁紧螺母|轴承内圈|idler/,'g4'],
  [/俯仰|轴承|转筒|626zz|pitch/,'g3'],[/imu|惯性|传感器|云台.*(走线|布线|线缆)/,'g7'],
  [/热成像|热像|红外|tiny1c|前框|thermal/,'g6'], [/可见光|rgb|imx678|压条/,'g5'],
  [/前罩|云台.*(卡|摩擦|干涉|测试)|cowl/,'g8'], [/对接|定位销|可拆底座|云台.*(拆|装到|固定在|螺母)|dock/,'g1'],
  [/41号|云台固定座|fuse4|连接机身/,'a6'],[/方向舵|升降舵|垂尾|平尾|尾翼/,'a7'],
  [/舵面|遥控|回中/,'f2'],[/转向|弹簧|舵盘|尾轮.*舵机|dubro|957/,'d6'],
  [/尾轮支架|立柱|扁条|tail2/,'d5'],[/轮轴|轴销|主轮|轮毂|轴环|车轮|横梁|axle/,'d4'],
  [/垫片|外倾|粘.*机身|支架.*机身/,'d3'],[/v形|v型|支腿|腹板|补强|钻孔/,'d2'],
  [/切割|下料|样板|多长|碳纤维管|切多|碳管/,'d1'],[/工具|断电|工作台/,'p2'],
  [/电机.*(方向|转向|旋转)|顺时针|螺旋桨|电源极性/,'f1'],[/电机座|35号|36号|电机.*螺|m3螺/,'a3'],
  [/镜像|原件|左右|mirror|source/,'a1'],[/翼梁|主梁|机翼|翼板/,'a4'],[/铰链|翼尖|副翼|襟翼/,'a5'],
  [/舱盖|座舱罩|封舱/,'a8'],[/热熔|螺母|机头/,'a2'],[/电池|线路|线束|走线|布线|电调|舵机线|飞控|gps|gnss|esc/,'a9'],
  [/重心|称重|总重|重量|平衡|cg/,'f4'],[/离地|净空|姿态|承载|载荷|间隙/,'d7'],
  [/推行|滑行|测试场地|短草|草地|土路|跑道/,'f5']
];

// Return the same checked instructions and drawing links as the step dialogs.
export function answerChinese(question, stage, last) {
  const q = normalize(question);
  const current = stages.find(s=>ids(s).includes(last)) || stage;
  const exact = tasks.find(t=>normalize(t.question)===q || q===normalize(t.title) || q.replace(/^(步骤|step)/,'')===t.id);
  if (exact?.id==='d2') return details('d2',find('d2').notes[0]+find('d6').notes[0]);
  if (exact) return details(exact.id);
  const gear = /起落架|主轮|尾轮|抱箍|托架|e2|957|挡销|止销/.test(q) || ['gear','tailwheel'].includes(current.id);
  if (gear && /能用|可以用|实用|正常工作|能工作|试装|能降落|安全吗/.test(q))
    return details('f5','E2 禁止推行、滑行、起飞和降落。六根止销和舵机挡销均无机械防脱结构，可能导致抱箍或转向舵机松脱。'+find('f5').notes[1]+find('f5').notes[2]);
  if (/推行|滑行|试飞|能飞|起飞|可以飞|草地|土路|承重/.test(q)) return details('f5',find('f5').action+find('f5').notes.at(-1));
  if (gear && !/云台|机翼|电机|相机/.test(q)) {
    if (/416|胶|锁固剂|环氧/.test(q)) return {text:find('d2').notes[0]+find('d6').notes[0],links:['d2','d6']};
    if (/多重|重量|减重|总重|质量/.test(q)) return details('d7',find('d7').notes[1]);
    if (/bom|购买|买|采购|物料/.test(q)) return details('d1',find('d1').notes[3]);
    if (/碳|切割|重打机身/.test(q)) return details('d1',find('d1').notes[0]);
    if (/收放|伸缩|可拆|固定式/.test(q)) return details('d7',find('d7').action+find('d6').action);
    if (/止销|挡销|松动|防脱|插销/.test(q)) return details('d2',find('d2').notes[2]+find('f5').action);
    if (/打印|重打|零件|几盘|stl|3mf/.test(q) && !/参数|填充|材料/.test(q))
      return {text:find('d1').notes[1]+find('d2').notes[1]+find('f5').action,links:['d1','d2']};
    if (/舵机|转向|舵盘|957|线缆/.test(q)) return details('d6');
    if (/尾轮|尾箍|托架/.test(q)) return details('d5');
    if (/固定|抱箍|装|连接|绑|位置|机身/.test(q))
      return {text:[find('d3').action,find('d3').notes[1],find('d5').action,find('f5').action].join('\n\n'),links:['d3','d5','d2']};
  }
  if ((['gear','tailwheel'].includes(current.id)||/起落架|尾轮|主轮/.test(q)) && /填充|线材|耗材|材料|参数|墙数|petg/.test(q))
    return details('d2','E2 版使用对应机型的独立 ABS 工程，100% 比例，0.4 mm 喷嘴，0.20 mm 层高，3 层墙，顶底各 4 层，28% 螺旋体填充。请核对线材和热床参数。'+find('d2').notes[2]);
  if (/^(下一步|然后呢|接下来|下一个|next|whatcomesnext)/.test(q)) {
    const next = last ? tasks[tasks.indexOf(find(last))+1] :
      stage.tasks[0];
    return next ? details(next.id,next.title+'。'+next.action) : {text:stages.at(-1).check,links:ids(stages.at(-1))};
  }
  if (/^(你好|开始|怎么开始|帮助|这一步|怎么做|help)$/.test(q)) return overview(ids(current));
  if (/^(具体呢|怎么装|什么尺寸|用什么螺[丝钉]|多长|几个|多少颗|详细说明)$/.test(q) && last) return details(last);
  if (/416|dp490|双组分|ab胶|环氧|epoxy|锁固剂/.test(q)) return {text:find('d2').notes[0]+find('d6').notes[0],links:['d2','d6']};
  if (/碳纤维.*切|切.*碳|起落架.*碳|碳.*起落架|65c/.test(q)) return details('d1',find('d1').action+find('d1').notes[0]);
  if (/扭矩|拧多紧|力矩|torque/.test(q)) return details('a3','手册未规定螺钉扭矩。请按实际电机和紧固件厂商的限值操作。旋入深度或扭矩不明确时停止装配。');
  if (/能飞|起飞|试飞|可以飞|适航/.test(q)) return details('f5',stages.at(-1).check+' '+find('f5').notes.at(-1));
  if (/ams|t65535/.test(q)) return details('p1','P2S 切片时出现 AMS 退料警告 T65535。请核对官方预设、固件和结束指令，解决警告后再打印。');
  if (/打印|切片|stl|print|填充/.test(q)) {
    if (/起落架|尾轮|主轮|gear/.test(q)) return details('d1',find('d1').action+find('d2').action);
    return {text:'完整工程含 51 件装机打印件和 00 号检具。第 15 盘是检具与四块舱盖，第 16 盘是新版电机座。先用检具检查两台电机。E2 版起落架另有四盘，共 14 件装机件，先打印第 1 盘。',links:['p1','a3','d1']};
  }
  if (/用胶|粘接|粘合|上胶|胶水|什么胶|哪里.*胶|glue/.test(q) && !/云台|机翼|翼梁|铰链|机头|尾轮|座舱/.test(q)) {
    return {text:find('d2').notes[0]+find('d6').notes[0],links:['d2','d6']};
  }
  if (/起落架.*(多重|重量|减重)/.test(q)) return details('d7',find('d7').notes[1]);
  if (/电压|供电|12v|usb|power/.test(q)) return details('f3');
  if (/限位销/.test(q) && !/偏航|俯仰/.test(q)) return {text:find('g2').notes[2]+' '+find('g3').notes[1],links:['g2','g3']};
  if (/云台.*(螺丝|螺钉|电机)|gb2208/.test(q) && !/偏航|俯仰/.test(q)) return {text:find('g2').notes[0]+' 俯仰轴的转子外壳使用四颗 M2×4，定子用四颗 M3×10 和四个 5 mm 套筒。',links:['g2','g3']};
  const route = routes.find(([pattern])=>pattern.test(q));
  if (route) return details(route[1]);
  if (/相机|摄像头|camera/.test(q)) return overview(ids(stages[7]));
  if (/云台|gimbal/.test(q)) return overview([...ids(stages[6]),...ids(stages[7])]);
  if (/尾轮/.test(q)) return overview(ids(stages[5]));
  if (/起落架|landinggear/.test(q)) return overview([...ids(stages[4]),...ids(stages[5]),'d7']);
  if (/零件|材料|准备什么/.test(q)) return {text:current.kit,links:ids(current)};
  return {text:'指南中没有找到明确答案。请尝试输入零件名称或步骤编号（如 G3），也可以打开下方步骤。未列出的规格请向零件厂商确认。',links:ids(current)};
}
