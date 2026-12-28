import {pick, zh} from './locale.js?rev=e1';
import {chinesePart} from './zh-parts.js?rev=e1';
import * as THREE from 'three';
import { OrbitControls } from './vendor/three/OrbitControls.js';

const GROUP_LABELS = [pick('Airframe','机体'), pick('Dual camera gimbal','双摄云台'), pick('Main gear','主起落架'), pick('Tailwheel','尾轮')];
const GROUP_SHORT = [pick('Airframe','机体'), pick('Gimbal','云台'), pick('Main gear','主起落架'), pick('Tailwheel','尾轮')];
const GROUP_COLORS = ['#9fb3c1', '#f2642a', '#0b8a86', '#e7a43a'];
const GROUP_COUNTS = [37, 111, 26, 23];
const MODEL_URL = './assets/models/Falcon_E.glb';

const VIEWS = {
  all:        { label: pick('Complete','整机'),  eye: [1.22, 0.55, 1.0],  target: [0, 0.20, 0.055],  w: 1.95, h: 1.04, groups: [1, 1, 1, 1] },
  airframe:   { label: pick('Airframe','机体'),  eye: [1.22, 0.55, 1.0],  target: [0, 0.22, 0.055],  w: 1.88, h: 1.00, groups: [1, 0, 0, 0] },
  gimbal:     { label: pick('Gimbal','云台'),    eye: [0.54, -0.82, 1.0], target: [0, 0.152, -0.118], w: 0.41, h: 0.33, groups: [0, 1, 0, 0], noFloor: true },
  gear:       { label: pick('Main gear','主起落架'), eye: [0.57, -0.20, 1.0], target: [0, 0.15, 0.215],  w: 0.58, h: 0.45, groups: [0, 0, 1, 0] },
  tailwheel:  { label: pick('Tailwheel','尾轮'), eye: [1.0, -0.25, 0.62], target: [0, 0.085, -0.455], w: 0.33, h: 0.28, groups: [0, 0, 0, 1] },
  underside:  { label: pick('Underside','仰视'), eye: [0.001, -1.0, 0.02], target: [0, 0.20, -0.025], w: 2.36, h: 1.52, groups: [1, 1, 1, 1], noFloor: true },

  // Clean presets used for the static illustrations on the page.
  'cap-airframe':  { eye: [1.22, 0.55, 1.0], target: [0, 0.215, 0.055], w: 1.88, h: 1.02, groups: [1, 0, 0, 0] },
  'cap-exploded':  { eye: [1.22, 0.55, 1.0], target: [0, 0.22, 0.03],   w: 2.68, h: 1.50, groups: [1, 0, 0, 0], explode: 1, noFloor: true },
  'cap-wing':      { eye: [0.55, 1.2, 0.9],  target: [0, 0.30, 0.04],   w: 2.16, h: 1.25, groups: [1, 0, 0, 0], noFloor: true },
  'cap-tail':      { eye: [1.05, 0.46, 0.86], target: [0, 0.235, -0.385], w: 0.86, h: 0.60, groups: [1, 0, 0, 0] },
  'cap-gimbal':    { eye: [0.54, -0.82, 1.0], target: [0, 0.155, -0.118], w: 0.42, h: 0.34, groups: [0, 1, 0, 0], noFloor: true },
  'cap-gear':      { eye: [0.57, -0.20, 1.0], target: [0, 0.15, 0.215],  w: 0.58, h: 0.45, groups: [0, 0, 1, 0] },
  'cap-tailwheel': { eye: [1.0, -0.25, 0.62], target: [0, 0.085, -0.455], w: 0.33, h: 0.28, groups: [0, 0, 0, 1] },
  'cap-stance':    { eye: [1.0, 0.015, 0.0], target: [0, 0.20, -0.035], w: 1.42, h: 0.68, groups: [1, 1, 1, 1], noFloor: true },
  'cap-finish':    { eye: [1.22, 0.55, 1.0], target: [0, 0.20, 0.055], w: 2.08, h: 1.08, groups: [1, 1, 1, 1] }
};

// ---------------------------------------------------------------------------
// Human-friendly names for the 197 CAD parts
// ---------------------------------------------------------------------------
const PART_INFO = {
  // Airframe
  nose_blank: ['Nose blank', 'Swappable nose cone. Secured with M3 threaded inserts and countersunk bolts, or bonded if you do not need to swap it.'],
  fuse1: ['Fuse 1 — forward fuselage', 'Forward printed shell. Joins the nose and carries the front wing sleeves.'],
  payload_bay_blank: ['Payload bay blank', 'Removable belly bay. Use it for the battery, flight controller and avionics.'],
  canopy1: ['Canopy 1 — front', 'Front half of the two-piece canopy.'],
  canopy2: ['Canopy 2 — rear', 'Rear half of the two-piece canopy.'],
  hatch1: ['Top hatch 1 — front', 'Forward removable top hatch, held with M3 inserts and countersunk bolts.'],
  hatch2: ['Top hatch 2 — rear', 'Rear removable top hatch, held with M3 inserts and countersunk bolts.'],
  wing1_source: ['Wing 1 — inner panel, right', 'Root wing panel on the right side.'],
  wing1_mirror: ['Wing 1 — inner panel, left', 'Mirror root wing panel on the left side.'],
  wing2_source: ['Wing 2 — mid panel, right', 'Inboard-to-mid wing panel, right side.'],
  wing2_mirror: ['Wing 2 — mid panel, left', 'Inboard-to-mid wing panel, left side.'],
  wing3_no_hole_source: ['Wing 3 — mid panel, right', 'Mid wing panel, right side.'],
  wing3_no_hole_mirror: ['Wing 3 — mid panel, left', 'Mid wing panel, left side.'],
  wing4_source: ['Wing 4 — outer panel, right', 'Outer wing panel, right side.'],
  wing4_mirror: ['Wing 4 — outer panel, left', 'Outer wing panel, left side.'],
  wing5_source: ['Wing 5 — tip, right', 'Outer tip panel, right side.'],
  wing5_mirror: ['Wing 5 — tip, left', 'Outer tip panel, left side.'],
  aileron_source: ['Aileron, right', 'Right roll control surface. Hinges on a 4 mm rod.'],
  aileron_mirror: ['Aileron, left', 'Left roll control surface. Hinges on a 4 mm rod.'],
  flap_source: ['Flap, right', 'Right trailing-edge flap. Hinges on a 4 mm rod.'],
  flap_mirror: ['Flap, left', 'Left trailing-edge flap. Hinges on a 4 mm rod.'],
  hstab1_source: ['Horizontal stabiliser 1 — right', 'Inner right horizontal tail panel.'],
  hstab1_mirror: ['Horizontal stabiliser 1 — left', 'Inner left horizontal tail panel.'],
  hstab2_source: ['Horizontal stabiliser 2 — right', 'Outer right horizontal tail panel.'],
  hstab2_mirror: ['Horizontal stabiliser 2 — left', 'Outer left horizontal tail panel.'],
  vstab1: ['Vertical stabiliser 1 — root', 'Lower vertical tail panel.'],
  vstab2: ['Vertical stabiliser 2 — tip', 'Upper vertical tail panel.'],
  rudder: ['Rudder', 'Yaw control surface. Hinges on a 3 mm rod.'],
  elevator_source: ['Elevator, right', 'Right elevator half. Hinges on a 3 mm rod.'],
  elevator_mirror: ['Elevator, left', 'Left elevator half. Hinges on a 3 mm rod.'],
  tail1: ['Tail 1 — rear boom', 'Aft fuselage between the gimbal receiver and the tail cone.'],
  motor_mount_source: ['Motor mount 35, right', 'PETG HF · Ø13.8 mm through-bore. Four fixed M3 holes, 19 mm across both opposite pairs. Check gauge 00 and actual motor clearance before bonding.'],
  motor_mount_mirror: ['Motor mount 36, left', 'PETG HF · Ø13.8 mm through-bore. Four fixed M3 holes, 19 mm across both opposite pairs. Check gauge 00 and actual motor clearance before bonding.'],
  high_resolution_receiver: ['Gimbal receiver — fuse4 station', 'Fixed PETG fuselage section that replaces fuse4. The gimbal head docks into it from below.'],

  // Gimbal
  cartridge: ['Common cartridge', 'Removable dock body. Carries the yaw motor, controller, yaw stop and captive dock nuts.'],
  yaw_GB2208: ['Yaw motor — T-Motor GB2208', 'Drives the yaw fork. Fixed with 4 × M3×10 screws through 5 mm sleeves.'],
  BaseCam_Tiny_D: ['BaseCam Tiny+ Rev.D controller', 'Two-axis gimbal controller, mounted with 2 × M2×5 screws and insulating washers.'],
  yaw_stop_pin: ['Yaw stop pin — Ø3×6', 'Projects 3.4 mm below the cartridge face and limits yaw travel.'],
  yaw_fork: ['Yaw fork', 'Rounded fork that turns with the yaw bell. Carries the pitch motor and right idler.'],
  pitch_GB2208: ['Pitch motor — T-Motor GB2208', 'Drives the rear drum and camera bay on the pitch axis.'],
  pitch_stop_pin: ['Pitch stop pin — Ø2×6', 'Projects 2.7 mm inboard from the fork and limits pitch travel.'],
  yaw_bell_face: ['Yaw motor bell', 'Rotating face of the yaw motor; the fork bolts to it with 4 × M2×10.'],
  rear_drum: ['Rear drum', 'Rotating camera bay. Holds both camera sleds, the IMU and the 626ZZ bearing seat.'],
  front_cowl: ['Front cowl', 'Open camera guard with two hoops. Fixed with 4 × M2×8 screws.'],
  bearing_retainer: ['Bearing retainer', 'Outer-race cap for the 626ZZ. Relieved face goes toward the bearing; 2 × M2×5.'],
  moving_I2C_IMU: ['Moving I²C IMU Rev.D', 'External IMU on the rear drum. Fixed with 2 × M2×6 and insulating washers.'],
  pitch_bell_face: ['Pitch motor bell', 'Rotating face of the pitch motor; the rear drum bolts to it with 4 × M2×4.'],
  IMX678_edge_frame: ['IMX678 edge frame', 'Relieved frame that locates the visible-light camera without bending its boards.'],
  Tiny1C_flange_adapter: ['Tiny1-C flange adapter', 'Thermal camera cradle. Locates the sensor flange and bolts to the drum with 3 screws.'],
  Tiny1C_open_bezel: ['Tiny1-C open bezel', 'Open front bezel for the thermal camera; 2 diagonal M2×8 screws.'],
  HBVCAM_IMX678_from_STEP: ['HBVCAM IMX678 camera', 'Visible-light camera. Sits in the edge frame between the two handed keepers.'],
  Tiny1C_from_STEP: ['Raytron Tiny1-C camera', 'Thermal camera. Fits lens-forward in the flange adapter behind the open bezel.'],
  reference_4mm_loom: ['Reference cable loom', 'Routing reference only. Lay out the real leads with slack and strain relief.'],
  '626ZZ': ['Pitch bearing — 626ZZ (6×19×6)', 'Right-hand pitch journal bearing. Seats in the rear drum against its shoulder.'],
  shim_6x9x1: ['Idler shim — 6×9×1 mm', 'Sits between the shoulder-screw head and the bearing inner race.'],
  race_spacer_6x8x4: ['Idler spacer — 6×8×4 mm', 'Sits between the bearing inner race and the fork web.'],
  ISO7379_6x12_M5: ['Pitch idler shoulder screw — Ø6×12, M5', 'Smooth 12 mm shoulder spans the bearing and spacer; M5 thread takes the locknut.'],
  M5_locknut: ['M5 nylon-insert locknut', 'Low 8 mm-across-flats locknut on the outboard side of the right fork cheek.'],
  receiver_dowel_D3x8_1: ['Docking dowel — Ø3×8 · 1', 'Locates the cartridge in the receiver. Bond only into the cartridge, never the receiver.'],
  receiver_dowel_D3x8_2: ['Docking dowel — Ø3×8 · 2', 'Second docking dowel. Bond only into the cartridge, never the receiver.'],

  // E retrofit
  front_cap: ["Front cap", "Support the unpowered aircraft. At the side splits about 10 mm below the aircraft datum, measure aft from the fuse1 / fuse2 seam. Front is 18.9 mm back and rear is 94.7 mm back. The front legs sweep 14° aft going down. The rear legs sweep 5° forward."],
  front_lock_L: ["Front slide lock · L", "Prepare six 7 mm stops and one 31 mm keeper from ordinary unfilled 1.75 mm PETG filament. A stop passes through the gray lock into the upper lip. Push it in from outside. If it can walk out, stop. A tiny external tack of compatible 416 at the end of a snug stationary pin is optional only after a scrap test. Do not rely on glue for retention."],
  front_lock_R: ["Front slide lock · R", "Prepare six 7 mm stops and one 31 mm keeper from ordinary unfilled 1.75 mm PETG filament. A stop passes through the gray lock into the upper lip. Push it in from outside. If it can walk out, stop. A tiny external tack of compatible 416 at the end of a snug stationary pin is optional only after a scrap test. Do not rely on glue for retention."],
  front_stop_L: ["Front stop · 7 mm · L", "Prepare six 7 mm stops and one 31 mm keeper from ordinary unfilled 1.75 mm PETG filament. A stop passes through the gray lock into the upper lip. Push it in from outside. If it can walk out, stop. A tiny external tack of compatible 416 at the end of a snug stationary pin is optional only after a scrap test. Do not rely on glue for retention."],
  front_stop_R: ["Front stop · 7 mm · R", "Prepare six 7 mm stops and one 31 mm keeper from ordinary unfilled 1.75 mm PETG filament. A stop passes through the gray lock into the upper lip. Push it in from outside. If it can walk out, stop. A tiny external tack of compatible 416 at the end of a snug stationary pin is optional only after a scrap test. Do not rely on glue for retention."],
  rear_cap: ["Rear cap", "Support the unpowered aircraft. At the side splits about 10 mm below the aircraft datum, measure aft from the fuse1 / fuse2 seam. Front is 18.9 mm back and rear is 94.7 mm back. The front legs sweep 14° aft going down. The rear legs sweep 5° forward."],
  rear_lock_L: ["Rear slide lock · L", "Prepare six 7 mm stops and one 31 mm keeper from ordinary unfilled 1.75 mm PETG filament. A stop passes through the gray lock into the upper lip. Push it in from outside. If it can walk out, stop. A tiny external tack of compatible 416 at the end of a snug stationary pin is optional only after a scrap test. Do not rely on glue for retention."],
  rear_lock_R: ["Rear slide lock · R", "Prepare six 7 mm stops and one 31 mm keeper from ordinary unfilled 1.75 mm PETG filament. A stop passes through the gray lock into the upper lip. Push it in from outside. If it can walk out, stop. A tiny external tack of compatible 416 at the end of a snug stationary pin is optional only after a scrap test. Do not rely on glue for retention."],
  rear_stop_L: ["Rear stop · 7 mm · L", "Prepare six 7 mm stops and one 31 mm keeper from ordinary unfilled 1.75 mm PETG filament. A stop passes through the gray lock into the upper lip. Push it in from outside. If it can walk out, stop. A tiny external tack of compatible 416 at the end of a snug stationary pin is optional only after a scrap test. Do not rely on glue for retention."],
  rear_stop_R: ["Rear stop · 7 mm · R", "Prepare six 7 mm stops and one 31 mm keeper from ordinary unfilled 1.75 mm PETG filament. A stop passes through the gray lock into the upper lip. Push it in from outside. If it can walk out, stop. A tiny external tack of compatible 416 at the end of a snug stationary pin is optional only after a scrap test. Do not rely on glue for retention."],
  tail_cap: ["Tail cap", "Centre the tail cuff 16 mm aft of the tail1 / tail2 seam, ahead of the fin. The long arm runs aft along the underside. Position the top arc and install the last two locks and 7 mm stops."],
  tail_lock_L: ["Tail slide lock · L", "Prepare six 7 mm stops and one 31 mm keeper from ordinary unfilled 1.75 mm PETG filament. A stop passes through the gray lock into the upper lip. Push it in from outside. If it can walk out, stop. A tiny external tack of compatible 416 at the end of a snug stationary pin is optional only after a scrap test. Do not rely on glue for retention."],
  tail_lock_R: ["Tail slide lock · R", "Prepare six 7 mm stops and one 31 mm keeper from ordinary unfilled 1.75 mm PETG filament. A stop passes through the gray lock into the upper lip. Push it in from outside. If it can walk out, stop. A tiny external tack of compatible 416 at the end of a snug stationary pin is optional only after a scrap test. Do not rely on glue for retention."],
  tail_stop_L: ["Tail stop · 7 mm · L", "Prepare six 7 mm stops and one 31 mm keeper from ordinary unfilled 1.75 mm PETG filament. A stop passes through the gray lock into the upper lip. Push it in from outside. If it can walk out, stop. A tiny external tack of compatible 416 at the end of a snug stationary pin is optional only after a scrap test. Do not rely on glue for retention."],
  tail_stop_R: ["Tail stop · 7 mm · R", "Prepare six 7 mm stops and one 31 mm keeper from ordinary unfilled 1.75 mm PETG filament. A stop passes through the gray lock into the upper lip. Push it in from outside. If it can walk out, stop. A tiny external tack of compatible 416 at the end of a snug stationary pin is optional only after a scrap test. Do not rely on glue for retention."],
  front_frame: ["Front frame · plate 2", "Support the unpowered aircraft. At the side splits about 10 mm below the aircraft datum, measure aft from the fuse1 / fuse2 seam. Front is 18.9 mm back and rear is 94.7 mm back. The front legs sweep 14° aft going down. The rear legs sweep 5° forward."],
  rear_frame: ["Rear frame and tie · plate 3", "Support the unpowered aircraft. At the side splits about 10 mm below the aircraft datum, measure aft from the fuse1 / fuse2 seam. Front is 18.9 mm back and rear is 94.7 mm back. The front legs sweep 14° aft going down. The rear legs sweep 5° forward."],
  inside_collar_L: ["Inboard collar · L", "From the centre out, fit collar → rear eye → front eye → washer → wheel → washer → collar. Leave the wheel free."],
  inside_collar_R: ["Inboard collar · R", "From the centre out, fit collar → rear eye → front eye → washer → wheel → washer → collar. Leave the wheel free."],
  shaft_L: ["Steel axle · Ø4 × 50 mm · L", "From the centre out, fit collar → rear eye → front eye → washer → wheel → washer → collar. Leave the wheel free."],
  shaft_R: ["Steel axle · Ø4 × 50 mm · R", "From the centre out, fit collar → rear eye → front eye → washer → wheel → washer → collar. Leave the wheel free."],
  tail_key: ["Tail carrier key", "Slide the carrier tongue forward through the lower cuff, seat its shoulder and insert the transverse key. Place the assembly under tail2."],
  tail_carrier: ["Tailwheel carrier", "Bench-fit the kit bolts and nuts first. The carrier has two Ø3.64 mm holes at an assumed 40 mm pitch. Confirm the stock screws, nut seats, actual case and wiring all clear. A mismatch requires a revised print."],
  tail_cuff: ["Lower tail cuff", "Centre the tail cuff 16 mm aft of the tail1 / tail2 seam, ahead of the fin. The long arm runs aft along the underside. Position the top arc and install the last two locks and 7 mm stops."],
  tail_keeper_L: ["Servo keeper · 31 mm", "Offer the servo from the open side with its shaft down. The envelope is 11.5 × 23 × 24 mm before tabs and lead. Feed the 31 mm keeper through both guides from aft. Check that the cable, ears, lugs and shaft fit without force. Reject a loose keeper or an unrestrained case."],
  tail_957_bracket: ["DU-BRO 957 bracket", "Bench-fit the kit bolts and nuts first. The carrier has two Ø3.64 mm holes at an assumed 40 mm pitch. Confirm the stock screws, nut seats, actual case and wiring all clear. A mismatch requires a revised print."],
  tail_ES08MA_II: ["Steering servo · ES08MA II", "Offer the servo from the open side with its shaft down. The envelope is 11.5 × 23 × 24 mm before tabs and lead. Feed the 31 mm keeper through both guides from aft. Check that the cable, ears, lugs and shaft fit without force. Reject a loose keeper or an unrestrained case."],
  tail_output: ["Servo output", "Only after retention is verified, centre the servo and fit the double horn. Attach both springs with equal light tension. Confirm a right command turns the nose right, then check centring, current and hook clearance. The ±20° model sweep is a check, not a radio setting."],
  tail_steer_arm: ["Steering arm", "Follow the DU-BRO 957 sheet. It calls for threadlocker on the arm set screw. If you only have 416, leave the mechanism at an unpowered dry fit until the specified locking method is available. Do not substitute 416."],
  fuse2: ["Centre fuselage · fuse2", "Support the unpowered aircraft. At the side splits about 10 mm below the aircraft datum, measure aft from the fuse1 / fuse2 seam. Front is 18.9 mm back and rear is 94.7 mm back. The front legs sweep 14° aft going down. The rear legs sweep 5° forward."],
  tail2: ["Tail cone · tail2", "Centre the tail cuff 16 mm aft of the tail1 / tail2 seam, ahead of the fin. The long arm runs aft along the underside. Position the top arc and install the last two locks and 7 mm stops."],
  fuse3: ["Aft fuselage · fuse3", "Shell ahead of the gimbal receiver. Both main cuffs fit on fuse2."],
  // Main gear

  inboard_washer_R: ['Right inboard axle washer', 'M4 steel washer (4.3×9×0.8 mm) between the frame and wheel hub.'],
  inboard_washer_L: ['Left inboard axle washer', 'M4 steel washer (4.3×9×0.8 mm) between the frame and wheel hub.'],
  outboard_washer_R: ['Right outboard axle washer', 'M4 steel washer between the wheel hub and collar.'],
  outboard_washer_L: ['Left outboard axle washer', 'M4 steel washer between the wheel hub and collar.'],
  collar_R: ['Right wheel collar — 4.1 mm bore', 'Two grub screws clamp on the steel pin outboard of the wheel.'],
  collar_L: ['Left wheel collar — 4.1 mm bore', 'Two grub screws clamp on the steel pin outboard of the wheel.'],
  EVA_80_R: ['Right main wheel — 80 mm EVA', '80×22 mm sponge wheel with a 4.3 mm bore. Rotates independently on its pin.'],
  EVA_80_L: ['Left main wheel — 80 mm EVA', '80×22 mm sponge wheel with a 4.3 mm bore. Rotates independently on its pin.'],
  free_hub_R: ['Right wheel hub envelope', 'Free-spinning hub envelope shown inside the right EVA wheel.'],
  free_hub_L: ['Left wheel hub envelope', 'Free-spinning hub envelope shown inside the left EVA wheel.'],

  // Tailwheel

  tail_kit_fastener_8: ['DU-BRO bracket fastener — front', 'Supplied 957 kit hardware at the front bracket station.'],
  tail_kit_fastener_48: ['DU-BRO bracket fastener — rear', 'Supplied 957 kit hardware at the rear bracket station.'],
  tail_kingpin: ['Tailwheel kingpin', 'Pivot for the stock DU-BRO steering head and fork.'],
  tail_spring_R: ['Steering spring, right', 'Supplied extension spring between the servo horn and steering arm.'],
  tail_spring_L: ['Steering spring, left', 'Supplied extension spring between the servo horn and steering arm.'],
  tail_fork: ['Tailwheel fork', 'Stock DU-BRO fork carrying the 41.3 mm tailwheel.'],
  tail_tire: ['Tailwheel tire — 41.3 mm', 'DU-BRO 957 semi-scale tailwheel.'],
  tail_hub: ['Tailwheel hub', 'Stock tailwheel hub.'],
  tail_wheel_pin: ['Tailwheel axle pin', 'Stock axle pin through the fork and hub.'],
  tail_horn: ['Tailwheel double horn', 'Stock long double horn linked to the steering arm by the two extension springs.']
};

const SCREW_LABELS = {
  controller: 'Controller screw',
  dock: 'Dock screw',
  yaw_rotor: 'Yaw bell screw',
  pitch_rotor: 'Pitch bell screw',
  bearing: 'Retainer screw',
  cowl: 'Cowl screw',
  imu: 'IMU screw',
  keeper: 'RGB keeper screw',
  thermal: 'Thermal bezel screw',
  sled: 'Camera sled screw',
  pitch_stator: 'Pitch stator screw',
  yaw_stator: 'Yaw stator screw'
};

function tidySide(value) {
  return value
    .replace(/_/g, ' ')
    .replace(/\bR\b/g, 'right')
    .replace(/\bL\b/g, 'left')
    .replace(/\blower\b/g, 'lower')
    .replace(/\bupper\b/g, 'upper');
}

function lookupPart(raw, groupIndex) {
  if (PART_INFO[raw]) return { name: PART_INFO[raw][0], desc: PART_INFO[raw][1] };

  let m = raw.match(/^(controller|imu)_nylon_washer_(\d+)$/);
  if (m) return {
    name: `${m[1] === 'imu' ? 'IMU' : 'Controller'} insulating washer · ${m[2]}`,
    desc: 'Polyamide washer that sits under the screw head on a clear PCB pad.'
  };
  m = raw.match(/^(pitch|yaw)_plain_sleeve_(\d+)$/);
  if (m) return {
    name: `${m[1] === 'pitch' ? 'Pitch' : 'Yaw'} stator sleeve · ${m[2]}`,
    desc: 'Plain metal sleeve, 3.2 mm ID × 6 mm OD × 5 mm long. Used under one M3×10 stator screw.'
  };
  m = raw.match(/^(dock|sled)_washer_(\d+)$/);
  if (m) return {
    name: `${m[1] === 'dock' ? 'Dock' : 'Camera sled'} washer · ${m[2]}`,
    desc: 'M2 plain metal washer, 2.2 × 5 × 0.3 mm nominal.'
  };
  m = raw.match(/^(dock|sled)_M2_square_nut_(\d+)$/);
  if (m) return {
    name: `${m[1] === 'dock' ? 'Dock' : 'Camera sled'} square nut · ${m[2]}`,
    desc: 'M2 thin square nut, 4 mm across flats × 1.2 mm max. Seats flat in its printed pocket.'
  };
  m = raw.match(/^keeper_M2_nut_(left|right)_(lower|upper)$/);
  if (m) return {
    name: `RGB keeper hex nut · ${m[1]} ${m[2]}`,
    desc: 'M2 hex nut, 4 mm across flats × 1.6 mm, on a keeper screw.'
  };
  m = raw.match(/^thermal_M2_nut_(lower_L|upper_R)$/);
  if (m) return {
    name: `Thermal bezel hex nut · ${m[1] === 'lower_L' ? 'lower left' : 'upper right'}`,
    desc: 'M2 hex nut seated in a diagonal pocket of the flange adapter.'
  };
  m = raw.match(/^(controller|dock|yaw_rotor|pitch_rotor|bearing|cowl|imu|keeper|thermal|sled|pitch_stator|yaw_stator)_(M[23])x(\d+)(?:_(.+))?$/);
  if (m) {
    const [, prefix, thread, len, suffix] = m;
    const size = `${thread}×${len}`;
    let tail = '';
    if (suffix) {
      tail = /^\d+$/.test(suffix) ? ` · ${suffix}` : ` · ${tidySide(suffix)}`;
    }
    const label = SCREW_LABELS[prefix] || 'Screw';
    return {
      name: `${label} ${size}${tail}`,
      desc: prefix.endsWith('stator')
        ? 'ISO 4762 socket-head screw with a separate 5 mm metal sleeve.'
        : 'M2 × 0.4 small pan-head screw. Check the guide step for its exact location and stack.'
    };
  }
  return {
    name: raw.replace(/_/g, ' ').replace(/\bfrom STEP\b/, '').trim(),
    desc: `Part of the ${GROUP_LABELS[groupIndex].toLowerCase()} assembly.`
  };
}

// ---------------------------------------------------------------------------
// Exploded / detach transforms (in model metres)
// ---------------------------------------------------------------------------
const GIMBAL_FIXED = /^(high_resolution_receiver|receiver_dowel_D3x8_[12]|dock_)/;

function offsetFor(part, explode, detach) {
  const raw = part.raw;
  const g = part.groupIndex;
  const ex = part.center.x;
  const out = new THREE.Vector3();

  if (g === 0) {
    if (raw === 'nose_blank') out.set(0, 0.035, 0.13);
    else if (raw === 'canopy1') out.set(0, 0.145, 0.005);
    else if (raw === 'canopy2') out.set(0, 0.12, -0.01);
    else if (raw.startsWith('hatch')) out.set(0, 0.095, 0);
    else if (raw === 'payload_bay_blank') out.set(0, -0.105, 0);
    else if (raw === 'fuse1') out.set(0, 0, 0.025);
    else if (raw === 'fuse3') out.set(0, 0, -0.02);
    else if (raw === 'tail1') out.set(0, 0, -0.11);
    else if (raw === 'tail2') out.set(0, 0, -0.205);
    else if (raw === 'vstab1') out.set(0, 0.085, -0.15);
    else if (raw === 'vstab2') out.set(0, 0.11, -0.22);
    else if (raw === 'rudder') out.set(0, 0.085, -0.19);
    else if (raw.startsWith('hstab') || raw.startsWith('elevator')) {
      const side = Math.sign(ex) || 1;
      out.set(side * 0.075, 0.0, -0.085);
    } else if (raw.startsWith('wing') || raw.startsWith('aileron') || raw.startsWith('flap')) {
      const side = Math.sign(ex) || 1;
      const k = Math.min(Math.abs(ex) / 1.06, 1);
      out.set(side * (0.03 + k * 0.27), 0.0, 0.0);
    } else if (raw.startsWith('motor_mount')) {
      out.set(Math.sign(ex) * 0.055, 0.075, 0.055);
    } else if (raw === 'high_resolution_receiver') {
      out.set(0, -0.055, -0.025);
    }
    out.multiplyScalar(explode);
    return out;
  }

  if (g === 1) {
    if (detach && !GIMBAL_FIXED.test(raw)) out.y -= 0.135;
    if (explode) {
      if (GIMBAL_FIXED.test(raw)) out.y += 0.035 * explode;
      else out.y -= 0.105 * explode;
    }
    return out;
  }

  if (g === 2) {
    if (explode) {
      if (Math.abs(ex) >= 0.112) {
        const side = Math.sign(ex) || 1;
        out.x = side * 0.05 * explode;
        out.y = -0.02 * explode;
      } else {
        out.y = -0.085 * explode;
      }
    }
    return out;
  }

  if (g === 3 && explode) out.set(0, -0.085 * explode, -0.045 * explode);
  return out;
}

// ---------------------------------------------------------------------------
// Viewer
// ---------------------------------------------------------------------------
export async function createViewer({ mount, onStateChange }) {
  const $ = (sel, root = mount) => root.querySelector(sel);
  const canvasHost = $('#viewer-canvas-host', mount);
  const loadEl = $('#viewer-loading', mount);
  const loadBar = $('#viewer-load-bar', mount);
  const loadText = $('#viewer-load-text', mount);
  const errorEl = $('#viewer-error', mount);

  const state = {
    viewName: 'all',
    groups: [true, true, true, true],
    explode: 0,
    detach: false,
    autoRotate: false,
    selected: null,
    isolated: false,
    fullscreen: false,
    hoverName: null
  };
  let isolateCtx = null;
  let viewSize = [VIEWS.all.w, VIEWS.all.h];
  let parts = [];
  let groups = [];
  let pending = false;
  let raf = 0;
  let tween = null;

  let renderer, scene, camera, controls, floor, sun;

  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  } catch (err) {
    showError();
    throw err;
  }
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.domElement.className = 'viewer-canvas';
  renderer.domElement.setAttribute('aria-label', pick('Interactive 3D model of the Falcon V2 Revision D','Falcon V2 D 版交互式三维模型'));
  canvasHost.appendChild(renderer.domElement);

  scene = new THREE.Scene();
  camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.001, 15);
  controls = new OrbitControls(camera, renderer.domElement);
  controls.zoomToCursor = true;
  controls.minZoom = 0.28;
  controls.maxZoom = 90;
  controls.screenSpacePanning = true;
  controls.autoRotateSpeed = -1.15;
  controls.enableDamping = false;

  const hemi = new THREE.HemisphereLight(0xffffff, 0xc7dae9, 1.69);
  scene.add(hemi);
  function addLight(x, y, z, color, power) {
    const lamp = new THREE.DirectionalLight(color, power);
    lamp.position.set(x, y, z);
    scene.add(lamp);
    return lamp;
  }
  sun = addLight(-1, 4, 2, 0xfff7ea, 1.65);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -1.45, right: 1.45, top: 1.45, bottom: -1.45, near: 0.1, far: 9 });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.000105;
  sun.shadow.normalBias = 0.00086;
  addLight(2, 2, -3, 0xe4efff, 0.87);
  addLight(2, -1, 1, 0xfffcf2, 0.7);

  floor = new THREE.Mesh(
    new THREE.PlaneGeometry(9, 9),
    new THREE.ShadowMaterial({ opacity: 0.105, color: 0x173046, transparent: true, depthWrite: false })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.001;
  floor.receiveShadow = true;
  floor.renderOrder = -1;
  scene.add(floor);

  controls.addEventListener('change', () => {
    draw();
  });

  function showError() {
    if (errorEl) errorEl.hidden = false;
    if (loadEl) loadEl.hidden = true;
  }

  function requestRender() {
    pending = true;
    if (!raf) raf = requestAnimationFrame(tick);
  }

  function tick(now) {
    raf = 0;
    pending = false;
    let keepGoing = false;

    if (tween) {
      const k = Math.min(1, (now - tween.t0) / tween.dur);
      const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      camera.position.lerpVectors(tween.fromPos, tween.toPos, e);
      controls.target.lerpVectors(tween.fromTarget, tween.toTarget, e);
      viewSize[0] = THREE.MathUtils.lerp(tween.fromSize[0], tween.toSize[0], e);
      viewSize[1] = THREE.MathUtils.lerp(tween.fromSize[1], tween.toSize[1], e);
      camera.zoom = THREE.MathUtils.lerp(tween.fromZoom, tween.toZoom, e);
      controls.update();
      resize(false);
      if (k >= 1) tween = null;
      else keepGoing = true;
    }

    if (state.autoRotate && !state.isolated && !tween) {
      controls.update();
      keepGoing = true;
    }

    draw();
    if (keepGoing && !raf) raf = requestAnimationFrame(tick);
  }

  function resize(redraw = true) {
    const w = Math.max(1, canvasHost.clientWidth);
    const h = Math.max(1, canvasHost.clientHeight);
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.setSize(w, h, false);
    const aspect = w / h;
    const fh = Math.max(viewSize[0] / aspect, viewSize[1]);
    camera.left = -fh * aspect / 2;
    camera.right = fh * aspect / 2;
    camera.top = fh / 2;
    camera.bottom = -fh / 2;
    camera.updateProjectionMatrix();
    if (redraw) draw();
  }

  function draw() {
    if (!renderer) return;
    if (pending) {
      renderer.shadowMap.needsUpdate = true;
      pending = false;
    }
    const def = VIEWS[state.viewName] || VIEWS.all;
    const groupsVisible = state.groups;
    // Hide the floor when looking up from below, isolating, capturing clean figures, or in close-up gadget views.
    const below = camera.position.y < controls.target.y - 0.0001;
    floor.visible = !state.isolated && !below && !def.noFloor && !(state.viewName === 'gimbal') && !(state.viewName === 'gear' && groupsVisible[0] === false && false);
    renderer.render(scene, camera);
  }

  function updateShadow() {
    renderer.shadowMap.needsUpdate = true;
  }

  function getGroupChildren() {
    return groups;
  }

  function applyLayerVisibility() {
    // In normal mode, mesh visibility follows its group. In isolate mode it is handled separately.
    if (state.isolated) return;
    parts.forEach(p => { p.mesh.visible = state.groups[p.groupIndex]; });
    floor.visible = false;
    updateShadow();
  }

  function applyTransforms() {
    parts.forEach(p => {
      const off = offsetFor(p, state.explode, state.detach);
      p.mesh.position.copy(off);
    });
    updateShadow();
  }

  function setLayers(next) {
    state.groups = next.map(Boolean);
    applyLayerVisibility();
    refreshLayerUi();
    draw();
    emit();
  }

  function refreshLayerUi() {
    mount.querySelectorAll('[data-layer]').forEach(input => {
      const i = Number(input.dataset.layer);
      input.checked = state.groups[i];
    });
    const slider = $('#v-explode', mount);
    if (slider && document.activeElement !== slider) slider.value = String(Math.round(state.explode * 100));
    const out = $('#v-explode-out', mount);
    if (out) out.textContent = `${Math.round(state.explode * 100)}%`;
    const detachBtn = $('#v-detach', mount);
    if (detachBtn) {
      detachBtn.setAttribute('aria-pressed', state.detach ? 'true' : 'false');
      const label = detachBtn.querySelector('b');
      const sub = detachBtn.querySelector('small');
      if (label) label.textContent = state.detach ? pick('Raise gimbal head','升起云台') : pick('Lower gimbal head','下移云台');
      if (sub) sub.textContent = state.detach ? pick('Slide it back into the receiver dock','将云台装回固定座') : pick('Slide it out of the receiver dock','从固定座中移出云台');
    }
    const rotBtn = $('#v-rotate', mount);
    if (rotBtn) rotBtn.setAttribute('aria-pressed', state.autoRotate ? 'true' : 'false');
    mount.querySelectorAll('[data-view-chip]').forEach(btn => {
      const on = !state.isolated && btn.dataset.viewChip === state.viewName && state.explode === 0 && !state.detach;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const stageView = $('#v-stage-view', mount);
    if (stageView) {
      let title = state.isolated ? pick('Isolated part','零件特写') : (VIEWS[state.viewName]?.label || pick('Custom mix','自选组件'));
      if (!state.isolated && state.detach) title = pick('Gimbal lowered','云台已下移');
      if (!state.isolated && state.explode > 0) title += ` · ${Math.round(state.explode * 100)}%${pick(' exploded',' 分解')}`;
      stageView.textContent = title;
    }
  }

  function emit() {
    if (onStateChange) onStateChange({ ...state, groups: [...state.groups] });
  }

  function clearHighlight() {
    if (state.selected) {
      state.selected.mesh.material.emissive.setHex(0x000000);
      state.selected.mesh.material.emissiveIntensity = 1;
    }
  }

  function highlight(part) {
    if (!part) return;
    part.mesh.material.emissive.setHex(0x0a8a83);
    part.mesh.material.emissiveIntensity = 0.55;
  }

  function cameraFor(def) {
    const target = new THREE.Vector3().fromArray(def.target);
    const dir = new THREE.Vector3().fromArray(def.eye).normalize().multiplyScalar(4);
    return { pos: target.clone().add(dir), target };
  }

  function setCameraInstant(def) {
    const { pos, target } = cameraFor(def);
    controls.target.copy(target);
    camera.position.copy(pos);
    camera.zoom = 1;
    viewSize = [def.w, def.h];
    controls.update();
    resize(false);
  }

  function setCameraTween(def, dur = 520) {
    const { pos, target } = cameraFor(def);
    tween = {
      t0: performance.now(), dur,
      fromPos: camera.position.clone(), toPos: pos,
      fromTarget: controls.target.clone(), toTarget: target,
      fromSize: [...viewSize], toSize: [def.w, def.h],
      fromZoom: camera.zoom, toZoom: 1
    };
    requestRender();
  }

  function fitToBox(box, pad = 1.6, direction = null, animate = false) {
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const dim = Math.max(size.x, size.y, size.z, 0.02) * pad;
    const dir = direction ? direction.clone().normalize() : camera.position.clone().sub(controls.target).normalize();
    const target = center;
    const pos = target.clone().add(dir.multiplyScalar(4));
    const def = { target: target.toArray(), w: dim, h: dim * 0.82 };
    if (animate) {
      // Write target into def; tween expects w/h only.
      tween = {
        t0: performance.now(), dur: 460,
        fromPos: camera.position.clone(), toPos: pos,
        fromTarget: controls.target.clone(), toTarget: target,
        fromSize: [...viewSize], toSize: [def.w, def.h],
        fromZoom: camera.zoom, toZoom: 1
      };
      requestRender();
    } else {
      controls.target.copy(target);
      camera.position.copy(pos);
      camera.zoom = 1;
      viewSize = [def.w, def.h];
      controls.update();
      resize(false);
    }
  }

  function clearSelectionVisual() {
    clearHighlight();
    state.selected = null;
    renderInfoCard();
  }

  function exitIsolate({ restoreSelection = true } = {}) {
    if (!state.isolated) return;
    const ctx = isolateCtx;
    if (ctx.color && state.selected) state.selected.mesh.material.color.copy(ctx.color);
    state.isolated = false;
    isolateCtx = null;
    state.viewName = ctx.viewName;
    state.groups = [...ctx.groups];
    state.explode = ctx.explode;
    state.detach = ctx.detach;
    applyLayerVisibility();
    applyTransforms();
    controls.target.copy(ctx.target);
    camera.position.copy(ctx.pos);
    camera.zoom = ctx.zoom;
    viewSize = [...ctx.size];
    controls.update();
    resize(false);
    if (restoreSelection && ctx.selected && ctx.selected.mesh.visible) {
      state.selected = ctx.selected;
      highlight(state.selected);
    } else {
      state.selected = null;
    }
    refreshLayerUi();
    renderInfoCard();
    draw();
    emit();
  }

  function enterIsolate(part) {
    if (!state.isolated) {
      isolateCtx = {
        viewName: state.viewName,
        groups: [...state.groups],
        explode: state.explode,
        detach: state.detach,
        target: controls.target.clone(),
        pos: camera.position.clone(),
        zoom: camera.zoom,
        size: [...viewSize],
        selected: state.selected
      };
    }
    state.isolated = true;
    clearHighlight();
    parts.forEach(p => { p.mesh.visible = p === part; });
    floor.visible = false;
    updateShadow();
    const box = new THREE.Box3().setFromObject(part.mesh);
    box.expandByScalar(0.008);
    const face = part.raw.startsWith('motor_mount') ? new THREE.Vector3(0.38, 0.45, 1) : null;
    if (face) {
      // Lighten the dark mount while inspecting the four webs around its bore.
      isolateCtx.color = part.mesh.material.color.clone();
      part.mesh.material.color.setHex(0x84aebf);
    }
    fitToBox(box, 1.6, face, false);
    if (face) {
      // Keep the face clear of the part card on narrow screens.
      const shift = new THREE.Vector3(canvasHost.clientWidth < 620 ? 0 : -0.012, -0.010, 0)
        .applyQuaternion(camera.quaternion);
      controls.target.add(shift);
      camera.position.add(shift);
      controls.update();
    }
    state.selected = part;
    renderInfoCard();
    refreshLayerUi();
    draw();
    emit();
  }

  function selectPart(part, { zoom = false, isolate = false } = {}) {
    if (!part) return;
    if (state.isolated) exitIsolate({ restoreSelection: false });
    if (state.selected && state.selected !== part) clearHighlight();
    if (!state.groups[part.groupIndex]) {
      state.groups[part.groupIndex] = true;
      applyLayerVisibility();
      refreshLayerUi();
    }
    state.selected = part;
    highlight(part);
    if (isolate) {
      enterIsolate(part);
    } else if (zoom) {
      const box = new THREE.Box3().setFromObject(part.mesh);
      const size = box.getSize(new THREE.Vector3());
      const pad = Math.max(2.3, 0.17 / Math.max(Math.max(size.x, size.y, size.z), 0.02));
      const cappedPad = Math.min(Math.max(2.3, pad * 0.65), 9);
      fitToBox(box, cappedPad, null, true);
      renderInfoCard();
      draw();
    } else {
      renderInfoCard();
      draw();
    }
    emit();
  }

  function clearSelection() {
    if (state.isolated) {
      exitIsolate({ restoreSelection: false });
      return;
    }
    clearHighlight();
    state.selected = null;
    renderInfoCard();
    draw();
    emit();
  }

  function renderInfoCard() {
    const card = $('#v-part', mount);
    const part = state.selected;
    if (!card) return;
    if (!part) {
      card.hidden = true;
      card.classList.remove('is-visible');
      return;
    }
    card.hidden = false;
    requestAnimationFrame(() => card.classList.add('is-visible'));
    const groupEl = $('#v-part-group', card);
    if (groupEl) {
      groupEl.textContent = GROUP_LABELS[part.groupIndex];
      groupEl.style.setProperty('--dot', GROUP_COLORS[part.groupIndex]);
    }
    const nameEl = $('#v-part-name', card);
    if (nameEl) nameEl.textContent = part.name;
    const descEl = $('#v-part-desc', card);
    if (descEl) descEl.textContent = part.desc;
    const isoBtn = $('#v-isolate', card);
    if (isoBtn) isoBtn.textContent = state.isolated ? pick('Return to view','返回整体视图') : pick('Isolate part','单独查看');
  }

  function applyView(name, opts = {}) {
    const def = VIEWS[name] || VIEWS.all;
    const canonical = VIEWS[name] ? name : 'all';
    if (state.isolated) exitIsolate({ restoreSelection: false });
    clearHighlight();
    state.selected = null;
    renderInfoCard();
    state.viewName = name;
    if (opts.groups) state.groups = opts.groups.map(Boolean);
    else state.groups = def.groups.map(Boolean);
    state.explode = opts.explode !== undefined ? opts.explode : (def.explode || 0);
    state.detach = opts.detach !== undefined ? !!opts.detach : false;
    if (opts.autoRotate !== undefined) state.autoRotate = !!opts.autoRotate;
    controls.autoRotate = state.autoRotate;
    applyLayerVisibility();
    applyTransforms();
    refreshLayerUi();
    if (opts.instant) {
      tween = null;
      setCameraInstant(def);
    } else {
      setCameraTween(def, opts.duration || 560);
    }
    renderInfoCard();
    draw();
    emit();
  }

  function returnToMainView(name) {
    // Ignore non-interactive capture presets in the chip row.
    return VIEWS[name] ? name : 'all';
  }

  // -------------------------------------------------------------------------
  // Model loading
  // -------------------------------------------------------------------------
  async function fetchModel(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Model request failed: ${res.status}`);
    const total = Number(res.headers.get('content-length')) || 0;
    if (!res.body || !res.body.getReader) {
      const ab = await res.arrayBuffer();
      return new Uint8Array(ab);
    }
    const reader = res.body.getReader();
    const chunks = [];
    let loaded = 0;
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      chunks.push(value);
      loaded += value.length;
      const pct = total ? Math.min(100, Math.round(loaded / total * 100)) : 0;
      if (loadBar) loadBar.style.width = `${Math.max(6, pct)}%`;
      if (loadText) loadText.textContent = total ? pick('Loading 3D model','正在加载三维模型') + ` · ${pct}%` : pick('Loading 3D model…','正在加载三维模型…');
    }
    const bytes = new Uint8Array(loaded);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
    return bytes;
  }

  function parseGlb(raw) {
    const dv = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
    const jsonLen = dv.getUint32(12, true);
    const gl = JSON.parse(new TextDecoder().decode(new Uint8Array(raw.buffer, raw.byteOffset + 20, jsonLen)));
    const binStart = raw.byteOffset + 20 + jsonLen + 8;

    function attribute(index) {
      const acc = gl.accessors[index];
      const bv = gl.bufferViews[acc.bufferView];
      const comps = acc.type === 'VEC3' ? 3 : 1;
      const Arr = acc.type === 'VEC3' ? Float32Array : Uint32Array;
      const byteOffset = binStart + (bv.byteOffset || 0) + (acc.byteOffset || 0);
      return new THREE.BufferAttribute(new Arr(raw.buffer, byteOffset, acc.count * comps), comps);
    }

    for (let gi = 0; gi < 4; gi++) {
      const gNode = gl.nodes[gi + 1];
      const grp = new THREE.Group();
      grp.name = gNode.name;
      scene.add(grp);
      groups.push(grp);
      for (const nodeIndex of gNode.children) {
        const node = gl.nodes[nodeIndex];
        const prim = gl.meshes[node.mesh].primitives[0];
        const pbr = gl.materials[prim.material].pbrMetallicRoughness;
        const geom = new THREE.BufferGeometry();
        geom.setAttribute('position', attribute(prim.attributes.POSITION));
        geom.setAttribute('normal', attribute(prim.attributes.NORMAL));
        geom.setIndex(attribute(prim.indices));
        geom.computeBoundingBox();
        geom.computeBoundingSphere();
        const mat = new THREE.MeshStandardMaterial({
          color: new THREE.Color(pbr.baseColorFactor[0], pbr.baseColorFactor[1], pbr.baseColorFactor[2]),
          metalness: (pbr.metallicFactor || 0) * 0.55,
          roughness: pbr.roughnessFactor !== undefined ? pbr.roughnessFactor : 0.5,
          side: THREE.DoubleSide
        });
        const mesh = new THREE.Mesh(geom, mat);
        mesh.name = node.name;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        grp.add(mesh);
        const center = new THREE.Vector3();
        const box = new THREE.Box3().setFromBufferAttribute(geom.getAttribute('position'));
        box.getCenter(center);
        const en = lookupPart(node.name, gi);
        const cn = chinesePart(node.name) || en;
        const meta = pick(en,cn);
        const part = { raw: node.name, alternate: zh ? en.name : cn.name, name: meta.name, desc: meta.desc, groupIndex: gi, mesh, center, box };
        mesh.userData.part = part;
        parts.push(part);
      }
    }
  }

  // -------------------------------------------------------------------------
  // UI wiring
  // -------------------------------------------------------------------------
  mount.querySelectorAll('[data-layer]').forEach(input => {
    input.addEventListener('change', () => {
      if (state.isolated) return;
      const next = [...state.groups];
      next[Number(input.dataset.layer)] = input.checked;
      state.groups = next;
      // A custom layer mix is no longer a preset view.
      state.viewName = 'custom';
      applyLayerVisibility();
      refreshLayerUi();
      draw();
      emit();
    });
  });

  const explodeSlider = $('#v-explode', mount);
  if (explodeSlider) {
    explodeSlider.addEventListener('input', () => {
      const v = Math.max(0, Math.min(1, Number(explodeSlider.value) / 100));
      state.explode = v;
      if (state.isolated) exitIsolate({ restoreSelection: true });
      applyTransforms();
      refreshLayerUi();
      draw();
      emit();
    });
  }

  const detachBtn = $('#v-detach', mount);
  if (detachBtn) {
    detachBtn.addEventListener('click', () => {
      if (state.isolated) exitIsolate({ restoreSelection: true });
      state.detach = !state.detach;
      if (state.detach && !state.groups[1]) {
        state.groups[1] = true;
        applyLayerVisibility();
      }
      applyTransforms();
      refreshLayerUi();
      draw();
      emit();
    });
  }

  mount.querySelectorAll('[data-view-chip]').forEach(btn => {
    btn.addEventListener('click', () => {
      applyView(btn.dataset.viewChip);
      closeLayersOnMobile();
    });
  });

  const rotateBtn = $('#v-rotate', mount);
  if (rotateBtn) {
    rotateBtn.addEventListener('click', () => {
      state.autoRotate = !state.autoRotate;
      controls.autoRotate = state.autoRotate;
      refreshLayerUi();
      requestRender();
      emit();
    });
  }

  const resetBtn = $('#v-reset', mount);
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.autoRotate = false;
      controls.autoRotate = false;
      applyView('all');
    });
  }

  const fullscreenBtn = $('#v-fullscreen', mount);
  if (fullscreenBtn) {
    fullscreenBtn.addEventListener('click', () => {
      state.fullscreen = !state.fullscreen;
      mount.classList.toggle('is-fullscreen', state.fullscreen);
      document.body.classList.toggle('viewer-fullscreen', state.fullscreen);
      fullscreenBtn.setAttribute('aria-pressed', state.fullscreen ? 'true' : 'false');
      fullscreenBtn.setAttribute('aria-label', state.fullscreen ? pick('Exit full screen','退出全屏') : pick('Full screen','全屏'));
      const label = fullscreenBtn.querySelector('span');
      if (label) label.textContent = state.fullscreen ? pick('Exit full screen','退出全屏') : pick('Full screen','全屏');
      if (state.fullscreen) mount.focus({ preventScroll: true });
      requestAnimationFrame(() => { resize(false); draw(); });
    });
  }

  const layersBtn = $('#v-layers-toggle', mount);
  const layersPanel = $('#v-layers', mount);
  function closeLayersOnMobile() {
    if (window.matchMedia('(max-width: 820px)').matches) {
      layersPanel.classList.remove('is-open');
      if (layersBtn) layersBtn.setAttribute('aria-expanded', 'false');
    }
  }
  if (layersBtn && layersPanel) {
    layersBtn.addEventListener('click', () => {
      const open = layersPanel.classList.toggle('is-open');
      layersBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Part info card actions
  const isolateBtn = $('#v-isolate', mount);
  if (isolateBtn) {
    isolateBtn.addEventListener('click', () => {
      if (state.isolated) exitIsolate({ restoreSelection: true });
      else if (state.selected) enterIsolate(state.selected);
      draw();
      emit();
    });
  }
  const closePartBtn = $('#v-part-close', mount);
  if (closePartBtn) closePartBtn.addEventListener('click', clearSelection);
  const zoomPartBtn = $('#v-zoom-part', mount);
  if (zoomPartBtn) zoomPartBtn.addEventListener('click', () => {
    if (state.selected) selectPart(state.selected, { zoom: true });
  });

  // Search
  const searchInput = $('#v-search-input', mount);
  const searchResults = $('#v-search-results', mount);
  let searchIndex = -1;
  function renderSearchResults() {
    if (!searchInput || !searchResults) return;
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      searchResults.hidden = true;
      searchResults.innerHTML = '';
      searchIndex = -1;
      return;
    }
    const hits = parts
      .map(p => {
        const n = p.name.toLowerCase();
        const r = p.raw.toLowerCase();
        const alias = p.alternate.toLowerCase();
        let score = 0;
        if (n === q || r === q || alias === q) score = 100;
        else if (n.startsWith(q) || r.startsWith(q) || alias.startsWith(q)) score = 70;
        else if (n.includes(q) || r.includes(q) || alias.includes(q)) score = 40;
        return { p, score };
      })
      .filter(x => x.score > 0)
      .sort((a, b) => b.score - a.score || a.p.raw.localeCompare(b.p.raw))
      .slice(0, 8);
    if (!hits.length) {
      searchResults.innerHTML = '<div class="v-search-empty">' + pick('No part matches that name.','未找到匹配的零件。') + '</div>';
      searchResults.hidden = false;
      searchIndex = -1;
      return;
    }
    searchResults.innerHTML = hits.map(({ p }, i) => `
      <button type="button" class="v-search-item" data-part-index="${parts.indexOf(p)}" role="option">
        <span class="v-search-dot" style="background:${GROUP_COLORS[p.groupIndex]}"></span>
        <span class="v-search-name">${p.name}</span>
        <span class="v-search-group">${GROUP_SHORT[p.groupIndex]}</span>
      </button>`).join('');
    searchResults.hidden = false;
    searchIndex = 0;
    searchResults.querySelectorAll('.v-search-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const part = parts[Number(btn.dataset.partIndex)];
        pickSearchPart(part);
      });
    });
  }
  function pickSearchPart(part) {
    if (!part) return;
    searchInput.value = '';
    searchResults.hidden = true;
    searchIndex = -1;
    searchInput.blur();
    selectPart(part, { zoom: true });
  }
  function highlightSearchItem(dir) {
    if (!searchResults || searchResults.hidden) return;
    const items = [...searchResults.querySelectorAll('.v-search-item')];
    if (!items.length) return;
    searchIndex = (searchIndex + dir + items.length) % items.length;
    items.forEach((el, i) => el.classList.toggle('is-active', i === searchIndex));
    items[searchIndex].scrollIntoView({ block: 'nearest' });
  }
  if (searchInput) {
    searchInput.addEventListener('input', renderSearchResults);
    searchInput.addEventListener('focus', () => { if (searchInput.value.trim()) renderSearchResults(); });
    searchInput.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') { e.preventDefault(); highlightSearchItem(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); highlightSearchItem(-1); }
      else if (e.key === 'Enter') {
        e.preventDefault();
        const items = [...searchResults.querySelectorAll('.v-search-item')];
        const target = items[searchIndex >= 0 ? searchIndex : 0];
        if (target) pickSearchPart(parts[Number(target.dataset.partIndex)]);
      } else if (e.key === 'Escape') {
        searchInput.value = '';
        searchResults.hidden = true;
        searchInput.blur();
      }
    });
  }
  document.addEventListener('pointerdown', e => {
    if (searchResults && !searchResults.hidden && !e.target.closest('.v-search')) {
      searchResults.hidden = true;
    }
  });

  // Picking
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downAt = null;
  renderer.domElement.addEventListener('pointerdown', e => {
    downAt = { x: e.clientX, y: e.clientY, button: e.button };
    if (state.autoRotate) {
      // Keep auto-rotate state but stop motion while the user is dragging.
      controls.autoRotate = false;
    }
  });
  renderer.domElement.addEventListener('pointerup', e => {
    if (state.autoRotate) controls.autoRotate = true;
    if (!downAt || e.button !== 0) { downAt = null; return; }
    const moved = Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y);
    downAt = null;
    if (moved > 5) return;
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const visibleParts = parts.filter(p => p.mesh.visible && p.mesh.parent.visible);
    const hit = raycaster.intersectObjects(visibleParts.map(p => p.mesh), false)[0];
    if (state.isolated) {
      if (!hit) { exitIsolate({ restoreSelection: false }); draw(); return; }
      return;
    }
    if (hit && hit.object.userData.part) {
      selectPart(hit.object.userData.part);
    } else {
      clearSelection();
    }
  });

  // Hover cursor feedback
  renderer.domElement.addEventListener('pointermove', e => {
    if (downAt) return;
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const visibleParts = parts.filter(p => p.mesh.visible && p.mesh.parent.visible);
    const hit = raycaster.intersectObjects(visibleParts.map(p => p.mesh), false)[0];
    renderer.domElement.style.cursor = hit && !state.isolated ? 'pointer' : 'grab';
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (state.fullscreen) {
        fullscreenBtn && fullscreenBtn.click();
      } else if (searchResults && !searchResults.hidden) {
        searchResults.hidden = true;
      } else if (state.isolated) {
        exitIsolate({ restoreSelection: true });
        draw();
      } else if (state.selected) {
        clearSelection();
      }
    }
  });

  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(() => resize()).observe(canvasHost);
  }
  window.addEventListener('resize', () => resize());

  // Initial scene so the stage is ready before the model streams in.
  setCameraInstant(VIEWS.all);
  refreshLayerUi();
  draw();

  // Load + build
  let modelReady = false;
  try {
    const raw = await fetchModel(MODEL_URL);
    if (loadText) loadText.textContent = pick('Building scene…','正在构建模型…');
    if (loadBar) loadBar.style.width = '90%';
    parseGlb(raw);
    applyLayerVisibility();
    applyTransforms();
    refreshLayerUi();
    updateShadow();
    draw();
    modelReady = true;
  } catch (err) {
    console.error(err);
    showError();
    throw err;
  }

  // Small delay so the final frame lands before revealing.
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  if (loadEl) { loadEl.classList.add('is-done'); setTimeout(() => { loadEl.hidden = true; }, 320); }
  mount.classList.add('is-ready');
  emit();

  const api = {
    views: VIEWS,
    getState: () => ({ ...state, groups: [...state.groups], ready: modelReady }),
    applyView,
    setExplode(v) {
      state.explode = Math.max(0, Math.min(1, v));
      applyTransforms();
      refreshLayerUi();
      draw();
      emit();
    },
    setDetach(v) {
      state.detach = !!v;
      if (state.detach && !state.groups[1]) state.groups[1] = true;
      applyLayerVisibility();
      applyTransforms();
      refreshLayerUi();
      draw();
      emit();
    },
    selectPartByRaw(raw) {
      const part = parts.find(p => p.raw === raw);
      if (part && raw.startsWith('motor_mount')) {
        applyView('airframe', { instant: true, autoRotate: false });
        selectPart(part, { isolate: true });
      } else if (part) selectPart(part, { zoom: true });
      return part;
    },
    clearSelection,
    enterIsolate,
    exitIsolate,
    search: pickSearchPart,
    parts,
    refreshUi: refreshLayerUi,
    draw,
    resize
  };
  return api;
}
