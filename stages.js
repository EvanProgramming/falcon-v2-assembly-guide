import {zh, refUrl} from './locale.js?rev=e4b';
import {stageText, taskText} from './zh-stages.js?rev=e4b';

// Step IDs match the technical reference and shared links.
const task = (id, title, action, drawing, question, words, ...notes) => ({
  id, title, action, drawing, question, words, notes
});

export const stages = [
  {
    id: 'prepare', label: 'Getting started', title: 'Prepare the parts and tools',
    image: 'e4/plane.png', caption: 'Falcon V2 · fixed wheels and dual-camera gimbal',
    kit: 'Calipers, drivers, a flat board, clamps and labelled parts trays.',
    check: 'Both propellers are off, the battery is disconnected and every paired part is labelled.',
    tasks: [
      task('p2', 'Disconnect power', 'Remove both propellers and unplug the flight battery. Lay out tools on a flat, clear bench.', 'e4/plane.png',
        'Which tools do I need?', 'prepare start begin bench tool safety unplug disconnect propeller equipment',
        'Gather calipers, hex and Phillips drivers, an 8 mm wrench, files, tweezers, clamps, masking tape, a multimeter and a scale.',
        'Keep the landing gear carbon stock intact. Wing and tail spars are separate airframe parts. Check finished lengths before assembly. Test shell adhesives on scrap.'),
      task('a1', 'Sort the parts by side', 'Face forward as the pilot would. Put source parts on the right and mirror parts on the left. Clear brims and supports.', 'stills/airframe-exploded.png',
        'Which side is the mirror part?', 'source mirror side pilot left right sort parts shells print pairing',
        'Read the B numbers printed in your P1S 65C r2 project. Keep B01–34 and B37–40 together. Put B35–36 in the motor tray for inspection. Leave the old retract cradle B41 out. B42–52 match D41–51 in the reference.',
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
      task('a3', 'Identify the mount before fitting', 'If your original B mounts have slots, pause here. The gauge alone cannot validate them. For the round-hole D mounts, dry-fit D35 on the right and D36 on the left.', 'airframe/petg-d.svg',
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
    kit: 'Fuselage shells, fixed receiver B42 (D41), tail surfaces, support rods, hinges, harness and covers.',
    check: 'The fin stands upright, the tail is square and the dock face, spar bores and hinges are clear.',
    tasks: [
      task('a6', 'Join the fuselage and receiver', 'Line up fuse1 → fuse2 → fuse3 → B42 (D41) → tail1. Face the dock down and check nut access before bonding.', 'airframe/fig-a-dock.png',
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
    id: "gear",
    label: "Main wheels",
    title: "Fit the two main frames",
    caption: "The crossbar identifies the rear frame.",
    kit: "Lay out the two main frames, caps, sleeves, clips and wheel hardware.",
    check: "Both wheels turn freely. All four sleeves stay centred and both hooks on each clip are open.",
    image: "e4/mains.png",
    tasks: [
      task("d1",
        "Sort the printed parts",
        "Set the six practice pieces from plate 1 aside. Lay out the 27 installed prints.",
        "e4/mains.png",
        "What goes on the aircraft?",
        "print parts carbon cut shopping plates",
        "Keep the B shells, skip the old B41 retract cradle and retain the B42 gimbal receiver. Leave landing gear carbon intact.",
        "Plate 2 has two caps, six sleeves and six short clips. Plate 3 has the tail parts. Plates 4 and 5 are the front and rear frames.",
        "The front frame slopes aft by 14°. The rear slopes forward by 5° and has a crossbar. Pair the narrower cap with the front. Keep the full-width edge of each cap on the same side as its printed frame face.",
        "Use the D shopping list. From the 957 kit take only the two loose springs. Use the existing steering servo, horn and extension."),
      task("d2",
        "Learn the clip motion",
        "Try the two short clips on the sample clamp and the sample pin, one on each.",
        "e4/fork.png",
        "Do the locks need 416?",
        "glue pin retention lock adhesive 416",
        "Keep the E4 joints dry. Do not use 416 or threadlocker on the printed clips, pivot or wheel.",
        "Face the two flat handle edges together. Both rectangular slots must line up. The colours identify parts in the drawings.",
        "Slide the gold C-sleeve lengthwise over both lips. Centre the slot. Never pry its arms open.",
        "Pass the short orange fork through the top, both jaws and the bottom. The two legs flex inward. Do not hammer, drill, glue or trim the hooks.",
        "Both hooks must spring fully apart beyond the bottom face. Pull gently on the head and push the sleeve both ways. Stop if either hook stays folded, whitens, cracks or slips. Do not reuse a removed fork."),
      task("d3",
        "Position both clamps",
        "Measure aft from the fuse1 / fuse2 seam to the clamp centres, 18.9 mm front and 94.7 mm rear.",
        "e4/mount.png",
        "Where do I attach the frames?",
        "attach frame clamp install seam",
        "From the fuse1 / fuse2 seam measure aft along the side to each joint centre, 18.9 mm front and 94.7 mm rear. Bring each frame from below and cap from above. Align the shell contour without forcing it. Fit four sleeves and four short forks as shown in D2. Stop for any twist, sliding, shell dent or trapped wire.",
        "Both hooks must spring fully apart beyond the bottom face. Pull gently on the head and push the sleeve both ways. Stop if either hook stays folded, whitens, cracks or slips. Do not reuse a removed fork."),
      task("d4",
        "Stack the main wheels",
        "Fit one side at a time, reading the drawing from the aircraft centre out.",
        "e4/axle-out.png",
        "Which eye goes first?",
        "axle shaft wheel washer collar",
        "From the centre outwards fit inner collar → rear eye → front eye → washer → wheel → washer → outer collar. The drawing spreads parts apart for clarity. Use the full 50 mm shaft.",
        "The envelope assumes a 22 mm hub and 5.5 mm collars. Check the real stack. Both screws in each collar must land fully on steel. With the aircraft supported independently, check for free wheel rotation and no axle migration. Stop for any binding or incomplete engagement.")
    ]
  },
  {
    id: "tailwheel",
    label: "Tailwheel",
    title: "Assemble the steerable tailwheel",
    caption: "Fit the pivot and wheel before the servo.",
    kit: "Use the printed steering module with the two 957 springs.",
    check: "Check both pin clips, the cuff clip, the servo clip and both clamp clips. The wheel should point straight at neutral.",
    image: "e4/rear.png",
    tasks: [
      task("d5",
        "Secure the pivot and wheel",
        "Fit both round pins before the servo. Each uses one short clip.",
        "e4/pivot-open.png",
        "How do the pins lock?",
        "pivot pin tailwheel steering lock fork wheel roller",
        "Do this before fitting the servo. Hold the steering fork under the carrier. Its legs slope toward the tail. Align both round holes. Slide a round pin upright into the gap from the rear, head up, then lower it through both holes.",
        "Turn the pin until its window faces aft. Between the legs, push one short clip from the rear toward the nose. Inspect both hooks on the forward side. The fork must turn freely without catching the clip.",
        "Bring the printed wheel up between the legs. Align the hub with both eyes. Slide the other round pin through from the aircraft right. Leave the metal main axles with the main gear.",
        "On the left, turn the window aft and push the other short clip forward. Check both hooks, then gently pull each pin head and spin the unloaded wheel. Stop for drag, spreading, whitening or a pin that backs out."),
      task("d6",
        "Attach the carrier and servo",
        "Fit the carrier to the cuff on the bench. Use the printed steering fork and both 957 springs.",
        "e4/steer.png",
        "How do I fit the steering servo?",
        "servo horn steering spring 957 installation",
        "The steering arm is part of the fork. The 957 steering screw and bracket stay with the unused wheel unit.",
        "Slide the carrier tongue forward into the lower cuff until its shoulder seats. From the right, pass the 24.13 mm fork across the cuff, tongue and opposite wall. Confirm both hooks open on the left.",
        "Leave the horn off. Slide the case in from the left, output down and toward the nose. Seat both tabs and keep the lead clear of the front guide.",
        "Slide the longest clip forward through both side guides. Both hooks must open beyond the front guide. Stop if the case moves or a wire is trapped.",
        "At known neutral, fit the original double horn crosswise with its own screw. Match each spring to the horn and fork on the same side. Orange lines show spans only. Check hook seating, equal tension and free movement. Do not force the servo or stretch springs to fit.",
        "Centre the cuff 16 mm behind the tail1 / tail2 seam. The carrier follows the belly aft. Add the cap, two sleeves and two fresh short clips. Stop for gaps, rocking or shell distortion. Leave the lead disconnected.",
        "Both pin heads, both cross clips and all clamp hooks must be visible and retained. Confirm the wheel trails the pivot and points straight at neutral. Verify spring reach against the actual parts before proceeding.")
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
        'Seat four thin M2 square nuts flat in receiver B42 (D41). Bond the two Ø3 × 8 mm registration dowels only into the cartridge. Leave the receiver holes dry.',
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
      task("f2",
        "Check the flight controls",
        "Keep the tailwheel servo disconnected. Check the flight controls separately with propellers removed.",
        "airframe/fig-a-wiring.svg",
        "How should the controls move?",
        "control elevator aileron flap rudder steering throw travel binding direction",
        "With the airframe secured independently, check the seven flight controls separately. Elevators and flaps move in pairs, ailerons in opposite directions. Check the rudder.",
        "Verify at least ±30° of free mechanical travel without forcing any linkage. Keep the E4 steering servo unplugged."),
      task('f3', 'Power the gimbal separately', 'Use a current-limited 12 V supply for the controller. Check both video feeds and the sensor while moving each axis slowly.', 'gimbal/09_loom_and_imu.png',
        'How do I power the gimbal?', 'gimbal controller BaseCam power voltage supply 12V rail USB video stream camera current heat bench IMU',
        'After the unpowered sweep, verify polarity. Feed the controller from a regulated, current-limited 12 V source. Keep the camera and host USB supplies separate. Never feed the cameras from the controller rail.',
        'Start both streams, move one axis slowly and monitor current, temperature and IMU detection. Stop for vibration, cable pull, quick heating or lost video.')
    ]
  },
  {
    id: 'checks', label: "Bench checks", title: "Review the supported aircraft",
    image: 'e4/plane.png', caption: "E4 design view · keep the wheels unloaded",
    kit: "Scale and independent supports. Record measured weights and any unresolved fit problems.",
    check: "With the fuselage supported, battery unplugged and propellers removed, inspect the six clamp clips, two pin clips, cuff clip and servo clip.",
    tasks: [
      task("f4",
        "Weigh the aircraft on supports",
        "Tare the supports and keep the wheels clear. Record the measured mass and check the wing balance mark.",
        "e4/plane.png",
        "Where should the aircraft balance?",
        "centre center gravity CG mass balance limit weight scale battery",
        "Account for all equipment, including the battery and detached propellers. Keep the battery unplugged. Compare the total with the 6,900 g project limit.",
        "Use independent supports to check the centre of gravity within ±10 mm of the mark under the wing. Do not set the aircraft on its wheels."),
      task("d7",
        "Compare weight and clearance",
        "The wheels stay down. Record the actual gear weight in the mass calculator.",
        "e4/plane.png",
        "How much does E4 weigh?",
        "mass weight clearance track",
        "CAD reference on flat ground gives 262 mm track, 9.79° nose-up and 33.6 mm minimum camera clearance in the pitch sweep.",
        "U1 estimate for E4 is 173.90 g including 101.65 g printed parts. With the prior airframe and equipment estimate, the total is 6,390.65 g."),
      task("f5",
        "Inspect all ten clips",
        "With the fuselage supported, battery unplugged and propellers removed, inspect the six clamp clips, two pin clips, cuff clip and servo clip.",
        "e4/wheel-lock.png",
        "What should I check before testing?",
        "test grass dirt taxi retention roll",
        "Confirm both hooks on every clip are fully open. Look for whitening, cracks, trapped wires or shell dents.",
        "Both pin heads, both cross clips and all clamp hooks must be visible and retained. Confirm the wheel trails the pivot and points straight at neutral. Verify spring reach against the actual parts before proceeding.",
        "Keep the wheels unloaded for assembly. Verify retention, steering, shell grip and impact loads on a restrained test fixture before ground runs or flight.")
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
export function referenceLink(id) {
  return refUrl + '#' + (id === 'p1' ? 'motor-check' : id === 'p2' ? 'kit' : 'step-' + id);
}
