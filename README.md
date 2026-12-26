# Falcon V2 · Revision D — Interactive Assembly Guide

**Live guide (share this link):** <https://evanprogramming.github.io/falcon-v2-assembly-guide/>

Public static website for building the modified Titan Dynamics Falcon V2 (Revision D): printed airframe, dockable light-frame dual-camera gimbal, fixed wheeled landing gear, electronics, wiring and bench checks.

## Share it

- The guide is hosted free on **GitHub Pages** from the public repo [`EvanProgramming/falcon-v2-assembly-guide`](https://github.com/EvanProgramming/falcon-v2-assembly-guide). Anyone can open the link in a browser — phone, tablet or computer — with nothing to install.
- Every push to `main` redeploys automatically through `.github/workflows/pages.yml` (no build step; the whole folder is uploaded as the site).
- Link previews use the Open Graph / Twitter tags in `index.html` and the 1200 × 630 card `assets/img/og-card.png`.
- The footer of the page links to the live URL, so a downloaded copy still points people online.
- To update the site: edit the files, commit, and `git push` (or run **Actions → Deploy guide to GitHub Pages → Run workflow** in GitHub).

## Run it locally

The site uses ES modules and loads a local GLB file, so open it through a small local server rather than double-clicking `index.html`.

```bash
cd "/Users/evangong/Documents/Conrad Challenge/falcon-v2-assembly-guide"
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8765/>. On macOS you can also double-click `start.command`.

Everything is self-hosted (Three.js, fonts, images, model, downloads). After the page loads, no internet connection is needed.

## What is in the guide

| Part | What it covers |
| --- | --- |
| Overview | Revision D system map and what changed from the B kit |
| 3D model | All 200 parts in four layers; views, explode, gimbal detach, search, picking, isolate, fullscreen |
| Prepare | 51-job print plan with filter/search, PETG callout (17 high-temp parts), filament profiles, hardware BOM, tools |
| Airframe | 9 steps — PETG mounts & bay covers feature, inserts, wing spar set, hinges, spine + fixed receiver, tail, close-out, component & wiring plan; carbon map and six-point sign-off |
| Gimbal | 8 steps — dock, yaw fork, pitch drum, idler, RGB, thermal, IMU/loom, cowl and bench test |
| Gear | 7 steps — carbon cuts, V-frames, axles/wheels, tailwheel, steering servo, final checks |
| Finish | 5 steps — propulsion/wiring, controls, gimbal bench test, weigh-in calculator, ground roll |
| Files | CAD, manuals, BOM/cut CSVs, print list, and P1S/P2S profile starters |

Build progress covers 31 steps and is saved in the browser (`localStorage`); use **Reset progress** in the footer to clear it.

## Files

- `index.html` — page content and layout
- `styles.css` — styles
- `app.js` — progress tracking, print table, mass calculator, lightbox, navigation, 3D viewer hooks
- `viewer.js` — WebGL 3D explorer
- `data.js` — print-plan rows (`PRINT_PARTS`)
- `assets/` — images, stills, fonts, `Falcon_V2_D.glb`, and downloadable reference files
- `assets/img/airframe/` — airframe figures: PETG parts plate, exploded spine, gimbal dock close-up, and the wing-spar, tail and wiring diagrams (SVG)
- `vendor/three/` — Three.js 0.160.1 and OrbitControls (MIT)

## Editing

- Print jobs live in `data.js`; checklist steps are the `.step-input[data-step]` inputs in `index.html` with chapter lists in `app.js` (`CHAPTER_STEPS`, `TOTAL_STEPS`).
- The mass calculator defaults and ceiling are constants near the top of the calculator section in `app.js` (`MASS_DEFAULTS`, `MASS_CEILING`).
- Parts, materials, and raw names used by "Inspect in 3D" buttons come from `viewer.js` (`PARTS`).
- The 3MF files are B-era profile starters; skip old plate 41 (the servo cradle) because Revision D has no printed gear parts.
