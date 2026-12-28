# Falcon V2 · Revision D + E2 · Interactive Assembly Guide

[English](https://evanprogramming.github.io/falcon-v2-assembly-guide/?lang=en) · [简体中文](https://evanprogramming.github.io/falcon-v2-assembly-guide/?lang=zh-CN)

在页面顶部切换语言。零件库存保存在当前浏览器中，两种语言共用同一份记录。[云台装配](https://evanprogramming.github.io/falcon-v2-assembly-guide/?lang=zh-CN#gimbal)和[技术手册](https://evanprogramming.github.io/falcon-v2-assembly-guide/reference.html?lang=zh-CN)均提供中文问答。下载文件和原图内的英文标注保留原样。

Use the language switch at the top of either page. The guide remembers your choice in this browser. A link with `?lang=zh-CN` or `?lang=en` opens in the specified language. Stage and part IDs stay the same across languages.

Start with the [assembly manual](https://evanprogramming.github.io/falcon-v2-assembly-guide/?lang=en&rev=e3a). Each chapter opens with existing prints, supplies, new prints and tools. Each step gives the parts to use before the illustrated instructions. Hands-on times are estimates and exclude printing and curing. Print the current chapter with the Print button. Expand **Parts and tools for all 10 chapters** on the first page to print the full parts list.

**Ask the guide** searches the local assembly notes and links to relevant tasks. It supports typed questions, suggested questions and follow-ups such as “What comes next?” It uses preset answers and keyword matching. There is no server, shared chat room or external AI service. Questions are kept in page memory and cleared on reload.

The [technical reference](https://evanprogramming.github.io/falcon-v2-assembly-guide/reference.html) includes the interactive model, print inventory, drawings and downloads.

For local use on macOS, open [start.command](start.command).

## E3 · PETG HF bench prototype

[English guide](https://evanprogramming.github.io/falcon-v2-assembly-guide/e3.html?lang=en&rev=e3a) · [简体中文说明](https://evanprogramming.github.io/falcon-v2-assembly-guide/e3.html?lang=zh-CN&rev=e3a) · [Offline kit](assets/files/Falcon_E3_kit.zip)

E3 has a separate manual. Never combine E2 instructions or loose pins with the E3 parts. CAD and slicer checks only. Keep the aircraft separately supported, wheels unloaded and steering disconnected. No taxiing, takeoff or landing.

## [Printer projects](https://evanprogramming.github.io/falcon-v2-assembly-guide/reference.html?lang=en&printer=U1&rev=e3a#slicer-projects)

Choose Snapmaker U1 or Creality Ender-3 V3 SE in Snapmaker Orca, Anycubic Kobra S1 or S1 Combo in Anycubic Slicer Next, or Bambu Lab A1, P1S or P2S in Bambu Studio. Open the matching 0.4 mm 3MF as a project and re-slice. The U1 and S1 slicers reported bed exclusion area warnings and support calculation messages on the D build. Verify boundaries, material assignments and support previews before printing. These are slicer checks only.

A1 and V3 SE ABS layouts are reference only. Use an ABS-capable printer for D plates 1–14 and E2. The V3 SE set omits both oversized main frames. Its three plates cover gauges and a clip, caps and clips, then the tail parts. See the U1 project for both full-size frames. Keep all parts at 100%. Use the correct PETG profile for the spool on plates 15–20 and for the mount kit.

## Fixed gear for the existing B P1S 65C r2 aircraft

[English mounting guide](https://evanprogramming.github.io/falcon-v2-assembly-guide/?lang=en&rev=e3a#gear) · [简体中文安装指南](https://evanprogramming.github.io/falcon-v2-assembly-guide/?lang=zh-CN&rev=e3a#gear)

**Unpowered fit check only.** Support the aircraft independently, remove the propellers and disconnect the battery. The 1.75 mm pins can slip through their 2.14 mm clip holes. Keep weight off the wheels. No rolling, powered steering, taxiing or flight. The DU-BRO 957 set screw requires compatible threadlocker. Do not substitute 416.

Keep the B shells and the existing D shopping list. Leave the carbon intact. For a new E2 set, open the [four-plate project](https://evanprogramming.github.io/falcon-v2-assembly-guide/reference.html?lang=en&printer=U1&rev=e3a#slicer-projects) and start with plate 1. For a previously printed E set, use the [carrier alone](https://evanprogramming.github.io/falcon-v2-assembly-guide/reference.html?lang=en&printer=U1&rev=e3a#slicer-projects). The [offline kit](assets/files/Falcon_E2_six_printers.zip) includes the projects for all six printers, the gear CAD and the bilingual guide.

## D airframe reference

For an existing D build, check the motor mounts. The earlier pair has slots. The updated pair has four round holes and a Ø13.8 mm bore. Reuse matching parts that pass inspection. The airframe shells, four bay covers, receiver and M2 gimbal carry over. Use the separate [E2 gear project](https://evanprogramming.github.io/falcon-v2-assembly-guide/reference.html?lang=en&printer=U1&rev=e3a#slicer-projects) on B P1S 65C r2 shells, starting with the first plate. The [complete kit](assets/files/Falcon_E2_six_printers.zip) includes the illustrated bilingual procedure. Keep gear carbon intact. With only 416, stop at unpowered dry fit. The 957 steering arm screw needs its specified threadlocker. Physical strength and retention remain unverified.

1. Open the [mount kit for your printer](https://evanprogramming.github.io/falcon-v2-assembly-guide/reference.html?lang=en&printer=U1&rev=e3a#slicer-projects), or use the [STL bundle](assets/files/Falcon_mounts_six_printers.zip). Read the [fit sheet](assets/files/Fit_check.pdf).
2. Use plate 1 to print gauge 00 in PETG HF. Check both unpowered motors with props removed. Never put the screws through the thin gauge. Check four M3 holes spaced 19 mm across both opposite pairs, a rotating diameter up to 13 mm and maximum projection of 12.3 mm towards the wing.
3. If both motors pass and the mounts are needed, use plate 2 for right 35 and left 36. Verify screw length, head clearance, load, heat and vibration on the actual assembly. The CAD contains the mounts but omits the motors. This is a prototype.

**P2S** · The slicer flagged <code>T65535</code> during the stock AMS unload sequence. Check the official printer profile, firmware and end sequence. Resolve the warning and review a fresh slice before printing.

Individual STL files in millimetres · [00 gauge](assets/files/00_motor_fit_gauge.stl) · [35 right](assets/files/35_right_source.stl) · [36 left](assets/files/36_left_mirror.stl)

### Full projects

Choose the [matching D project](https://evanprogramming.github.io/falcon-v2-assembly-guide/reference.html?lang=en&printer=U1&rev=e3a#slicer-projects) for a new aircraft. Each project includes the same gauge and mounts as the standalone kit. The two routes overlap.

| Full D plate | Part IDs | Contents |
| --- | --- | --- |
| 01–14 | 01–34 | ABS/ASA shells and control surfaces |
| 15 | 00, 37–40 | Fit gauge and four PETG HF bay covers |
| 16 | 35–36 | Revised PETG HF mounts |
| 17 | 41 | Fixed gimbal receiver in place of fuse4 |
| 18–20 | 42–51 | Ten gimbal head pieces |

In older guided B projects, part 41 on plate 16 was the gear servo cradle. Omit that cradle. B parts 42–52 map to D parts 41–51. The [parts CSV](assets/files/Falcon_V2_D_print_list.csv) uses Revision D IDs. The [plate CSV](assets/files/Falcon_V2_D_plates_six.csv) contains full plate time and filament estimates for both printers.


## Share it

- The guide is hosted free on **GitHub Pages** from the public repo [`EvanProgramming/falcon-v2-assembly-guide`](https://github.com/EvanProgramming/falcon-v2-assembly-guide). Anyone can open the link in a browser — phone, tablet or computer — with nothing to install.
- Every push to `main` redeploys automatically through `.github/workflows/pages.yml` (no build step; the whole folder is uploaded as the site).
- Link previews use the Open Graph / Twitter tags in `index.html` and the 1200 × 630 card `assets/img/og-card.png`.
- Use **Copy link** to copy the public URL of the selected stage. The link contains no personal progress or chat data.
- To update the site: edit the files, commit, and `git push` (or run **Actions → Deploy guide to GitHub Pages → Run workflow** in GitHub).

## Run it locally

The site uses ES modules and loads a local GLB file, so open it through a small local server rather than double-clicking `index.html`.

```bash
cd falcon-v2-assembly-guide
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8765/>. On macOS you can also double-click `start.command`.

All guide assets are self-hosted. Leave the local server running while using the local copy. Manufacturer links require an internet connection.

## What is in the guide

| Part | What it covers |
| --- | --- |
| Overview | Revision D system map and what changed from the B kit |
| 3D model | All 197 parts in four layers; views, explode, gimbal detach, search, picking, isolate, fullscreen |
| Prepare | 51 installed prints + 1 fit gauge, searchable checklist, plate estimates, profiles, hardware and tools |
| Airframe | 9 steps — PETG mounts & bay covers feature, inserts, wing spar set, hinges, spine + fixed receiver, tail, close-out, component & wiring plan; carbon map and six-point sign-off |
| Gimbal | 8 steps — dock, yaw fork, pitch drum, idler, RGB, thermal, IMU/loom, cowl and bench test |
| Gear | 7 steps — printed cuffs and locks, hollow frames, axles/wheels, tailwheel, steering servo, final checks |
| Finish | 5 steps — propulsion/wiring, controls, gimbal bench test, weigh-in calculator, supported fit check |
| Files | CAD, manuals, BOM CSVs, print list, and U1, S1, P1S, P2S, A1 and V3 SE projects and mount kits |

The optional D print inventory is saved in this browser. Assembly chapters can be read in order or opened directly.

## Files

- `index.html`, `assembly.css`, `assembly.js` and `manual.js` — illustrated chapters, material sources, bench time estimates and printable directions
- `locale.js` and `locale.css` handle the language choice, links and typography. The HTML files pair static copy with Chinese translations in `data-zh-*` attributes.
- `zh-stages.js`, `zh-reference.js`, `zh-answers.js` and `zh-parts.js` supply the Chinese instructions, reference steps, chat responses and part names.
- `stages.js` — the stage order, task IDs, short instructions, questions and drawing paths
- `ask.js`, `ask.css`, `guide-answers.js` and `reference-help.js` — in-browser question matching and the chat on both views
- `reference.html` — the detailed technical reference
- `styles.css` — styles
- `app.js` — print table, mass calculator, lightbox, navigation, 3D viewer hooks
- `viewer.js` — WebGL 3D explorer
- `data.js` — part rows (`PRINT_PARTS`) and full-project plate estimates (`PLATES`)
- `assets/` — images, stills, fonts, `Falcon_E2.glb`, and downloadable reference files
- `assets/img/airframe/` — airframe figures: PETG parts plate, exploded spine, gimbal dock close-up, and the wing-spar, tail and wiring diagrams (SVG)
- `vendor/three/` — Three.js 0.160.1 and OrbitControls (MIT)

## Editing

- Print settings and plate estimates live in `data.js`. Checklist steps are the `.step-input[data-step]` inputs in `reference.html` with chapter lists in `app.js` (`CHAPTER_STEPS`, `TOTAL_STEPS`).
- The mass calculator defaults and ceiling are constants near the top of the calculator section in `app.js` (`MASS_DEFAULTS`, `MASS_CEILING`).
- Parts, materials, and raw names used by "Inspect in 3D" buttons come from `viewer.js` (`PARTS`).
- The full 3MF filenames retain the original asset paths for existing links. The internal project titles and browser downloads identify Revision D. Each has 52 objects on 20 plates. Keep the mount kit and full project consistent when revising parts 00, 35 or 36.
- Bambu Studio 02.09.02.62 generated the baseline estimates. Plate totals include slicing allowances. Individual P1S model masses use positive extrusion on model paths, excluding support, brim, wipe and priming moves. The calculator excludes the gauge and adds the earlier 4,534.95 g allowance for equipment plus the 175.72 g gear estimate. The shell density setting changed from 1.07 to 1.04 g/cm³. Verify actual mass and balance with the installed equipment.
