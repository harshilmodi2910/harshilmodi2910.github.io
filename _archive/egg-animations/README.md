# Egg animations (archived, not used on the site)

Three versions of an intro animation where the portrait hatches out of an egg.
They are kept here for reference only. Jekyll skips folders that start with `_`,
so nothing in this folder is published.

## 1. Flat SVG egg — `1-flat-svg-egg/`
The egg wobbles, a zigzag crack draws across it, the top flies off, shards scatter
with a flash and the portrait springs up out of the bottom half (about 2.4s).
Pure SVG + CSS, no libraries.

- `index.md.patch`: the SVG egg and the small script that starts the hatch,
  placed inside `.photo-blob` right after the portrait SVG.
- `style.css.patch`: the `.egg-*` styles and keyframes.

Originally commit `6177471`.

## 2. Real-time 3D egg — `2-3d-egg/`
A three.js egg built in the browser (speckled shell, thick broken pieces). It rocks,
a glowing seam spreads round it, then it bursts: the cap spins away, chips and
sparks fly and the portrait springs up. The flat SVG egg (version 1) stays as the
fallback when WebGL is not available, so it needs version 1 in place too.

- `egg3d.js`: goes in `assets/js/`. Needs three.js and
  `assets/three/addons/RoomEnvironment.js` (both already in the repo).
- `index-and-style.patch`: the module script in `index.md`'s front matter that
  mounts it, the hook in the hatch script, and the canvas styles. Applies on top of version 1.

Originally commit `17882fe`.

## 3. Hen and chick — `3-hen-and-chick/`
Version 2 with a story (about 8s): a hen walks in, lays the egg with a puff of
feathers and walks off; as it cracks, a chick lifts the cap on its head and peeks
out, then hops out beside the portrait when the shell bursts. The canvas is three
times the portrait's width, and `.hero` clips it sideways.

- `egg3d.js`: replaces version 2's `assets/js/egg3d.js`.
- `index-and-style.patch`: the small `index.md` and `style.css` changes on top of version 2.

Originally commit `6c57e3d` (branch `feature/chicken-egg`).

## Bringing one back
The patches are `git show` output. From the repo root, `git apply` them in order
(1, then 2, then 3) and copy the matching `egg3d.js` into `assets/js/`.
The site may have changed since then, so expect to fix up the context by hand.
