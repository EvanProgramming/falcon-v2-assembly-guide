import {zh, refUrl} from './locale.js';
import {stageText, taskText} from './zh-stages.js';

// IDs stay aligned with the full reference so either view can update the same checklist.
const task = (id, title, action, drawing, question, words, ...notes) => ({
  id, title, action, drawing, question, words, notes
});

export const stages = [
  {
    id: 'prepare', label: 'Bench setup', title: 'Set up the bench',
    image: 'hero.png', caption: 'Falcon V2 · fixed wheels and dual-camera gimbal',
    kit: 'Calipers, drivers, a flat board, clamps and labelled parts trays.',
    check: 'Both propellers are off, the battery is disconnected and every paired part is labelled.',
    tasks: [
      task('p2', 'Disconnect power', 'Remove both propellers and unplug the flight battery. Lay out tools on a flat, clear bench.', 'stills/stance.png',
        'Which tools do I need?', 'prepare start begin bench tool safety unplug disconnect propeller equipment',
        'Gather calipers, hex and Phillips drivers, an 8 mm wrench, files, tweezers, clamps, masking tape, a multimeter and a scale.',
        'Separate carbon cutting from the electronics. Use appropriate dust extraction, eye protection and respiratory protection. Prepare adhesive samples before bonding any load-bearing parts.'),
      task('a1', 'Sort the parts by side', 'Face forward as the pilot would. Put source parts on the right and mirror parts on the left. Clear brims and supports.', 'stills/airframe-exploded.png',
        'Which side is the mirror part?', 'source mirror side pilot left right sort parts shells print pairing',
        'Sort shells 01–34, mounts 35–36, covers 37–40 and fixed receiver 41. Set aside 42–51 for the detachable gimbal. Gauge 00 stays on the bench.',
        'Pass a rod through every spar bore and hinge before closing any shell. Check both sets of bay covers, which are absent from the installed CAD model.'),
      task('a2', 'Fit the threaded inserts', 'Install the M3 inserts in the nose, tail, payload bay and hatches. Test every removable joint before using glue.', 'airframe/fig-a-spine.png',
        'Which joints stay removable?', 'insert bolt threaded removable hatch nose payload swappable screw M3',
        'Use M3 inserts up to 6 mm high in the larger holes. Fit them straight with a temperature-controlled iron. Let the plastic cool before testing each bolt.',
        'Keep the nose, tail joint, payload bay and hatches dry for servicing. The countersunk heads should sit flush with the skin.')
    ]
  },
  {
    id: 'motors', label: 'Motor mounts', title: 'Check both motor mounts',
    image: 'airframe/motor-fit.png', caption: 'Revised mount · dimensions in millimetres',
    kit: 'Fit gauge 00, mounts 35 and 36, calipers and motor-approved M3 screws.',
    check: 'Both motors turn freely by hand through their full axial play, first on the bench and then in the wings.',
    tasks: [
      task('p1', 'Try the gauge on both motors', 'With power disconnected, lay gauge 00 flat. All four holes must align. Never drive screws through the thin gauge.', 'airframe/motor-fit.png',
        'Will my motor fit?', 'pattern motor fit gauge clearance shaft ring bore projection holes 13mm clip 19mm 16mm 12.3',
        'Check for four M3 holes spaced 19 mm across both opposite pairs. A 16 mm pair fails. Measure the widest rotating part, including clips or protruding screws, around the Ø5 mm shaft.',
        'The design assumes up to Ø13 mm rotating diameter and 12.3 mm maximum projection from the seating face toward the wing. Stop if either limit is exceeded or the gap is uncertain.',
        'The 1.6 mm gauge is plate 1 of the mount kit. In the full Revision D project it shares plate 15 with the bay covers. Use dry PETG HF at 100% scale.'),
      task('a3', 'Dry-fit right 35 and left 36', 'Check screw length, head clearance and the two lugs in each wing root. Only bond the mounts after both assemblies pass.', 'airframe/petg-d.svg',
        'Which motor screws fit?', 'motor mount screw head pocket grip thread web winding nacelle 35 36 fastener lug 8.39',
        'Use four motor-approved M3 screws per motor. Grip is 8.39 mm and the rear pockets are Ø6.4 × 4.36 mm. Verify engagement and torque with the motor maker. Keep tips clear of windings.',
        'If a Ø13 mm ring reaches the screw heads, a Ø6 mm head touches it. Check for a maker-approved head up to Ø5 mm with adequate seating area. Check actual clearance under play and flex.',
        'Inspect every web between the Ø13.8 bore and round holes. Never drill out the slotted originals. Keep the motor space, bore and screws free of adhesive.',
        'Seat both lugs at the wing 1 / wing 2 joint. Test the adhesive on matching PETG and shell material first. Cure fully, then repeat the hand test. Keep the four covers removable with M3 screws.')
    ]
  },
  {
    id: 'wings', label: 'Wings', title: 'Build the wings',
    image: 'stills/wing.png', caption: 'Wing panels · build one side at a time',
    kit: 'Wing panels 1–5, front and rear spars, inner spars, hinge rods and tip supports.',
    check: 'The wings match tip to tip, the spars slide freely and each flap and aileron moves without binding.',
    tasks: [
      task('a4', 'Align the panels on the spars', 'Work from wing 1 to wing 5 on a flat board. Dry-fit both sides. Bond only the printed seams and keep the spar bores dry.', 'airframe/fig-a-spars.svg',
        'Where do the wing spars go?', 'wing spar front rear length tube shell rod inner carbon 1000 800',
        'The shared 10×8 mm front and 8×6 mm rear spars are each 1,000 mm long. Centre them through panels 1 and 2, with 500 mm per wing.',
        'Fit an 8×6 × 800 mm inner spar through panels 1–4 on each side. Route leads before closing inaccessible seams. Use tested medium CA on close-fitting shell seams. Check for twist while curing.'),
      task('a5', 'Hinge the flaps and ailerons', 'Slide the 4 mm hinge rods in from the roots. Fit the tip supports from panel 3 to panel 5. Keep glue out of the hinges.', 'stills/wing.png',
        'How do I fit the wing hinges?', 'aileron flap hinge tip support knuckle throw wing 600 400',
        'Use a 4 × 600 mm hinge rod per wing through the flap and aileron knuckles. Each tip uses a 4 × 400 mm support.',
        'Check for even gaps and at least ±30° of free mechanical travel. Set commanded throws separately to suit the control setup.')
    ]
  },
  {
    id: 'airframe', label: 'Fuselage & tail', title: 'Join the airframe',
    image: 'airframe/fig-a-spine.png', caption: 'Fuselage spine · the receiver replaces fuse4',
    kit: 'Fuselage shells, fixed receiver 41, tail surfaces, support rods, hinges, harness and covers.',
    check: 'The fin stands upright, the tail is square and the dock face, spar bores and hinges are clear.',
    tasks: [
      task('a6', 'Join the fuselage and receiver', 'Line up fuse1 → fuse2 → fuse3 → receiver 41 → tail1. Face the dock down and check nut access before bonding.', 'airframe/fig-a-dock.png',
        'Where does the receiver go?', 'receiver 41 17 fuse4 fuselage spine aft dock glue fuse3 tail1 fuse2',
        'The fixed PETG gimbal receiver replaces fuse4 between fuse3 and tail1. Dry-fit the head, four nut pockets, two dowel holes and cables before closing the spine.',
        'Use a proven adhesive for both PETG interfaces and tested medium CA for tight shell seams. Keep adhesive off the dock face. Hold the spine straight until cured.'),
      task('a7', 'Square the tail and fit the wings', 'Join the tail surfaces around the support rods. Fit the elevator and rudder hinges dry. Check alignment at the wing saddle.', 'airframe/fig-a-tail.svg',
        'Which rods go in the tail?', 'tail fin rudder elevator horizontal vertical stabilizer support hinge rod hstab vstab',
        'Use the 4 × 500 mm horizontal and 4 × 170 mm vertical supports. Bond the printed panel seams while keeping the rods dry.',
        'Fit the 3 × 500 mm elevator and 3 × 220 mm rudder hinge rods. Bolt the tail to the prepared inserts. Dry-fit the wings at fuse2 and check the fin and tailplane from behind.'),
      task('a9', 'Route the wiring before closing', 'Keep the battery unplugged. Run servo and motor leads clear of moving parts. Leave access to the gimbal connector.', 'airframe/fig-a-wiring.svg',
        'Where do I route the wiring?', 'wire wiring cable harness ESC power battery regulator servo signal GPS compass RX VTX controller placement',
        'Secure the battery in the belly bay and the controller on its tray. Fit the speed controllers in the wing bays. Run signals along the leading edges, away from spar bores.',
        'Fit the GPS and compass on the cockpit deck before closing the canopy. Run the tail servo leads forward and leave a path for the steering extension.',
        'Keep the regulated 12 V gimbal supply separate from camera and host USB power. Strain-relieve each lead and verify polarity with a meter.'),
      task('a8', 'Close the canopy and bays', 'Test access to the wiring, then bond the canopy. Screw down the nose, hatches, payload bay and four wing covers.', 'stills/tail.png',
        'Which covers are screwed down?', 'canopy covers wing bay hatch flap hatch M3 access screw magnet',
        'Trial-fit the canopy halves, then use tested medium CA at the canopy seams. Keep all service panels removable.',
        'Fit each wing and flap bay cover with four M3 screws. Keep the Ø12 wire opening clear. Check that no lead is pinched and all heads sit flush.')
    ]
  },
  {
    id: 'gear', label: 'Main wheels', title: 'Fit the main wheels',
    image: 'gear/main.png', caption: 'Two carbon V-frames · fixed main landing gear',
    kit: 'Carbon stock, tested structural epoxy, 80 mm wheels, uncut pins, washers and collars.',
    check: 'Let the structural epoxy cure fully. Both wheels must turn freely and the pins and frame joints must stay fixed.',
    tasks: [
      task('d1', 'Check the pattern and cut carbon', 'Print page 6 on A4 at 100%. Verify the 100 mm scale and 128 mm pad spacing. Cut matched left and right parts.', 'gear/profile.png',
        'What lengths do I cut?', 'cut lengths angle pattern print A4 paper carbon kit stock frame leg front rear blank size template',
        'Only the carbon stock needs cutting. Use the cut list and allow for saw loss. Front legs are 251.62 mm at 3.42° off square. Rear legs are 284.22 mm at 27.90°. Both ends of each leg are parallel.',
        'Measure along the tube axis between cut centres. Start with at least 252.11 mm front and 288.46 mm rear plus saw loss. Use dust extraction and protective equipment.'),
      task('d2', 'Build the two V-frames', 'Test the epoxy on scrap first. Bond the pads, legs, webs and crosspieces on the pattern. Align the axle bores after curing.', 'gear/main.png',
        'Can I use 416 instead of epoxy?', 'glue epoxy dp490 416 adhesive AB cyanoacrylate CA carbon gear bond frame pad crosspiece web',
        'Keep 416 off structural gear joints. LOCTITE 416 is rated for 0.15 mm gaps. The main pad gaps in CAD are 0.25–1.64 mm. Evaluate toughened two-part epoxy such as DP490 on the actual materials and gaps.',
        'Bond each leg to its inner upper pad. Fit a 36 mm web on each side at the foot, grain down the leg, and add the 24 mm crosspieces with grain fore and aft.',
        'Cure per the adhesive maker. Hold the sides at 10.5° outward splay and bore the assembled carbon cheeks to Ø8.4 mm on the common axle axis.'),
      task('d3', 'Bond to the fixed fuselage', 'Put the front pads on fuse2 and the rear pads on fuse3. Hold 128 mm centre spacing and 10.5° outward splay.', 'gear/mount.png',
        'Where do the four pads attach?', 'fuse2 fuse3 gear pad spacing mount gap frame fuselage 128 splay',
        'Place front pads at Y −25 mm on fuse2 and rear pads at Y +103 mm on fuse3. The 36 mm dimension runs fore and aft. Keep the payload bay and hatches clear. Do not drill the fuselage.',
        'Measure actual gaps and test representative bonds and skin strength. Keep a fixture in place until full cure. Stop if the printed shell peels or flexes excessively.'),
      task('d4', 'Install the axle and wheels', 'Bond the beam, liners and embedded pin ends. Keep the exposed axles dry. Fit washer → wheel → washer → collar.', 'gear/axle.png',
        'How far do the steel pins go in?', 'axle steel pin dowel liner wheel washer collar grip length free play end float crossbeam 19 31',
        'Centre the 264 mm beam through both frames and bond it to the carbon cheeks. Bond a 24 mm liner flush at each end. Bond 19 mm of each uncut Ø4 × 50 mm pin inside its liner. Leave 31 mm exposed and clean.',
        'Fit an M4 washer, an 80 mm EVA wheel, a second washer and a 4.1 mm bore collar. Aim for about 0.4 mm total end float. Verify the actual hub width. Both grub screws must engage the full shaft.')
    ]
  },
  {
    id: 'tailwheel', label: 'Tailwheel', title: 'Connect the tailwheel',
    image: 'gear/tail.png', caption: 'Tailwheel mount · under tail2',
    kit: 'Carbon strips and posts, DU-BRO 957, ES08MA II servo, double horn, extension and two springs.',
    check: 'With the propellers off, a right turn command steers the nose right. Steering returns to centre without binding.',
    tasks: [
      task('d5', 'Build the tail support', 'Trial-fit the actual bracket and nuts first. Bond the lower strips together and both ends of all four posts. Bond the upper strip to tail2.', 'gear/tail.png',
        'Where do the tail posts go?', 'tail post strip bracket hole 106 upper lower laminate gap mount tail2',
        'Centre the 106 mm upper strip beneath tail2. Place pairs of 36 mm posts at 5 and 71 mm from the front, X ±5 mm. Align the fronts of both 76 mm lower strips with the top strip.',
        'Use the real 957 bracket to mark holes in carbon only. Check captive hardware access before closing. The upper strip contacts the shell over the central 12 mm. Test the 0.32–1.71 mm modelled gap range against the real print.'),
      task('d6', 'Fit the bracket, servo and springs', 'Bolt on the DU-BRO 957. Centre the steering servo and connect both springs with equal light tension. Check travel before fixing the servo.', 'gear/steering.png',
        'How do I connect the steering springs?', 'tailwheel tail wheel steering spring horn rudder servo ES08MA DU-BRO dubro 957 bracket direction centre tension threadlocker',
        'Follow the 957 kit sheet for the bracket, fork, wheel and steering arm set screw. Keep epoxy clear of all pivots and hardware.',
        'Trial-fit the ES08MA II under the top strip with its output about 85 mm from the front. Connect the stock double horn to the steering arm with both kit springs. Use a factory extension sized to the route.',
        'Direct servo steering is a prototype modification. Prove case adhesion, servo load, direction, current and full travel before bonding the fixed case surface. Keep seams and shaft free, then retest after cure.')
    ]
  },
  {
    id: 'gimbal', label: 'Gimbal', title: 'Assemble the gimbal',
    image: 'gimbal/01_populated_head.png', caption: 'Light-frame M2 · completed camera head',
    kit: 'Fixed receiver, cartridge, fork, drum, two GB2208 motors, controller, 626ZZ bearing and idler hardware.',
    check: 'The cartridge detaches, both stop pins engage and the drum turns by hand without rubbing or rattling.',
    tasks: [
      task('g1', 'Fit the removable cartridge', 'Seat the square nuts in the receiver. Bond the dowels into the cartridge only. Test the dock from below, then remove the head to work on it.', 'gimbal/03_receiver_and_dock.png',
        'How does the gimbal dock?', 'gimbal dock dowel receiver cartridge cassette removable square nut screws alignment release',
        'Seat four thin M2 square nuts flat in receiver 41. Bond the two Ø3 × 8 mm registration dowels only into the cartridge. Leave the receiver holes dry.',
        'Insert the cartridge from below, dowels first. Fit four M2×10 screws with metal washers. Check it sits flat without play and can be removed without forcing the plastic.'),
      task('g2', 'Install the yaw motor and fork', 'Mount the controller and yaw motor on the cartridge. Bolt the fork to the motor bell. Fit the yaw stop pin.', 'gimbal/04_yaw_drive.png',
        'Which screws hold the yaw motor?', 'gimbal yaw GB2208 screws fastener motor bell rotor stator fork cartridge controller BaseCam stop pin',
        'Use four M3×10 screws and four 5 mm metal sleeves on the yaw stator. The fork attaches to the yaw bell with four M2×10 screws. Confirm the motor allows the nominal 2 mm thread insertion before tightening.',
        'Secure the BaseCam Tiny+ controller with two M2×5 screws and insulating washers on clear pads. Keep the board free of metal contact.',
        'Bond the Ø3 × 6 mm yaw stop pin into the cartridge. It projects 3.4 mm below the local Z = −3.2 face. Check that it stops yaw without fouling the fork.'),
      task('g3', 'Fit the pitch motor and drum', 'Seat the bearing and retainer, fit the pitch stop in the fork and attach the motor. Check that no screw reaches a winding.', 'gimbal/05_pitch_motor_and_drum.png',
        'How do I fit the pitch motor?', 'pitch motor screw bell rotor stator GB2208 drum retainer 626ZZ bearing stop pin 2.7',
        'Seat the 626ZZ in the Ø19.10 mm drum seat. Put the relieved retainer face toward the bearing. Fit two M2×5 screws with heads up to Ø3.6 × 1.3 mm. Verify free rotation.',
        'Retain the Ø2 × 6 mm pitch stop pin in the fork, projecting 2.7 mm inboard from the local X = 65 face.',
        'Attach the drum to the pitch bell with four M2×4 screws, about 1.8 mm nominal insertion. From outside the left cheek fit four 5 mm sleeves and four M3×10 screws to the pitch stator. Confirm both depths with the motor supplier.'),
      task('g4', 'Assemble the idler stack', 'From inside, fit shoulder screw → shim → bearing inner race → spacer → fork → locknut. Turn the drum by hand.', 'gimbal/06_pitch_idler_stack.png',
        'What order do the idler parts go in?', 'idler stack order shoulder screw spacer shim bearing race M5 locknut pitch preload pin bind',
        'Start inside the drum with the Ø6 × 12 mm shoulder screw. Add the 6×9×1 mm shim, the 626ZZ inner race and the 6×8×4 mm spacer, then pass through the right fork cheek.',
        'Seat a new M5 nylon locknut on the outside. Avoid preloading the bearing or touching its shields. Stop for binding, roughness or end play.')
    ]
  },
  {
    id: 'cameras', label: 'Cameras', title: 'Install both cameras',
    image: 'gimbal/02_aircraft_mount.png', caption: 'Dual-camera head · installed under the receiver',
    kit: 'IMX678 camera, Tiny1-C camera, frames, keepers, bezel, external IMU, cables and cowl.',
    check: 'Both lenses are clear and no lead pulls tight through the full unpowered yaw and pitch sweep.',
    tasks: [
      task('g5', 'Fit the visible camera', 'Seat the IMX678 in its frame. Slide in both keepers and bolt the sled to the drum. Leave slack in the cable.', 'gimbal/07_rgb_camera.png',
        'How does the RGB camera attach?', 'visible RGB IMX678 HBVCAM camera keeper sled frame ribbon lens',
        'Fit the board without bending it. Secure each side keeper with two M2×8 screws from the front into M2 hex nuts.',
        'Attach the sled to the drum with four M2×8 screws, metal washers under the heads and thin square nuts in their pockets. Route the cable through the side port without trapping it.'),
      task('g6', 'Fit the thermal camera', 'Seat the Tiny1-C lens forward. Fit the open bezel, then bolt the adapter to the drum. Keep the wire clear of the stop.', 'gimbal/08_thermal_camera.png',
        'How does the thermal camera attach?', 'thermal Tiny1C Tiny1-C infrared lens bezel adapter flange camera screw',
        'Seat two M2 hex nuts in the diagonal adapter pockets. Locate the Tiny1-C without touching the lens window. Hold the open bezel with two diagonal M2×8 screws.',
        'Bolt the adapter foot to the drum with three M2×8 screws, metal washers and thin square nuts. Keep the lead clear of the pitch stop.'),
      task('g7', 'Route the sensor leads', 'Mount the motion sensor on the moving drum. Pass its lead and the pitch cable through the side port. Leave a loose loop at the cartridge.', 'gimbal/09_loom_and_imu.png',
        'Where does the IMU go?', 'IMU motion sensor I2C cable loop loom drum route wire lead gimbal power',
        'Mount the external I²C IMU to the moving rear drum with two M2×6 screws and insulating washers on clear PCB pads.',
        'Route the IMU and pitch leads through the drum side port and fork guide. Leave slack at the yaw cartridge. Keep wires clear of both stops, lenses, bearing shields and idler.'),
      task('g8', 'Close and dock the head', 'Fit the cowl, move both axes by hand and dock from below. Recheck the stops and cables before applying power.', 'gimbal/02_aircraft_mount.png',
        'What if the gimbal rubs?', 'cowl gimbal rubbing clearance jam bind sweep collision stop interference spacing',
        'Secure the cowl with four M2×8 screws. Move both axes by hand through their designed range. Stop if the camera housing contacts the fork, wires snag or the bearing binds.',
        'The model leaves 0.69 mm to the fork and 1.30 mm to the pitch stop. Check real clearances with all connectors fitted. Dock again using the G1 hardware before the powered bench test.')
    ]
  },
  {
    id: 'electronics', label: 'Electronics', title: 'Test the electronics',
    image: 'airframe/fig-a-wiring.svg', caption: 'Component positions and harness routes',
    kit: 'Multimeter, current-limited supply, receiver, transmitter and both camera feeds.',
    check: 'Stop for wrong polarity, unexpected motion, rising current, rapid heating, rough movement or lost video.',
    tasks: [
      task('f1', 'Verify power and motor direction', 'Keep propellers off. Check polarity and lead clearance before power. Verify motor direction as viewed from behind.', 'airframe/fig-a-wiring.svg',
        'Which way should the motors turn?', 'direction rotation clockwise prop motor spin left right power polarity voltage',
        'With propellers removed, viewed from behind, the left motor turns counter-clockwise and the right turns clockwise. Disconnect power before adjustments.',
        'Verify the separate regulated 12 V gimbal rail with a meter. Keep camera and USB power separate. Recheck the motor hardware after the bench test.'),
      task('f2', 'Check controls and steering', 'Move one control at a time. Elevators move together and ailerons move opposite ways. Check that the tailwheel centres.', 'gear/steering.png',
        'How should the controls move?', 'control elevator aileron flap rudder servo steering throw travel binding direction',
        'With props off, check the two elevator servos, two aileron servos, two flap servos and rudder. Check for at least ±30° of free mechanical movement without forcing any linkage.',
        'A right command should steer the nose right. Verify centring, current draw and spring clearance at full steering travel.'),
      task('f3', 'Power the gimbal separately', 'Use a current-limited 12 V supply for the controller. Check both video feeds and the sensor while moving each axis slowly.', 'gimbal/09_loom_and_imu.png',
        'How do I power the gimbal?', 'gimbal controller BaseCam power voltage supply 12V rail USB video stream camera current heat bench IMU',
        'After the unpowered sweep, verify polarity. Feed the controller from a regulated, current-limited 12 V source. Keep the camera and host USB supplies separate. Never feed the cameras from the controller rail.',
        'Start both streams, move one axis slowly and monitor current, temperature and IMU detection. Stop for vibration, cable pull, quick heating or lost video.')
    ]
  },
  {
    id: 'checks', label: 'Ground checks', title: 'Check the aircraft on the ground',
    image: 'gear/profile.png', caption: 'Ground stance · loaded aircraft on level ground',
    kit: 'Scale, balance supports, a clear test area and a representative patch of short grass or firm dirt.',
    check: 'This is a prototype. Completing the checklist does not establish flight readiness. Resolve every failed check before proceeding.',
    tasks: [
      task('f4', 'Weigh and balance the aircraft', 'Use the actual installed equipment. Check balance against the mark under the wing and record the measured mass.', 'stills/stance.png',
        'Where should the aircraft balance?', 'centre center gravity CG mass balance limit weight scale battery',
        'Check the complete flight configuration against the 6,900 g project ceiling. Include all hardware, battery and propeller mass. Disconnect power before fitting or removing any hardware.',
        'The project calls for the measured centre of gravity within ±10 mm of the wing mark. Confirm the aircraft on the scale and remove both propellers for push tests.'),
      task('d7', 'Check the stance and structure', 'Verify clearance under the gimbal and both camera views. Prove the gear, bonded pads and axle retention under representative loads.', 'gear/installed.png',
        'How much ground clearance is there?', 'ground clearance stance pitch camera field obstruction pad landing gear load strength deflection tail',
        'The model rests 9.79° nose-up. With 12 mm of tyre deflection it predicts 33.6 mm below the gimbal. Measure the real loaded clearance and check both camera views.',
        'Use a restrained setup for the shell, pads, wheels and gear, including rearward and single-wheel loads. Stop for cracks, whitening, loose pins or any movement. A static stance alone cannot establish impact strength.'),
      task('f5', 'Push-test on the runway', 'Remove both propellers. Push on a smooth surface first, then short grass or firm dirt. Stop for wheel drag, steering bind or nose-over.', 'gear/profile.png',
        'What should I check before taxiing?', 'taxi roll push grass dirt runway takeoff flight safe ready test vibration thrust heat strength',
        'Reinspect the pad bonds, legs, posts and wheel collars after each push test. Stop for tyre sink, snagging, a forward pitch or any shift in a mount.',
        'Before powered trials, validate retention under expected thrust, torque, heat and vibration in a suitable restrained setup. Inspect for PETG creep, rubbing and loose screws. No flight approval follows from this guide.')
    ]
  }
];

if (zh) {
  for (const s of stages) {
    [s.label, s.title, s.caption, s.kit, s.check] = stageText[s.id];
    for (const t of s.tasks) {
      [t.title, t.action, t.question, ...t.notes] = taskText[t.id];
    }
  }
}

export const tasks = stages.flatMap(s => s.tasks);
export const progressKey = 'falcon-v2-rev-d-progress-v1';
export function readProgress() {
  try {
    const ids = JSON.parse(localStorage.getItem(progressKey) || '[]');
    return new Set(tasks.filter(t => Array.isArray(ids) && ids.includes(t.id)).map(t => t.id));
  } catch { return new Set(); }
}
export function referenceLink(id) {
  return refUrl + '#' + (id === 'p1' ? 'motor-check' : id === 'p2' ? 'kit' : 'step-' + id);
}
