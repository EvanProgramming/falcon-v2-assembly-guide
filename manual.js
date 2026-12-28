import {pick} from './locale.js?rev=m1';

// IDs on the physical B P1S 65C r2 parts come first. D numbers refer to the reference drawings.
const t = pick;
const none = t('No new prints.','无需新打印。');
export const categories = [
  t('From your prints','取出已打印件'), t('Purchased parts','取出已购物料'),
  t('What to print','需要打印'), t('Tools','工具')
];
export const materials = {
  prepare: [
    t('B P1S 65C r2 · Sort plates 1–15 by number. Set aside the old cradle B41 on plate 16. Keep B42–52 from plates 17–20 for the gimbal.',
      'B 版 P1S 65C r2 · 按编号整理第 1–15 盘。第 16 盘的 B41 旧托架不用。保留第 17–20 盘的 B42–52 云台件。'),
    t('Set out M3 heat-set inserts (up to 6 mm tall) and countersunk screws. Sort airframe, wheel and gimbal hardware into three trays. Group M2 screws by length.',
      '取出高度不超过 6 mm 的 M3 热熔螺母和沉头螺钉。用三个托盘分装机体、机轮和云台五金。M2 螺钉按长度分开。'),
    t('Nothing for setup. Reuse the B shells. Chapter 2 covers the motor gauge. Chapter 5 covers the E2 gear prints for both wheel assemblies.',
      '准备阶段无需打印。沿用 B 版机身。第 2 章说明电机检具，第 5 章说明主轮和尾轮的 E2 打印件。'),
    t('Flat board, labelled trays, calipers, drivers, clamps and a temperature-controlled iron.','平板、带标签的托盘、卡尺、螺丝刀、夹具和控温烙铁。')
  ],
  motors: [
    t('Find right B35 and left B36 on B plate 15. Compare their slots with the round holes in the D drawing. Keep the four covers B37–40.',
      '从 B 版第 15 盘取出右 B35、左 B36。将长圆孔与 D 版图中的圆孔对照。保留 B37–40 四块舱盖。'),
    t('Two propulsion motors and eight motor-approved M3 screws, four per side. Remove both propellers.',
      '两台推进电机、八颗电机厂商认可的 M3 螺钉，每侧四颗。拆下两副螺旋桨。'),
    t('If you lack gauge 00, use plate 1 of the separate mount project. One PETG HF gauge checks both motors in about 9–10 min of print time. Stop at inspection if you have only the slotted B mounts.',
      '若没有 00 号检具，用电机座专用工程第 1 盘打印一个 PETG HF 检具，约 9–10 分钟，两台电机共用。若只有 B 版长圆孔电机座，检查后暂停。'),
    t('Calipers, matching driver and the fit drawing.','卡尺、配套螺丝刀和试装图。')
  ],
  wings: [
    t('B10–19 · five panels per wing, plates 6–11. B29–32 · two ailerons and two flaps, plate 14.',
      'B10–19 · 每侧五段翼板，第 6–11 盘。B29–32 · 两片副翼及两片襟翼，第 14 盘。'),
    t('One each of 10×8 and 8×6 mm spars at 1,000 mm, two 8×6 × 800 mm inner spars, two Ø4 × 600 mm hinge rods and two Ø4 × 400 mm tip supports. Set out four wing servos, horns, pushrods, leads and tested shell adhesive.',
      '10×8 和 8×6 mm 主梁各一根（长 1,000 mm）、两根 8×6 × 800 mm 内翼梁、两根 Ø4 × 600 mm 铰链杆和两根 Ø4 × 400 mm 翼尖支撑杆。备好四个机翼舵机、舵角、推拉杆、线缆和已验证的壳体胶。'),
    none, t('Flat board, ruler, clamps and masking tape.','平板、直尺、夹具和遮蔽胶带。')
  ],
  airframe: [
    t('B01–09 nose, shells and hatches. B20–28 tail, B33–34 elevators, B37–40 bay covers and the B42 gimbal receiver (D41, plate 17).',
      'B01–09 机头、机身与舱盖，B20–28 尾段与尾翼，B33–34 升降舵，B37–40 翼舱盖，B42 云台固定座（D41，第 17 盘）。'),
    t('Tail rods (Ø4 × 500, Ø4 × 170, Ø3 × 500 and Ø3 × 220 mm), three tail servos and linkages, M3 screws, tested adhesives and the wiring harness. Bring the battery, flight controller, speed controllers, regulators and GPS for layout.',
      '四根尾翼杆（Ø4 × 500、Ø4 × 170、Ø3 × 500 和 Ø3 × 220 mm）、三个尾翼舵机及连杆、M3 螺钉、已验证的胶和线束。备好电池、飞控、电调、稳压器及 GPS 以便定位。'),
    none, t('Flat board, square, clamps, drivers and multimeter.','平板、直角尺、夹具、螺丝刀和万用表。')
  ],
  gear: [
    t('Keep B03 centre shell, B07 canopy and B21 tail cone. Leave B41 off. If you printed the previous E gear, keep everything except its tailwheel carrier.',
      '保留 B03 中机身、B07 后座舱罩和 B21 尾锥。B41 不装。已打印旧 E 版起落架时，只换尾轮托架。'),
    t('D list, rows 2–6 · two 80 mm wheels, two uncut Ø4 × 50 mm pins, four M4 washers and four collars with eight screws. Set out the 957 bracket for the gauge. Leave carbon intact.',
      'D 版采购表第 2–6 行 · 两个 80 mm 机轮、两根原长 Ø4 × 50 mm 钢销、四个 M4 垫圈和四个轴环（共八颗螺钉）。取出 957 支架试配检具。碳材保持原样。'),
    t('First E2 set · start with plate 1 only, about 26 min. The full ABS project includes all 14 installed parts and three gauges, about 5 h 19 min. Earlier E set · print only the updated carrier, about 57 min.',
      '首次打印 E2 · 先只打第 1 盘，约 26 分钟。四盘 ABS 工程包含全部 14 个装机件及三个检具，共约 5 小时 19 分钟。已有旧 E 版 · 仅打印新版托架，约 57 分钟。'),
    t('Independent supports, calipers, ruler, collar driver, ABS and 73 mm of plain Ø1.75 mm PETG HF for all seven trial pins.','独立支架、卡尺、直尺、轴环扳手、ABS 和 73 mm 长的普通 Ø1.75 mm PETG HF 线材，供七根试装销使用。')
  ],
  tailwheel: [
    t('From E2 plate 4 take the lower tail clamp, cap, carrier, transverse key and two remaining clips. Locate B21 at the tail.',
      '从 E2 第 4 盘取出尾部下箍、上箍、托架、横向定位键和剩下两个滑扣。找到 B21 尾锥。'),
    t('D rows 3, 11, 15–16 · DU-BRO 957 kit with springs and hardware, extension, ES08MA II and double horn. Use the two remaining 7 mm stops and the 31 mm keeper. Only 416 available? Leave the arm screw at dry fit.',
      'D 版第 3、11、15–16 行 · DU-BRO 957 套件及弹簧和五金、延长线、ES08MA II 和双臂舵盘。取出剩余两根 7 mm 止销及一根 31 mm 挡销。若只有 416 胶，转向臂螺钉只试装。'),
    t('Nothing if you used E2 plate 4. For the previous E set, use the carrier-only file once.','已打印 E2 第 4 盘则无需再打。旧 E 版只需补打一次新版托架。'),
    t('Supports, ruler, calipers and the drivers that match your 957 kit.','支架、直尺、卡尺和适合 957 套件的螺丝刀。')
  ],
  gimbal: [
    t('B42 receiver, B43 cartridge, B44 fork, B45 rear drum and B47 retainer. These are D41–44 and D46. Save B46 for the camera stage.',
      'B42 固定座、B43 可拆底座、B44 叉架、B45 后转筒、B47 压盖，对应 D41–44 和 D46。B46 前罩留到双摄安装。'),
    t('Two GB2208 motors, BaseCam Tiny+, 626ZZ bearing and idler hardware. Lay out eight M3×10 screws with sleeves, eight M2×10, four M2×5 and four M2×4. Separate the pins, nuts and washers by step.',
      '两个 GB2208 电机、BaseCam Tiny+、626ZZ 轴承和支撑件。分开放好八颗 M3×10 及套筒、八颗 M2×10、四颗 M2×5 和四颗 M2×4。按步骤分配销、螺母与垫圈。'),
    none, t('Small drivers, 8 mm wrench, tweezers, calipers and a pin adhesive verified on the printed material.','小螺丝刀、8 mm 扳手、镊子、卡尺及已在打印材料上验证的定位销用胶。')
  ],
  cameras: [
    t('B48–50 RGB frame and keepers, B51–52 thermal adapter and bezel, B46 front cowl. Bring the drum and cartridge from chapter 7.',
      'B48–50 可见光框和压条、B51–52 热成像转接座和前框、B46 前罩。取出第 7 章装好的转筒与底座。'),
    t('IMX678, Tiny1-C, IMU and cables. Separate 17 M2×8 screws, two M2×6, six hex nuts, seven square nuts, seven metal washers and two insulating washers. Reuse the dock screws from G1.',
      'IMX678、Tiny1-C、IMU 及线缆。分开放好 17 颗 M2×8、两颗 M2×6、六颗六角螺母、七颗方螺母、七片金属垫圈和两片绝缘垫圈。沿用 G1 对接螺钉。'),
    none, t('Small drivers, tweezers and a clean surface for the lenses.','小螺丝刀、镊子和清洁的镜头工作面。')
  ],
  electronics: [
    t('Use the assembled airframe and camera head on separate supports. Keep the E2 steering servo unplugged.',
      '用独立支架固定机体和双摄组件。E2 转向舵机保持断电。'),
    t('Transmitter, receiver, motor controllers, seven flight servos, regulated 12 V gimbal supply, camera interfaces and USB host.',
      '遥控器、接收机、电调、七个飞控舵机、云台 12 V 稳压供电、相机接口及 USB 主机。'),
    none, t('Multimeter, current-limited bench supply, test leads and setup computer.','万用表、限流台式电源、测试线及调试电脑。')
  ],
  checks: [
    t('Bring the assembled airframe, camera head and E2 parts. Keep the wheels clear of the bench.',
      '备齐已组装的机体、双摄组件和 E2 零件。保持机轮离开台面。'),
    t('Include the unplugged battery, payload, hardware and detached propellers in your mass record.',
      '称重时计入已断电的电池、载荷、五金和已拆下的螺旋桨。'),
    none, t('Scale, independent balance supports, ruler and a record of measured weights.','秤、独立重心支架、直尺及实测重量记录。')
  ]
};


// Active bench time ranges are editorial estimates. Printer cycles and curing are separate.
export const stepKit = {
  p2:[5,10,t('Independent supports, flat board and parts trays.','独立支架、平板和零件托盘。')],
  a1:[15,30,t('B plates 1–20, labels and the original project part names.','B 版第 1–20 盘、标签及原工程零件名称。')],
  a2:[20,40,t('B01 nose, B05 payload bay, B08–09 hatches, tail joint, M3 inserts up to 6 mm tall and matching countersunk screws.','B01 机头、B05 载荷舱、B08–09 检修盖、尾部接头、高度不超过 6 mm 的 M3 热熔螺母及配套沉头螺钉。')],
  p1:[10,15,t('One 00 gauge, both motors and calipers. Use mount project plate 1 if the gauge is missing.','一个 00 号检具、两台电机和卡尺。缺检具时用电机座专用工程第 1 盘。')],
  a3:[15,30,t('D35 right, D36 left, two motors, eight matched screws and B10–13 wing roots. The D dimensions below only apply to round-hole mounts.','D35 右座、D36 左座、两台电机、八颗配套螺钉和 B10–13 翼根。以下 D 版尺寸只适用于圆孔座。')],
  a4:[35,60,t('B10–19 panels, front and rear spars, both inner spars and wing leads.','B10–19 翼板、前后主梁、两根内翼梁和机翼线缆。')],
  a5:[20,40,t('B29–32 control surfaces, two Ø4 × 600 mm rods and two Ø4 × 400 mm rods.','B29–32 舵面、两根 Ø4 × 600 mm 杆及两根 Ø4 × 400 mm 杆。')],
  a6:[25,45,t('B02–04, B42 receiver (D41), B20 tail boom, clamps and tested joint adhesive.','B02–04、B42 固定座（D41）、B20 尾梁、夹具和经验证的接头胶。')],
  a7:[30,50,t('B20–28, B33–34, four rods, tail bolts and assembled wings.','B20–28、B33–34、四根杆、尾段螺钉和已装好的机翼。')],
  a9:[40,75,t('Battery, control and power modules, two speed controllers, GPS, receiver, video transmitter and leads.','电池、飞控和电源模块、两个电调、GPS、接收机、图传发射机及线束。')],
  a8:[20,35,t('B01, B05–09, B37–40, countersunk screws and 16 M3 screws for the four wing covers.','B01、B05–09、B37–40、沉头螺钉及四块翼舱盖用的 16 颗 M3 螺钉。')],
  d1:[10,15,t('E2 plate 1 · three gauges and one clip. Bring one Ø4 mm axle, the 957 bracket and Ø1.75 mm filament.','E2 第 1 盘 · 三个检具、一个滑扣。取一根 Ø4 mm 轮轴、957 支架和 Ø1.75 mm 线材。')],
  d2:[10,20,t('Keep the first clip. Plates 2, 3 and 4 take about 1 h 19 min, 1 h 23 min and 2 h 12 min respectively.','保留首盘滑扣。第 2、3、4 盘的打印时间分别约为 1 小时 19 分钟、1 小时 23 分钟、2 小时 12 分钟。')],
  d3:[15,25,t('Two frames, front and rear caps, four clips and four 7 mm stops. Reserve two clips and two stops for the tail.','两个主架、前后上箍、四个滑扣和四根 7 mm 止销。另留两个滑扣及两根止销给尾轮。')],
  d4:[10,20,t('Per side · one 50 mm axle, two collars with four screws, two washers and one 80 mm wheel.','每侧用一根 50 mm 钢销、两个轴环及四颗螺钉、两片垫圈和一个 80 mm 主轮。')],
  d5:[10,20,t('B21, lower clamp, E2 carrier, key and 957 bracket with kit bolts and nuts.','B21、下箍、E2 托架、定位键、957 支架及套件配套螺钉和螺母。')],
  d6:[15,30,t('ES08MA II, cable, double horn, two springs, 31 mm keeper, top cap, two clips and two 7 mm stops.','ES08MA II、线缆、双臂舵盘、两根弹簧、31 mm 挡销、上箍、两个滑扣和两根 7 mm 止销。')],
  g1:[15,25,t('B42–43 (D41–42), four M2 square nuts, two Ø3 × 8 mm dowels, four M2×10 screws and four metal washers.','B42–43（D41–42）、四颗 M2 方螺母、两根 Ø3 × 8 mm 销、四颗 M2×10 和四片金属垫圈。')],
  g2:[20,35,t('B43–44, one GB2208, Tiny+, four M3×10 with 5 mm sleeves, four M2×10, two M2×5 with insulating washers and the Ø3 × 6 mm stop.','B43–44、一个 GB2208、Tiny+、四颗 M3×10 及 5 mm 套筒、四颗 M2×10、两颗 M2×5 及绝缘垫圈、Ø3 × 6 mm 限位销。')],
  g3:[25,40,t('B44–45 and B47, second GB2208, 626ZZ, two M2×5, four M2×4, four M3×10 with 5 mm sleeves and Ø2 × 6 mm stop.','B44–45、B47、第二个 GB2208、626ZZ、两颗 M2×5、四颗 M2×4、四颗 M3×10 及 5 mm 套筒、Ø2 × 6 mm 限位销。')],
  g4:[10,20,t('Ø6 × 12 mm shoulder screw, 6×9×1 shim, 6×8×4 spacer and new M5 nylon locknut. Use the bearing already in the drum.','Ø6 × 12 mm 肩螺钉、6×9×1 垫片、6×8×4 隔套和新 M5 尼龙防松螺母。轴承已在转筒内。')],
  g5:[15,25,t('B48–50, IMX678, USB cable, eight M2×8, four hex nuts, four square nuts and four metal washers.','B48–50、IMX678、USB 线、八颗 M2×8、四颗六角螺母、四颗方螺母和四片金属垫圈。')],
  g6:[10,20,t('B51–52, Tiny1-C, adapter lead, five M2×8, two hex nuts, three square nuts and three metal washers.','B51–52、Tiny1-C、转接线、五颗 M2×8、两颗六角螺母、三颗方螺母和三片金属垫圈。')],
  g7:[10,20,t('External IMU, I²C lead, two M2×6 and two insulating washers.','外置 IMU、I²C 线、两颗 M2×6 和两片绝缘垫圈。')],
  g8:[10,20,t('B46 cowl, four M2×8 and the four docking screws and washers from G1.','B46 前罩、四颗 M2×8 及 G1 的四套对接螺钉和垫圈。')],
  f1:[10,20,t('Secured aircraft, multimeter, motor controllers and propeller-free motors. Only proceed after the mounting checks pass.','固定好的机体、万用表、电调及已拆桨电机。电机座检查合格后才能进行。')],
  f2:[10,20,t('Transmitter, receiver and seven flight servos. Leave steering disconnected.','遥控器、接收机和七个飞控舵机。保持转向舵机断电。')],
  f3:[15,30,t('Current-limited 12 V rail, USB host, camera cables, controller and IMU.','12 V 限流电源、USB 主机、相机线缆、控制器和 IMU。')],
  f4:[10,20,t('Scale, supports, battery and detached equipment.','秤、支架、电池和已拆下的设备。')],
  d7:[5,10,t('Measured masses, E2 dimension drawing and ruler.','实测重量、E2 尺寸图和直尺。')],
  f5:[5,10,t('Independent supports and good light to inspect all six clips and the servo keeper.','独立支架和充足照明，用于检查六个滑扣及舵机挡销。')]
};
export const timeFor = steps => {
  const totals = [0,1].map(i=>steps.reduce((sum,s)=>sum+stepKit[s.id][i],0));
  return totals.join('–')+t(' min',' 分钟');
};
export const timingNote = t('Estimated hands-on time excludes printing and adhesive curing.','预估动手时间不含打印和胶水固化时间。');
export const materialAnswer = stage => categories.map((name,i)=>name+' · '+materials[stage.id][i]).join('\n\n');
