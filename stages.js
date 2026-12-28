import {savedSteps} from './locale.js?rev=e2';
import {zh, refUrl} from './locale.js?rev=e2';
import {stageText, taskText} from './zh-stages.js?rev=e2';

// IDs stay aligned with the full reference so either view can update the same checklist.
const task = (id, title, action, drawing, question, words, ...notes) => ({
  id, title, action, drawing, question, words, notes
});

export const stages = [
  {
    id: 'prepare', label: 'Bench setup', title: 'Set up the bench',
    image: 'e2/Falcon-E2-installed.png', caption: 'Falcon V2 · fixed wheels and dual-camera gimbal',
    kit: 'Calipers, drivers, a flat board, clamps and labelled parts trays.',
    check: 'Both propellers are off, the battery is disconnected and every paired part is labelled.',
    tasks: [
      task('p2', 'Disconnect power', 'Remove both propellers and unplug the flight battery. Lay out tools on a flat, clear bench.', 'e2/Falcon-E2-profile.png',
        'Which tools do I need?', 'prepare start begin bench tool safety unplug disconnect propeller equipment',
        'Gather calipers, hex and Phillips drivers, an 8 mm wrench, files, tweezers, clamps, masking tape, a multimeter and a scale.',
        'Keep the landing gear carbon stock intact. Wing and tail spars are separate airframe parts. Check finished lengths before assembly. Test shell adhesives on scrap.'),
      task('a1', 'Sort the parts by side', 'Face forward as the pilot would. Put source parts on the right and mirror parts on the left. Clear brims and supports.', 'stills/airframe-exploded.png',
        'Which side is the mirror part?', 'source mirror side pilot left right sort parts shells print pairing',
        'Use D numbering for the build list. On B P1S 65C r2, omit old B 41 and keep B 42 as D 41. B 42–52 correspond to D 41–51. Inspect B 35–36 separately. Gauge 00 stays on the bench.',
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
    id: 'gear', label: "Main wheels", title: "Fit the E2 main wheels",
    image: zh ? 'e2/E2-clamps-zh.png' : 'e2/E2-clamps-en.png', caption: "Measure from the seams to each clamp centre. Tap to enlarge.",
    kit: "Reuse the B shells and D hardware. For the complete set, start with plate 1. Already printed E? Only the tailwheel carrier changed. Plate 4 of E2 includes it.",
    check: "Keep the weight off all three wheels. Stop for loose pins, sliding clamps, dents or binding. Never glue the clips to the shell.",
    tasks: [
      task("d1",
        "Choose your E2 print file",
        "Start with plate 1 only. It has three gauges and one clip. Keep all gear carbon intact.",
        "e2/main.png",
        "Which gear parts do I print?",
        "carbon cut print p1s 65c retrofit gauge weight 957 material abs carbon fiber",
        "Keep B P1S 65C r2 parts 03 (fuse2), 07 (canopy2) and 21 (tail2) intact. Omit the old retracts and B part 41. Keep B part 42 for the gimbal. No new purchases or airframe prints. Leave the gear carbon intact.",
        "Only the B aircraft printed? Use the four-plate project. Start with plate 1. If you already printed the earlier E gear, only the tailwheel carrier changed. The E2 set already includes it on plate 4.",
        "Support the fuselage separately. Unplug the battery and remove both propellers. The 1.75 mm pins can slip out of the 2.14 mm clip holes. Keep weight off the wheels. No rolling, taxiing or flight.",
        "Reuse the D shopping list unchanged. Rows 2–6 supply both 80 mm wheels, the 957 kit, two uncut Ø4 × 50 mm steel pins, four M4 washers and one pack of four collars with eight screws. Set aside rows 7–10 and 12–13. Reuse the extension, servo and horn from rows 11, 15 and 16.",
        "Open as a project at 100% with a 0.4 mm nozzle. Check the ABS spool and plate limits against the saved B 65 °C profile. Try the two holes with the actual axle and plain 1.75 mm filament. Slide the C-lock onto the test ears. It must capture both lips. Check the DU-BRO bracket against the 40 mm pitch gauge. Stop if anything binds or rocks. Do not enlarge the holes or force the hardware.",
        "Keep the clip. Set the three gauges aside. Check the axle, clip lips and bracket on the bench. Stop for any rocking, loose pins or binding."),
      task("d2",
        "Identify the 14 installed parts",
        "Plate 2 holds the front frame. Plate 3 holds the rear frame with its crossbar. Plate 4 holds the caps, tail parts and five more clips.",
        "e2/lock.png",
        "Does this gear need epoxy or 416 glue?",
        "adhesive glue epoxy ab 416 dp490 lock clamp retaining pin material",
        "The gear needs no structural adhesive. Leave the shells, clips, axles and steering joints dry. Do not use 416 as a threadlocker or to retain loose pins.",
        "A complete set includes two frames, two main caps, a tail cuff and cap, the E2 carrier, a transverse key and six C-clips. Reject warped, split or incomplete prints.",
        "Use six 7 mm stops and one 31 mm servo keeper from existing 1.75 mm PETG HF filament. The clip holes are Ø2.14 mm and the keeper guides are Ø2.12 mm. The straight pins can slide out. Do not rely on friction, glue or shims to hold them.",
        "The P1S project uses ABS at 100%, a 0.4 mm nozzle, 0.20 mm layers, 3 walls and 28% gyroid. Check the 65 °C bed setting against your spool and plate."),
      task("d3",
        "Position the two main clamps",
        "Measure aft from the same fuse1 / fuse2 seam. The front clamp centre is 18.9 mm back and the rear is 94.7 mm back.",
        zh ? 'e2/E2-clamps-zh.png' : 'e2/E2-clamps-en.png',
        "How do I attach the gear to the aircraft?",
        "frame hoop saddle cuff shell fit cap front rear 03 canopy",
        "Measure to each side joint centre, about 10 mm below the aircraft datum. The front legs slope 14° aft as they descend. The rear legs slope 5° forward.",
        "Hold the smaller front frame and the rear frame with the crossbar from below. Fit each matching cap from above. Slide one C-clip lengthwise over both lips on each side. Insert a 7 mm stop from outside each clip for a fit check. No drilling or glue.",
        "Inspect the canopy seam and wiring. Stop if a clamp slides, twists, rocks or dents the shell. Keep the body supported even with both axles fitted.",
        "Support the fuselage separately. Unplug the battery and remove both propellers. The 1.75 mm pins can slip out of the 2.14 mm clip holes. Keep weight off the wheels. No rolling, taxiing or flight."),
      task("d4",
        "Trap each uncut pin between two collars",
        "From the centre out, fit collar → rear eye → front eye → washer → wheel → washer → collar. Leave the wheel free.",
        "e2/axle.png",
        "How do the 50 mm axles stay in?",
        "axle pin steel washer collar stack hub tire wheel EVA float",
        "Use both collars per wheel from the four-pack. Put the rear frame eye inboard of the front eye. The Ø4.34 mm printed holes are nominal. Pass each Ø4 × 50 pin through the aligned holes. Keep both ends full length.",
        "The model allows two 5.5 mm collars, 12.5 mm between the inner collar and first washer, two 0.8 mm washers, a 22 mm hub and 0.4 mm total wheel float. This leaves 2.5 mm combined end margin. Check actual dimensions, including screw positions.",
        "Check that both screws of each collar land on solid shaft. Spin each wheel by hand with the plane supported. Stop for binding, rubbing, axle movement or missing collars.")
    ]
  },
  {
    id: 'tailwheel', label: "Tailwheel", title: "Fit the E2 tailwheel",
    image: 'e2/seat_servo.png', caption: "Slide both mounting tabs into the slots. Route the lead above the front stop.",
    kit: "Use the E2 carrier, tail clamp, key, two clips and original DU-BRO 957 kit. Reuse the ES08MA II, double horn, springs and extension.",
    check: "The DU-BRO 957 arm set screw requires compatible threadlocker (D shopping list, row 14). With only 416, leave it at a dry fit. Keep the steering servo disconnected.",
    tasks: [
      task("d5",
        "Check the tail clamp and bracket",
        "Mark the tail clamp centre 16 mm aft of the tail1 / tail2 seam. Point the long arm aft. Leave the clamp open for the servo.",
        "e2/tail.png",
        "Where does the printed tail support go?",
        "tail cuff key carrier tongue tail2 clamp bracket 21",
        "Bench-fit the kit bolts and nuts first. The carrier has two Ø3.64 mm holes at an assumed 40 mm pitch. Confirm the stock screws, nut seats, actual case and wiring all clear. A mismatch requires a revised print.",
        "On the bench, slide the carrier tongue forward through the lower cuff, seat its shoulder and insert the transverse key.",
        "Check the contact area under tail2 ahead of the fin. Take the assembly back to the bench to fit the servo.",
        "The carrier should rest evenly against the underside of tail2. Stop if it rocks, if the key backs out or if the shell moves.",
        "Support the fuselage separately. Unplug the battery and remove both propellers. The 1.75 mm pins can slip out of the 2.14 mm clip holes. Keep weight off the wheels. No rolling, taxiing or flight."),
      task("d6",
        "Slide in the existing steering servo",
        "The ES08MA II steers only. Slide both tabs into the E2 side slots with the shaft down and forward. Leave power off.",
        "e2/installed_servo.png",
        "How do I retain the steering servo?",
        "servo kit arm spring steer horn dubro 957 threadlocker",
        "The DU-BRO 957 arm set screw requires compatible threadlocker (D shopping list, row 14). With only 416, leave it at a dry fit. Keep the steering servo disconnected.",
        "With the horn and long keeper off, point the output shaft down and toward the nose. Slide the servo inward from the open side. Seat both tabs in the side slots. Guide the wire through the open space above the front stop without pinching.",
        "Pass the existing 31 mm PETG keeper forward through both guides from the rear. It must stay captured. Stop for rocking, binding, a loose pin or interference. Do not force it or trim servo tabs. The CAD check used the 27.6 mm mounting-hole pitch and an assumed cable envelope.",
        "Use six 7 mm stops and one 31 mm servo keeper from existing 1.75 mm PETG HF filament. The clip holes are Ø2.14 mm and the keeper guides are Ø2.12 mm. The straight pins can slide out. Do not rely on friction, glue or shims to hold them.",
        "Use the original double horn, springs and kit hardware to check clearance by eye. Leave the linkage unpowered. Stop for pinched wires, interference or a loose keeper.",
        "With the aircraft supported, check the tail cuff at the 16 mm mark. Fit the top cap, last two clips and 7 mm stops. Keep the wheels unloaded.")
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
      task("f2",
        "Check the flight controls",
        "Keep the tailwheel servo disconnected. Check the flight controls separately with propellers removed.",
        "airframe/fig-a-wiring.svg",
        "How should the controls move?",
        "control elevator aileron flap rudder steering throw travel binding direction",
        "With the airframe secured independently, check the seven flight controls separately. Elevators and flaps move in pairs, ailerons in opposite directions. Check the rudder.",
        "Verify at least ±30° of free mechanical travel without forcing any linkage. Keep the E2 steering servo unplugged."),
      task('f3', 'Power the gimbal separately', 'Use a current-limited 12 V supply for the controller. Check both video feeds and the sensor while moving each axis slowly.', 'gimbal/09_loom_and_imu.png',
        'How do I power the gimbal?', 'gimbal controller BaseCam power voltage supply 12V rail USB video stream camera current heat bench IMU',
        'After the unpowered sweep, verify polarity. Feed the controller from a regulated, current-limited 12 V source. Keep the camera and host USB supplies separate. Never feed the cameras from the controller rail.',
        'Start both streams, move one axis slowly and monitor current, temperature and IMU detection. Stop for vibration, cable pull, quick heating or lost video.')
    ]
  },
  {
    id: 'checks', label: "Bench checks", title: "Review the supported aircraft",
    image: 'e2/Falcon-E2-profile.png', caption: "E2 design view · keep the wheels unloaded",
    kit: "Scale and independent supports. Record measured weights and any unresolved fit problems.",
    check: "Support the fuselage separately. Unplug the battery and remove both propellers. The 1.75 mm pins can slip out of the 2.14 mm clip holes. Keep weight off the wheels. No rolling, taxiing or flight.",
    tasks: [
      task("f4",
        "Weigh the aircraft on supports",
        "Tare the supports and keep the wheels clear. Record the measured mass and check the wing balance mark.",
        "e2/Falcon-E2-profile.png",
        "Where should the aircraft balance?",
        "centre center gravity CG mass balance limit weight scale battery",
        "Account for all equipment, including the battery and detached propellers. Keep the battery unplugged. Compare the total with the 6,900 g project limit.",
        "Use independent supports to check the centre of gravity within ±10 mm of the mark under the wing. Do not set the aircraft on its wheels."),
      task("d7",
        "Review the E2 measurements",
        "Check the mass estimate and clearances with the body supported. The wheels stay down. There is no retraction mechanism.",
        "e2/Falcon-E2-profile.png",
        "What clearance and weight should I expect?",
        "ground clearance stance camera weight load stress stability drag",
        "The model predicts a 262 mm track, a 9.79° nose-up attitude and 33.6 mm gimbal clearance on flat ground with a 12 mm tire allowance. These values have not been measured on the aircraft.",
        "Estimated gear mass is 175.72 g, including 68.25 g of ABS, 0.22 g of PETG, 106.75 g of hardware and 0.50 g allowance. That saves 14.05 g over B. The B P1S 65C r2 aircraft with E2 is estimated at 6,392.47 g. Verify on a scale using independent supports.",
        "Support the fuselage separately. Unplug the battery and remove both propellers. The 1.75 mm pins can slip out of the 2.14 mm clip holes. Keep weight off the wheels. No rolling, taxiing or flight."),
      task("f5",
        "Stop after the supported fit check",
        "Support the fuselage separately. Unplug the battery and remove both propellers. The 1.75 mm pins can slip out of the 2.14 mm clip holes. Keep weight off the wheels. No rolling, taxiing or flight.",
        "e2/Falcon-E2-profile.png",
        "Can I roll or fly the aircraft?",
        "push roll dirt grass taxi test",
        "Use six 7 mm stops and one 31 mm servo keeper from existing 1.75 mm PETG HF filament. The clip holes are Ø2.14 mm and the keeper guides are Ø2.12 mm. The straight pins can slide out. Do not rely on friction, glue or shims to hold them.",
        "The DU-BRO 957 arm set screw requires compatible threadlocker (D shopping list, row 14). With only 416, leave it at a dry fit. Keep the steering servo disconnected.",
        "Pin retention and physical load, fatigue and impact tests are outstanding. Completing the checklist does not clear the gear for use.")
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
export const progressKey = 'falcon-v2-rev-e2-progress-v1';
export function readProgress() {
  try {
    const ids = JSON.parse(savedSteps() || '[]');
    return new Set(tasks.filter(t => Array.isArray(ids) && ids.includes(t.id)).map(t => t.id));
  } catch { return new Set(); }
}
export function referenceLink(id) {
  return refUrl + '#' + (id === 'p1' ? 'motor-check' : id === 'p2' ? 'kit' : 'step-' + id);
}
