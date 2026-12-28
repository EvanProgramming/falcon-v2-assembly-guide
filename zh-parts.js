// CAD node names double as lookup keys in the print inventory.
const parts = {
  motor_fit_gauge:['电机试装检具'],
  nose_blank:['机头壳','可拆换机头，使用 M3 热熔螺母和沉头螺钉。'],
  fuse1:['前机身 fuse1','连接机头并容纳前翼梁套管。'],
  payload_bay_blank:['载荷舱','可拆式机腹舱，用于安装电池、飞控等机载设备。'],
  canopy1:['座舱罩 1','两段式座舱罩的前半部分。'],
  canopy2:['座舱罩 2','两段式座舱罩的后半部分。'],
  hatch1:['顶部前检修盖','用 M3 热熔螺母和沉头螺钉固定，保留可拆结构。'],
  hatch2:['顶部后检修盖','用 M3 热熔螺母和沉头螺钉固定，保留可拆结构。'],
  wing1:['机翼 1 · 翼根','机翼最内侧，连接机身。'],
  wing2:['机翼 2 · 内段','连接翼根和中段。'],
  wing3_no_hole:['机翼 3 · 中段','机翼中段，无孔版。'],
  wing4:['机翼 4 · 外段','连接中段和翼尖。'],
  wing5:['机翼 5 · 翼尖','机翼最外侧的翼板。'],
  aileron:['副翼','控制横滚，使用 4 mm 铰链杆。'],
  flap:['襟翼','位于机翼后缘，使用 4 mm 铰链杆。'],
  hstab1:['水平安定面 1','平尾内段。'],
  hstab2:['水平安定面 2','平尾外段。'],
  vstab1:['垂直安定面 1','垂尾根部。'],
  vstab2:['垂直安定面 2','垂尾顶部。'],
  rudder:['方向舵','控制偏航，使用 3 mm 铰链杆。'],
  elevator:['升降舵','控制俯仰，使用 3 mm 铰链杆。'],
  tail1:['尾梁 tail1','位于云台固定座与尾锥之间。'],
  motor_mount:['电机座','PETG HF，通孔 Ø13.8 mm。两对 M3 固定孔的对孔距均为 19 mm。先用 00 号检具检查。'],
  wing_bay:['翼舱盖'], flap_bay:['襟翼舱盖'],
  high_resolution_receiver:['云台固定座','替代 fuse4 的固定 PETG 机身段。云台从下方对接。'],
  cartridge:['云台可拆底座','安装偏航电机、控制器和限位销。与固定座之间保持可拆。'],
  yaw_GB2208:['偏航电机 T-Motor GB2208','驱动叉架。用四颗 M3×10 螺钉和 5 mm 套筒固定。'],
  BaseCam_Tiny_D:['BaseCam Tiny+ D 版控制器','双轴云台控制器，用两颗 M2×5 螺钉和绝缘垫圈安装。'],
  yaw_stop_pin:['偏航限位销 Ø3×6','从底座下表面伸出 3.4 mm，限制偏航行程。'],
  yaw_fork:['偏航叉架','随偏航电机转子转动，支撑俯仰电机及右侧支撑件。'],
  pitch_GB2208:['俯仰电机 T-Motor GB2208','驱动后转筒和相机舱绕俯仰轴转动。'],
  pitch_stop_pin:['俯仰限位销 Ø2×6','从叉臂向内伸出 2.7 mm，限制俯仰行程。'],
  yaw_bell_face:['偏航电机转子外壳','用四颗 M2×10 螺钉连接叉架。'],
  pitch_bell_face:['俯仰电机转子外壳','用四颗 M2×4 螺钉连接后转筒。'],
  rear_drum:['后转筒','转动的相机舱，内含双摄滑座、IMU 和 626ZZ 轴承座。'],
  front_cowl:['开口前罩','双环相机护罩，用四颗 M2×8 螺钉固定。'],
  bearing_retainer:['轴承压盖','压住 626ZZ 外圈，避空面朝向轴承，用两颗 M2×5 螺钉固定。'],
  moving_I2C_IMU:['随动 I²C IMU D 版','后转筒上的外置惯性测量单元，用两颗 M2×6 螺钉和绝缘垫圈安装。'],
  IMX678_edge_frame:['IMX678 边框','定位可见光相机，避免压弯电路板。'],
  IMX678_keeper:['IMX678 压条','将相机固定在边框中。使用对应侧的压条。'],
  Tiny1C_flange_adapter:['Tiny1-C 法兰转接座','定位热成像相机法兰，用三颗螺钉与转筒连接。'],
  Tiny1C_open_bezel:['Tiny1-C 开口前框','用两颗对角分布的 M2×8 螺钉固定热成像相机。'],
  HBVCAM_IMX678_from_STEP:['HBVCAM IMX678 可见光相机','安装在边框内，左右各有一根压条。'],
  Tiny1C_from_STEP:['Raytron Tiny1-C 热成像相机','镜头朝前，放在法兰转接座与开口前框之间。'],
  reference_4mm_loom:['线束路径示意','仅供布线参考。实物线缆要预留活动余量，做好应力释放。'],
  '626ZZ':['俯仰轴承 626ZZ（6×19×6）','装在后转筒右侧，压至贴合台肩。'],
  shim_6x9x1:['俯仰轴薄垫片 6×9×1 mm','装在肩螺钉头与轴承内圈之间。'],
  race_spacer_6x8x4:['俯仰轴隔套 6×8×4 mm','装在轴承内圈和叉臂之间。'],
  ISO7379_6x12_M5:['俯仰轴肩螺钉 Ø6×12，M5','12 mm 光滑轴肩穿过轴承和隔套，M5 螺纹端装锁紧螺母。'],
  M5_locknut:['M5 尼龙锁紧螺母','低型螺母，对边 8 mm，位于右叉臂外侧。'],
  receiver_dowel_D3x8:['对接定位销 Ø3×8','定位销只粘在可拆底座内，固定座孔不得上胶。'],

  // E2 retrofit
  front_cap: ["前上箍", "断电并独立支撑飞机。在机体基准面下方约 10 mm 的侧面分缝处，从前机身与中机身的接缝向后量，前箍中心距接缝 18.9 mm，后箍 94.7 mm。前架向下后倾 14°，后架向下前倾 5°。"],
  front_lock: ["前滑扣", "从现有 1.75 mm PETG HF 线材取六根 7 mm 止销和一根 31 mm 舵机挡销。滑扣孔径 2.14 mm，挡销导孔直径 2.12 mm。直销可能滑出，不能靠摩擦、胶水或垫片防脱。"],
  front_stop: ["前止销 · 7 mm", "从现有 1.75 mm PETG HF 线材取六根 7 mm 止销和一根 31 mm 舵机挡销。滑扣孔径 2.14 mm，挡销导孔直径 2.12 mm。直销可能滑出，不能靠摩擦、胶水或垫片防脱。"],
  rear_cap: ["后上箍", "断电并独立支撑飞机。在机体基准面下方约 10 mm 的侧面分缝处，从前机身与中机身的接缝向后量，前箍中心距接缝 18.9 mm，后箍 94.7 mm。前架向下后倾 14°，后架向下前倾 5°。"],
  rear_lock: ["后滑扣", "从现有 1.75 mm PETG HF 线材取六根 7 mm 止销和一根 31 mm 舵机挡销。滑扣孔径 2.14 mm，挡销导孔直径 2.12 mm。直销可能滑出，不能靠摩擦、胶水或垫片防脱。"],
  rear_stop: ["后止销 · 7 mm", "从现有 1.75 mm PETG HF 线材取六根 7 mm 止销和一根 31 mm 舵机挡销。滑扣孔径 2.14 mm，挡销导孔直径 2.12 mm。直销可能滑出，不能靠摩擦、胶水或垫片防脱。"],
  tail_cap: ["尾上箍", "尾箍中心位于尾梁和尾锥接缝后 16 mm，在垂尾前方。长臂沿尾锥下方向后延伸。装上尾部上箍，装好最后两个滑扣和 7 mm 止销。"],
  tail_lock: ["尾滑扣", "从现有 1.75 mm PETG HF 线材取六根 7 mm 止销和一根 31 mm 舵机挡销。滑扣孔径 2.14 mm，挡销导孔直径 2.12 mm。直销可能滑出，不能靠摩擦、胶水或垫片防脱。"],
  tail_stop: ["尾止销 · 7 mm", "从现有 1.75 mm PETG HF 线材取六根 7 mm 止销和一根 31 mm 舵机挡销。滑扣孔径 2.14 mm，挡销导孔直径 2.12 mm。直销可能滑出，不能靠摩擦、胶水或垫片防脱。"],
  front_frame: ["前架 · 第 2 盘", "断电并独立支撑飞机。在机体基准面下方约 10 mm 的侧面分缝处，从前机身与中机身的接缝向后量，前箍中心距接缝 18.9 mm，后箍 94.7 mm。前架向下后倾 14°，后架向下前倾 5°。"],
  rear_frame: ["后架与横拉杆 · 第 3 盘", "断电并独立支撑飞机。在机体基准面下方约 10 mm 的侧面分缝处，从前机身与中机身的接缝向后量，前箍中心距接缝 18.9 mm，后箍 94.7 mm。前架向下后倾 14°，后架向下前倾 5°。"],
  inside_collar: ["内侧轴环", "从内向外依次为轴环 → 后架耳孔 → 前架耳孔 → 垫圈 → 主轮 → 垫圈 → 轴环。机轮应自由转动。"],
  shaft: ["轮轴钢销 · Ø4 × 50 mm", "从内向外依次为轴环 → 后架耳孔 → 前架耳孔 → 垫圈 → 主轮 → 垫圈 → 轴环。机轮应自由转动。"],
  tail_key: ["尾托架定位键", "将托架前端插舌向前穿入下箍，推至台肩靠紧，插入横向定位键。整体放到尾锥下方。"],
  tail_carrier: ["尾轮托架", "先不装舵盘和长挡销。输出轴朝下，靠近机头一端。从开口侧横向滑入舵机，两个安装耳分别进入侧槽，导线经前挡块上方空隙引出，避免夹线。"],
  tail_cuff: ["尾部下箍", "尾箍中心位于尾梁和尾锥接缝后 16 mm，在垂尾前方。长臂沿尾锥下方向后延伸。装上尾部上箍，装好最后两个滑扣和 7 mm 止销。"],
  tail_keeper: ["舵机挡销 · 31 mm", "从现有 1.75 mm PETG HF 线材取六根 7 mm 止销和一根 31 mm 舵机挡销。滑扣孔径 2.14 mm，挡销导孔直径 2.12 mm。直销可能滑出，不能靠摩擦、胶水或垫片防脱。"],
  tail_957_bracket: ["DU-BRO 957 支架", "先在工作台试装套件螺钉和螺母。托架两孔标称 Ø3.64 mm，暂按 40 mm 孔距设计。核对螺钉、螺母座、舵机外壳和走线的空间。不合适就暂停并修订打印件。"],
  tail_ES08MA_II: ["转向舵机 · ES08MA II", "先不装舵盘和长挡销。输出轴朝下，靠近机头一端。从开口侧横向滑入舵机，两个安装耳分别进入侧槽，导线经前挡块上方空隙引出，避免夹线。"],
  tail_output: ["舵机输出轴", "DU-BRO 957 转向臂紧定螺钉需使用相容的螺纹锁固剂（D 版采购表第 14 行）。只有 416 胶时仅限试装，转向舵机保持断电。"],
  tail_steer_arm: ["转向臂", "DU-BRO 957 转向臂紧定螺钉需使用相容的螺纹锁固剂（D 版采购表第 14 行）。只有 416 胶时仅限试装，转向舵机保持断电。"],
  fuse2: ["中机身 · fuse2", "断电并独立支撑飞机。在机体基准面下方约 10 mm 的侧面分缝处，从前机身与中机身的接缝向后量，前箍中心距接缝 18.9 mm，后箍 94.7 mm。前架向下后倾 14°，后架向下前倾 5°。"],
  tail2: ["尾锥 · tail2", "尾箍中心位于尾梁和尾锥接缝后 16 mm，在垂尾前方。长臂沿尾锥下方向后延伸。装上尾部上箍，装好最后两个滑扣和 7 mm 止销。"],
  fuse3: ["后机身 · fuse3", "云台固定座前方的壳体。两个主抱箍均装在中机身 fuse2。"],
  inboard_washer:['轮轴内垫圈','支架与轮毂之间的 M4 钢垫圈，4.3×9×0.8 mm。'],
  outboard_washer:['轮轴外垫圈','轮毂与轴环之间的 M4 钢垫圈。'],
  collar:['机轮轴环 · 孔径 4.1 mm','在轮外侧用两颗紧定螺钉锁紧钢销。'],
  EVA_80:['主轮 · 80 mm EVA','80×22 mm 泡棉轮，孔径 4.3 mm，可在轴销上独立转动。'],
  free_hub:['主轮轮毂轮廓','表示 EVA 主轮中自由转动的轮毂所占空间。'],

  tail_kit_fastener_8:['DU-BRO 支架前紧固件','957 套件随附，安装在支架前部。'],
  tail_kit_fastener_48:['DU-BRO 支架后紧固件','957 套件随附，安装在支架后部。'],
  tail_kingpin:['尾轮主销','DU-BRO 转向机构和轮叉的转轴。'],
  tail_spring:['尾轮转向弹簧','连接舵盘和转向臂的套件拉簧。'],
  tail_fork:['尾轮叉','承载 41.3 mm 尾轮的原装 DU-BRO 轮叉。'],
  tail_tire:['尾轮轮胎 · 41.3 mm','DU-BRO 957 套件所带尾轮。'],
  tail_hub:['尾轮轮毂','套件原装轮毂。'],
  tail_wheel_pin:['尾轮轴销','穿过尾轮叉和轮毂的原装轴销。'],
  tail_horn:['尾轮双臂舵盘','使用两根拉簧与转向臂连接。']
};
const fastener = {
  controller:'控制器', imu:'IMU', dock:'对接', sled:'相机滑座', yaw:'偏航', pitch:'俯仰',
  yaw_rotor:'偏航转子',pitch_rotor:'俯仰转子',pitch_stator:'俯仰定子',yaw_stator:'偏航定子',
  bearing:'轴承压盖',cowl:'前罩',keeper:'可见光相机压条',thermal:'热成像相机前框'
};
const fittings = {
  nylon_washer:['绝缘垫圈','尼龙垫圈装在螺钉头与电路板的净空焊盘之间。'],
  plain_sleeve:['定子套筒','金属套筒内径 3.2 mm，外径 6 mm，长 5 mm，配 M3×10 螺钉。'],
  washer:['垫圈','M2 金属平垫圈，标称尺寸 2.2×5×0.3 mm。'],
  M2_square_nut:['方螺母','M2 薄方螺母，对边 4 mm，厚度不超过 1.2 mm。在螺母槽内放平。'],
  M2_nut:['六角螺母','M2 六角螺母。装在对应的螺母槽中。']
};
const sides = {source:'右',mirror:'左',R:'右',L:'左',left:'左',right:'右',left_upper:'左上',left_lower:'左下',right_upper:'右上',right_lower:'右下',lower_L:'左下',upper_R:'右上'};
const alias = {common_cartridge:'cartridge', motor_mount_right_13mm:'motor_mount_source',motor_mount_left_13mm:'motor_mount_mirror'};
export function chinesePart(raw) {
  const key = alias[raw] || raw;
  const suffix = !parts[key] && key.match(/_(left_upper|left_lower|right_upper|right_lower|lower_L|upper_R|source|mirror|left|right|L|R|\d+)$/);
  const base = suffix ? key.slice(0,-suffix[0].length) : key;
  const side = suffix && sides[suffix[1]] || '';
  const num = suffix && !side ? ' · '+suffix[1] : '';
  if (parts[base]) {
    const id = base==='motor_mount' ? (side==='右' ? ' 35' : ' 36') : '';
    return {name:side+parts[base][0]+id+num,desc:parts[base][1]};
  }
  const match=base.match(/^(.+?)_(nylon_washer|plain_sleeve|washer|M2_square_nut|M2_nut|M[23]x\d+)$/);
  if (!match || !fastener[match[1]]) return null;
  const [,prefix,type] = match;
  const [label,desc] = fittings[type] || ['螺钉 '+type.replace('x','×'), prefix.endsWith('stator')
    ? 'ISO 4762 内六角圆柱头螺钉，另配 5 mm 金属套筒。'
    : 'M2 × 0.4 小盘头螺钉。位置和安装顺序见对应装配步骤。'];
  return {name:side+fastener[prefix]+label+num,desc};
}
export const plateTitles = [
  '机头与前机身','中机身','后机身与起落架安装位','载荷舱','座舱罩和检修盖',
  '右翼根（原件）','左翼根（镜像件）','左右机翼第 2 段','左右机翼第 3 段','左右机翼第 4 段','左右机翼第 5 段',
  '尾梁及尾锥','安定面','舵面','00 号检具及四块翼舱盖','新版电机座（右 35，左 36）',
  'M2 云台固定座','M2 叉架和前罩','M2 后转筒','M2 可拆底座及相机组件'
];
