// 3D hatching egg for the intro portrait, drawn with three.js.
//
// The egg is built in the browser (no model file): a real egg profile is swept
// around its axis, and the shell is cut along a zigzag crack into thick pieces
// (outer glossy shell, chalky inner wall and a broken edge joining them): the top
// cap, a ring of chips along the crack and the bottom cup. A speckled texture and
// a fine pore bump are painted into canvases.
//
// Timeline after play():
//   Laying (0-LAY): a hen scurries in, squats and strains, pops out the egg (with a
//   puff of feathers), hops, looks back at it, and walks off while the egg bounces
//   and rolls into place.
//   Hatching (from LAY): the egg rocks, a glowing seam spreads around it while light
//   builds up inside, it rocks harder, then a chick pushes the cap up on its head and
//   peeks out, looking left and right. Then the burst: the cap flies off spinning,
//   the chips scatter, sparks and a flash go out, the chick hops out and away, and the
//   portrait (the SVG beneath the canvas) springs up while the bottom cup sinks away.
//   Then everything is disposed.
// The hen and chick are built from simple shapes, like the egg (no model files).
//
// mountEgg(blob) returns null if WebGL is not available (index.md then falls back
// to the flat SVG egg), else { ready, play() }.
import * as THREE from 'three';
import { RoomEnvironment } from '../three/addons/RoomEnvironment.js';

const H = 0.7;        // half height of the egg
const R = 0.53;       // radius at the equator
const K = 0.13;       // how much narrower the top is than the bottom
const THICK = 0.955;  // inner wall, as a fraction of the outer size
const TEETH = 9;      // zigzag teeth around the crack
const GROUND = -0.82; // where the egg (and the hen and chick) stand
const EGG_S = 0.6;    // the egg's size next to the hen (the shell is built at 1)

// laying, in seconds from play()
const HEN_IN = 1.1;   // the hen has walked in
const SQUAT = 1.35;   // she squats and strains...
const POP = 2.0;      // ...and the egg pops out
const HEN_OFF = 3.05; // she walks off
const HEN_END = 4.1;  // and is gone
const LAY = 3.0;      // the hatching starts (she is still leaving)
// hatching, in seconds from LAY
const ROCK = 1.75;    // rocking and cracking end; the chick lifts the cap
const BURST = 2.75;   // the shell bursts
const END = BURST + 2.1;

// a point on the egg surface: theta 0 at the top pole, PI at the bottom
function eggPoint(theta, phi, s, out) {
    const c = Math.cos(theta);
    const r = R * Math.sin(theta) * (1 - K * c) * s;
    return out.set(r * Math.sin(phi), H * c * s, r * Math.cos(phi));
}

// deterministic jitter, so the crack is the same on every visit
function hash(n) { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function tri(x) { const f = x - Math.floor(x); return 1 - 4 * Math.abs(f - 0.5); } // -1..1

const MID = Math.acos(0.06); // crack height: a little above the middle
function crackTop(phi) {     // the main crack (cap above it)
    const t = phi / (Math.PI * 2) * TEETH;
    return MID + 0.11 * tri(t) + 0.03 * (hash(Math.floor(t * 2)) - 0.5);
}
function crackLow(phi) {     // lower edge of the ring of chips: the hole is ragged and wider
    const t = phi / (Math.PI * 2) * (TEETH + 4) + 0.37;
    return crackTop(phi) + 0.16 + 0.07 * tri(t) + 0.04 * hash(Math.floor(t * 3) + 9);
}

// A thick piece of shell between thetaA(phi) and thetaB(phi), phi in [p0, p1].
// Material groups: 0 = outer shell, 1 = inner wall and broken edges.
function shellPiece(p0, p1, thetaA, thetaB, cols, rows, edgeA, edgeB, sideEdges) {
    const pos = [], nrm = [], uv = [], idxOuter = [], idxInner = [];
    const v = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), n = new THREE.Vector3();
    const grid = (s) => {
        const start = pos.length / 3;
        for (let j = 0; j <= rows; j++) {
            for (let i = 0; i <= cols; i++) {
                const phi = p0 + (p1 - p0) * i / cols;
                const ta = thetaA(phi), tb = thetaB(phi);
                const th = ta + (tb - ta) * j / rows;
                eggPoint(th, phi, s, v);
                // analytic-ish normal from the surface tangents
                eggPoint(th + 1e-3, phi, s, a).sub(eggPoint(th - 1e-3, phi, s, n));
                eggPoint(th, phi + 1e-3, s, b).sub(eggPoint(th, phi - 1e-3, s, n));
                n.crossVectors(b, a).normalize();
                if (th < 0.01 || th > Math.PI - 0.01) n.set(0, Math.sign(Math.cos(th)), 0);
                if (s < 1) n.negate();
                pos.push(v.x, v.y, v.z); nrm.push(n.x, n.y, n.z);
                uv.push(phi / (Math.PI * 2), th / Math.PI);
            }
        }
        return start;
    };
    const o = grid(1), inn = grid(THICK), W = cols + 1;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const q = j * W + i;
        idxOuter.push(o + q, o + q + W, o + q + 1, o + q + 1, o + q + W, o + q + W + 1);
        idxInner.push(inn + q, inn + q + 1, inn + q + W, inn + q + 1, inn + q + W + 1, inn + q + W);
    }
    // broken edges: a strip joining the outer and inner rims along a boundary
    const strip = (list, flip) => {
        for (let k = 0; k < list.length - 1; k++) {
            const [q0, q1] = [list[k], list[k + 1]];
            const s = pos.length / 3;
            for (const q of [q0, q1]) {
                for (const base of [o, inn]) {
                    const p = (base + q) * 3;
                    pos.push(pos[p], pos[p + 1], pos[p + 2]);
                    nrm.push(0, 0, 0); uv.push(0, 0);
                }
            }
            // s: q0 outer, s+1: q0 inner, s+2: q1 outer, s+3: q1 inner
            if (flip) idxInner.push(s, s + 1, s + 2, s + 2, s + 1, s + 3);
            else idxInner.push(s, s + 2, s + 1, s + 2, s + 3, s + 1);
        }
    };
    const row = (j) => Array.from({ length: W }, (_, i) => j * W + i);
    const col = (i) => Array.from({ length: rows + 1 }, (_, j) => j * W + i);
    if (edgeA) strip(row(0), true);
    if (edgeB) strip(row(rows), false);
    if (sideEdges) { strip(col(0), false); strip(col(cols), true); }

    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex([...idxOuter, ...idxInner]);
    g.addGroup(0, idxOuter.length, 0);
    g.addGroup(idxOuter.length, idxInner.length, 1);
    // the edge strips got zero normals: give them face normals
    fixEdgeNormals(g, idxOuter.length);
    return g;
}
function fixEdgeNormals(g, from) {
    const p = g.attributes.position, n = g.attributes.normal, idx = g.index.array;
    const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3();
    for (let t = from; t < idx.length; t += 3) {
        const [i0, i1, i2] = [idx[t], idx[t + 1], idx[t + 2]];
        if (n.getX(i0) || n.getY(i0) || n.getZ(i0)) continue; // inner wall: already set
        A.fromBufferAttribute(p, i0); B.fromBufferAttribute(p, i1); C.fromBufferAttribute(p, i2);
        B.sub(A); C.sub(A); B.cross(C);
        if (B.lengthSq() < 1e-14) B.copy(A).normalize(); else B.normalize();
        for (const i of [i0, i1, i2]) n.setXYZ(i, B.x, B.y, B.z);
    }
}
// move a geometry's centre to its origin, so a piece spins about itself
function centre(g) {
    g.computeBoundingBox();
    const c = new THREE.Vector3(); g.boundingBox.getCenter(c);
    g.translate(-c.x, -c.y, -c.z);
    return c;
}

// speckled shell colour and pore bump, painted once
function shellTextures() {
    const w = 1024, h = 512;
    const col = document.createElement('canvas'); col.width = w; col.height = h;
    const cx = col.getContext('2d');
    const grad = cx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#f8efff'); grad.addColorStop(0.55, '#ecdffa'); grad.addColorStop(1, '#d9c6f0');
    cx.fillStyle = grad; cx.fillRect(0, 0, w, h);
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    // soft blotches, then sharp speckles (wrapped around the seam)
    for (let k = 0; k < 260; k++) {
        const x = rnd() * w, y = 30 + rnd() * (h - 60), big = rnd() < 0.18;
        const r = big ? 6 + rnd() * 12 : 1.2 + rnd() * 4;
        const hue = 258 + rnd() * 22, light = 34 + rnd() * 22;
        const alpha = big ? 0.18 + rnd() * 0.2 : 0.55 + rnd() * 0.4;
        for (const dx of [0, -w, w]) {
            const gr = cx.createRadialGradient(x + dx, y, 0, x + dx, y, r);
            gr.addColorStop(0, `hsla(${hue},55%,${light}%,${alpha})`);
            gr.addColorStop(1, `hsla(${hue},55%,${light}%,0)`);
            cx.fillStyle = gr;
            cx.beginPath(); cx.ellipse(x + dx, y, r * (1 + rnd() * 0.6), r, rnd() * 3, 0, Math.PI * 2); cx.fill();
        }
    }
    const bump = document.createElement('canvas'); bump.width = w; bump.height = h;
    const bx = bump.getContext('2d');
    const img = bx.createImageData(w, h);
    for (let i = 0; i < w * h; i++) {
        const v = 128 + (rnd() - 0.5) * 70;
        img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v; img.data[i * 4 + 3] = 255;
    }
    bx.putImageData(img, 0, 0);
    bx.filter = 'blur(1px)'; bx.drawImage(bump, 0, 0);
    const map = new THREE.CanvasTexture(col); map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4; map.wrapS = THREE.RepeatWrapping;
    const bumpMap = new THREE.CanvasTexture(bump); bumpMap.wrapS = THREE.RepeatWrapping;
    return { map, bumpMap };
}
function glowTexture(inner, outer) {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const x = c.getContext('2d');
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, inner); g.addColorStop(0.35, outer); g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
}

// an ellipsoid (a scaled sphere) added to a parent
const SPHERE = new THREE.SphereGeometry(1, 32, 20);
function blobPart(parent, mat, x, y, z, rx, ry, rz, rotZ = 0) {
    const m = new THREE.Mesh(SPHERE, mat);
    m.position.set(x, y, z); m.scale.set(rx, ry, rz); m.rotation.z = rotZ;
    parent.add(m);
    return m;
}
function feathery(color, extra = {}) {
    return new THREE.MeshStandardMaterial({ color, roughness: 0.85, ...extra });
}

// The hen: faces -x (she walks in from the right), feet at y = 0, about 1.36 tall.
function makeHen() {
    const mats = {
        body: feathery(0xc9814a),
        breast: feathery(0xe4ad74),
        wing: feathery(0xa4603a),
        tail: feathery(0x6b3420),
        tail2: feathery(0x8c4a2a),
        red: feathery(0xe0352f, { roughness: 0.6, emissive: 0x4a0a08 }),
        beak: feathery(0xf2a531, { roughness: 0.5 }),
        eye: new THREE.MeshStandardMaterial({ color: 0x141018, roughness: 0.25 }),
        shine: new THREE.MeshBasicMaterial({ color: 0xffffff }),
    };
    const hen = new THREE.Group();
    const body = new THREE.Group(); hen.add(body); // squats and strains; the legs stay put
    blobPart(body, mats.body, 0.05, 0.62, 0, 0.5, 0.4, 0.37);
    blobPart(body, mats.breast, -0.27, 0.72, 0, 0.25, 0.3, 0.27);
    blobPart(body, mats.body, -0.34, 0.92, 0, 0.15, 0.21, 0.15, -0.3);

    const head = new THREE.Group(); head.position.set(-0.4, 1.1, 0); body.add(head);
    blobPart(head, mats.body, 0, 0, 0, 0.17, 0.17, 0.16);
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.13, 14), mats.beak);
    beak.rotation.z = Math.PI / 2; beak.position.set(-0.2, -0.01, 0); head.add(beak);
    blobPart(head, mats.red, -0.06, 0.16, 0, 0.045, 0.055, 0.025);
    blobPart(head, mats.red, 0.03, 0.19, 0, 0.052, 0.065, 0.028);
    blobPart(head, mats.red, 0.11, 0.155, 0, 0.042, 0.05, 0.024);
    blobPart(head, mats.red, -0.14, -0.13, 0, 0.04, 0.065, 0.03);
    for (const z of [-1, 1]) {
        blobPart(head, mats.eye, -0.1, 0.04, 0.128 * z, 0.032, 0.032, 0.02);
        blobPart(head, mats.shine, -0.112, 0.053, 0.146 * z, 0.009, 0.009, 0.005);
    }

    const wings = [];
    for (const z of [-1, 1]) {
        const w = new THREE.Group(); w.position.set(-0.05, 0.74, 0.33 * z); body.add(w);
        blobPart(w, mats.wing, 0.14, -0.1, 0, 0.32, 0.19, 0.07, 0.22);
        w.userData.side = z; wings.push(w);
    }
    const tail = new THREE.Group(); tail.position.set(0.46, 0.78, 0); body.add(tail);
    for (let i = 0; i < 5; i++) {
        const f = blobPart(tail, i % 2 ? mats.tail2 : mats.tail, 0.04 + i * 0.02, 0.17, (i - 2) * 0.045,
            0.065, 0.26 - Math.abs(i - 2) * 0.02, 0.045);
        f.rotation.z = -0.75 + i * 0.16;
    }

    const legs = [];
    const legGeo = new THREE.CylinderGeometry(0.028, 0.024, 0.34, 10);
    const toeGeo = new THREE.BoxGeometry(0.15, 0.022, 0.034);
    for (const z of [-1, 1]) {
        const leg = new THREE.Group(); leg.position.set(0.02, 0.34, 0.12 * z); hen.add(leg);
        const shin = new THREE.Mesh(legGeo, mats.beak); shin.position.y = -0.17; leg.add(shin);
        for (const a of [-0.45, 0, 0.45]) {
            const toe = new THREE.Mesh(toeGeo, mats.beak);
            toe.position.set(-0.06 * Math.cos(a), -0.33, 0.06 * Math.sin(a)); toe.rotation.y = a;
            leg.add(toe);
        }
        const back = new THREE.Mesh(toeGeo, mats.beak); back.scale.x = 0.5; back.position.set(0.05, -0.33, 0); leg.add(back);
        legs.push(leg);
    }
    return { hen, body, head, wings, legs, mats: Object.values(mats) };
}

// The chick: faces +z (the camera), feet at y = 0, about 0.68 tall.
function makeChick() {
    const mats = {
        fluff: feathery(0xffd54a, { roughness: 1, emissive: 0x4a3600 }),
        fluff2: feathery(0xf7c437, { roughness: 1, emissive: 0x3a2a00 }),
        beak: feathery(0xf28c1e, { roughness: 0.5 }),
        eye: new THREE.MeshStandardMaterial({ color: 0x141018, roughness: 0.25 }),
        shine: new THREE.MeshBasicMaterial({ color: 0xffffff }),
        cheek: feathery(0xff9e8a, { roughness: 1 }),
    };
    const chick = new THREE.Group();
    blobPart(chick, mats.fluff, 0, 0.27, 0, 0.22, 0.2, 0.21);
    const head = new THREE.Group(); head.position.set(0, 0.52, 0.02); chick.add(head);
    blobPart(head, mats.fluff, 0, 0, 0, 0.16, 0.155, 0.155);
    const eyes = [];
    for (const x of [-1, 1]) {
        eyes.push(blobPart(head, mats.eye, 0.062 * x, 0.03, 0.13, 0.026, 0.03, 0.018));
        blobPart(head, mats.shine, 0.068 * x, 0.042, 0.146, 0.008, 0.008, 0.004);
        blobPart(head, mats.cheek, 0.1 * x, -0.03, 0.11, 0.028, 0.018, 0.012);
    }
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.034, 0.08, 12), mats.beak);
    beak.rotation.x = Math.PI / 2; beak.position.set(0, -0.025, 0.16); head.add(beak);
    blobPart(head, mats.fluff2, -0.02, 0.16, 0, 0.022, 0.05, 0.02, 0.35);
    blobPart(head, mats.fluff2, 0.025, 0.165, 0, 0.02, 0.045, 0.02, -0.3);
    const wings = [];
    for (const x of [-1, 1]) {
        const w = new THREE.Group(); w.position.set(0.19 * x, 0.36, 0); chick.add(w);
        blobPart(w, mats.fluff2, 0.02 * x, -0.07, 0, 0.05, 0.11, 0.09, 0.25 * x);
        w.userData.side = x; wings.push(w);
    }
    const legGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.1, 8);
    const toeGeo = new THREE.BoxGeometry(0.025, 0.015, 0.08);
    for (const x of [-1, 1]) {
        const shin = new THREE.Mesh(legGeo, mats.beak); shin.position.set(0.07 * x, 0.05, 0); chick.add(shin);
        const toe = new THREE.Mesh(toeGeo, mats.beak); toe.position.set(0.07 * x, 0.005, 0.03); chick.add(toe);
    }
    return { chick, head, eyes, wings, mats: Object.values(mats) };
}

// fade a set of materials (switching them to transparent only while they fade)
function fadeMats(mats, o) {
    o = Math.max(0, Math.min(1, o));
    for (const m of mats) {
        const tr = o < 0.999;
        if (m.transparent !== tr) { m.transparent = tr; m.needsUpdate = true; }
        m.opacity = o;
    }
}
const lerp = (a, b, k) => a + (b - a) * k;
const clamp01 = (x) => x < 0 ? 0 : x > 1 ? 1 : x;
const easeOutBack = (x) => { x = clamp01(x); const c = 1.7; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; };

export function mountEgg(blob) {
    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (e) { return null; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setClearColor(0x000000, 0);
    const canvas = renderer.domElement;
    canvas.className = 'egg3d-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    blob.appendChild(canvas);

    const dark = () => document.documentElement.getAttribute('data-theme') !== 'light';
    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.3;
    pmrem.dispose();

    // the canvas is 1.8x the portrait box tall (3x wide, room for the hen): at z=6 with a
    // 30 degree view it spans 3.215 units top to bottom
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
    camera.position.set(0, 0.25, 6);
    camera.lookAt(0, -0.06, 0);

    // lights: warm key from the upper left, violet rims behind for the silhouette
    scene.add(new THREE.HemisphereLight(0xf6f0ff, 0x3a2a55, 0.55));
    const key = new THREE.DirectionalLight(0xfff2e6, 3.2); key.position.set(-2.8, 3.2, 2.6); scene.add(key);
    const rimL = new THREE.PointLight(0x8b5cf6, 14, 8); rimL.position.set(-1.8, 0.8, -1.4); scene.add(rimL);
    const rimR = new THREE.PointLight(0xa78bfa, 12, 8); rimR.position.set(1.9, 0.4, -1.3); scene.add(rimR);
    const fill = new THREE.PointLight(0x7c5cd6, 1.2, 8); fill.position.set(1.8, -0.6, 2.5); scene.add(fill);

    // rock pivots on the bottom of the egg; egg holds the pieces
    const rock = new THREE.Group(); rock.position.y = -0.82; scene.add(rock);
    const egg = new THREE.Group(); egg.position.y = H; rock.add(egg);

    const { map, bumpMap } = shellTextures();
    const outer = new THREE.MeshPhysicalMaterial({
        map, bumpMap, bumpScale: 0.22, roughness: 0.55, clearcoat: 0.35, clearcoatRoughness: 0.28,
        sheen: 0.4, sheenColor: new THREE.Color(0xd8c8ff), sheenRoughness: 0.6,
    });
    const innerMat = new THREE.MeshStandardMaterial({
        color: 0xf4ecff, roughness: 0.92, emissive: 0xc4b5fd, emissiveIntensity: 0, side: THREE.DoubleSide,
    });
    const TAU = Math.PI * 2;
    const pieces = [];
    const addPiece = (geo, kind, phi) => {
        const c = centre(geo);
        const mats = [outer.clone(), innerMat.clone()];
        mats[1].visible = false; // broken edges and inner wall: hidden until the shell breaks
        const m = new THREE.Mesh(geo, mats);
        m.position.copy(c);
        egg.add(m);
        pieces.push({ m, mats, kind, phi, home: c.clone(), v: new THREE.Vector3(), w: new THREE.Vector3() });
        return m;
    };
    // cap, ring of chips, cup
    addPiece(shellPiece(0, TAU, () => 0.0005, crackTop, 128, 40, false, true, false), 'cap');
    const CHIPS = 16; // 16 x 8 columns: the same 128 columns as the cap and cup, so the pieces meet exactly
    for (let k = 0; k < CHIPS; k++) {
        const p0 = k / CHIPS * TAU, p1 = (k + 1) / CHIPS * TAU;
        addPiece(shellPiece(p0, p1, crackTop, crackLow, 8, 4, true, true, true), 'chip', (p0 + p1) / 2);
    }
    addPiece(shellPiece(0, TAU, crackLow, () => Math.PI - 0.0005, 128, 40, true, false, false), 'cup');

    // the glowing seam along the crack, drawn in as the crack spreads
    const seamPts = [];
    for (let i = 0; i <= 256; i++) {
        const phi = i / 256 * TAU;
        seamPts.push(eggPoint(crackTop(phi), phi, 1.004, new THREE.Vector3()));
    }
    const seamGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(seamPts, true, 'catmullrom', 0), 512, 0.0065, 5, true);
    const seamMat = new THREE.MeshBasicMaterial({ color: 0xf3e8ff, transparent: true, opacity: 0, toneMapped: false });
    const seam = new THREE.Mesh(seamGeo, seamMat);
    seam.geometry.setDrawRange(0, 0);
    egg.add(seam);
    const seamCount = seamGeo.index.count;

    // light from inside: shines out through the crack once the cap lifts
    const core = new THREE.PointLight(0xd8b4fe, 0, 3, 1.6); core.position.y = 0.05; egg.add(core);

    // soft contact shadow under the egg
    const shadowMat = new THREE.MeshBasicMaterial({
        map: glowTexture('rgba(10,6,20,0.85)', 'rgba(10,6,20,0.35)'), transparent: true, depthWrite: false,
    });
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), shadowMat);
    shadow.rotation.x = -Math.PI / 2; shadow.position.y = -0.83; shadow.scale.set(1, 0.55, 1);
    scene.add(shadow);
    // the egg is not there until the hen lays it
    egg.visible = false; shadow.visible = false;

    // the hen, with her own shadow
    const H_ = makeHen();
    H_.hen.visible = false; scene.add(H_.hen);
    const henShadowMat = shadowMat.clone();
    const henShadow = new THREE.Mesh(shadow.geometry, henShadowMat);
    henShadow.rotation.x = -Math.PI / 2; henShadow.position.y = -0.835; henShadow.visible = false;
    scene.add(henShadow);

    // the chick waits inside the egg, its head just under the crack
    const C_ = makeChick();
    const CHICK_Y = -H + 0.04;
    C_.chick.position.y = CHICK_Y; C_.chick.rotation.y = -0.15;
    egg.add(C_.chick);

    // feathers that puff out when the egg pops
    const FEATHERS = 12;
    const featherGeo = new THREE.SphereGeometry(1, 10, 6);
    const featherMat = feathery(0xe4ad74, { transparent: true, opacity: 0 });
    const feathers = [];
    for (let i = 0; i < FEATHERS; i++) {
        const f = new THREE.Mesh(featherGeo, featherMat);
        f.scale.set(0.07, 0.022, 0.035); f.visible = false; scene.add(f);
        feathers.push({ f, v: new THREE.Vector3(), w: hash(i + 300) * 8 - 4, ph: hash(i + 400) * 6 });
    }

    // where to put the hen: the stretch of the canvas actually on screen, in scene
    // units at z = 0 (worked out when play() starts; narrow screens get a smaller hen)
    let henS = 1.25, henX = -1.2, henIn = 1.4, henOut = -2.2, visL = -2.6, visR = 2.6;
    function layout() {
        const r = canvas.getBoundingClientRect();
        // on screen and inside the hero, which clips the canvas sideways
        const vw = document.documentElement.clientWidth || window.innerWidth;
        const box = (blob.closest('.hero') || document.body).getBoundingClientRect();
        let right = Math.min(r.right, box.right, vw) - 6;
        const left = Math.max(r.left, box.left, 0) + 6;
        // and clear of the text column when it sits beside the portrait (not below it)
        const text = document.querySelector('.intro-text');
        if (text) {
            const tr = text.getBoundingClientRect(), br = blob.getBoundingClientRect();
            if (tr.left > br.left + br.width / 2) right = Math.min(right, tr.left - 6);
        }
        const hU = 2 * 6 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        const wU = hU * camera.aspect, upp = wU / (r.width || 1);
        visL = (left - r.left) * upp - wU / 2;
        visR = (right - r.left) * upp - wU / 2;
        // her tail clears the egg's left side; her beak stays on screen
        henS = Math.max(0.5, Math.min(1.25, (-R * EGG_S - 0.15 - (visL + 0.06)) / 1.18));
        henX = -R * EGG_S - 0.15 - 0.5 * henS;
        henIn = Math.max(henX + 0.6, visR - 0.62 * henS);
        henOut = Math.min(henX - 0.4, visL + 0.7 * henS);
        H_.hen.scale.setScalar(henS);
    }

    // flash and sparks (additive)
    const flashMat = new THREE.SpriteMaterial({
        map: glowTexture('rgba(255,255,255,1)', 'rgba(196,181,253,0.55)'),
        blending: THREE.AdditiveBlending, transparent: true, opacity: 0, depthWrite: false, toneMapped: false,
    });
    const flash = new THREE.Sprite(flashMat); flash.position.set(0, GROUND + (H + 0.05) * EGG_S, 0.2); scene.add(flash);
    const SPARKS = 90;
    const sparkGeo = new THREE.BufferGeometry();
    const sparkPos = new Float32Array(SPARKS * 3), sparkVel = [];
    for (let i = 0; i < SPARKS; i++) {
        const a = hash(i + 1) * TAU, up = 0.6 + hash(i + 50) * 2.2, out = 0.8 + hash(i + 99) * 1.8;
        sparkVel.push(new THREE.Vector3(Math.sin(a) * out, up, Math.cos(a) * out * 0.6));
    }
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
    const sparkMat = new THREE.PointsMaterial({
        size: 0.06, map: glowTexture('rgba(255,255,255,1)', 'rgba(216,180,254,0.6)'),
        blending: THREE.AdditiveBlending, transparent: true, opacity: 0, depthWrite: false, toneMapped: false,
    });
    const sparks = new THREE.Points(sparkGeo, sparkMat); sparks.visible = false; scene.add(sparks);

    // size: follow the portrait box
    function resize() {
        const w = canvas.clientWidth, h = canvas.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h; camera.updateProjectionMatrix();
    }
    const ro = new ResizeObserver(resize); ro.observe(canvas); resize();

    let playing = false, t0 = 0, last = performance.now(), raf = 0, burst = false, disposed = false;
    let peeking = false, chickFree = false, chickFrom = null, chickLand = 1.15;
    const G = -7.5;
    const ease = (x) => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);

    function frame(now) {
        if (disposed) return;
        raf = requestAnimationFrame(frame);
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        const idle = now / 1000;
        egg.rotation.y = 0.35 * Math.sin(idle * 0.6);
        if (!playing) {
            renderer.render(scene, camera);
            return;
        }
        const t = (now - t0) / 1000;
        animateHen(t);
        animateFeathers(t, dt);
        if (t < LAY) { layEgg(t); renderer.render(scene, camera); return; }
        egg.rotation.z = 0; rock.position.x = 0; rock.scale.setScalar(EGG_S);
        shadow.position.x = 0;
        const h = t - LAY;

        if (!burst) {
            // two rounds of rocking, the second harder with little hops
            let z = 0, hop = 0;
            if (h < 0.75) z = 0.16 * Math.sin(h * 22) * Math.sin(Math.PI * h / 0.75);
            else if (h > 0.95 && h < ROCK) {
                const u = (h - 0.95) / (ROCK - 0.95);
                z = 0.24 * Math.sin(u * 30) * Math.sin(Math.PI * u);
                hop = 0.05 * Math.abs(Math.sin(u * 15)) * Math.sin(Math.PI * u);
            }
            rock.rotation.z = z; rock.position.y = GROUND + hop;
            shadow.scale.set((1 - hop * 2) * EGG_S, (0.55 - hop) * EGG_S, 1);
            // crack spreads and glows, light builds inside
            const c = ease((h - 0.35) / 1.1);
            seam.geometry.setDrawRange(0, Math.floor(seamCount * c / 3) * 3);
            seamMat.opacity = Math.min(1, c * 3) * (1 - ease((h - ROCK) / 0.3));
            seamMat.color.setHSL(0.75, 0.9, 0.85 + 0.15 * Math.sin(h * 25) * c);
            for (const p of pieces) p.mats[1].emissiveIntensity = c * 0.35;
            core.intensity = 3.5 * c;
            if (h >= ROCK) peek(h - ROCK);
            if (h >= BURST) startBurst();
        } else {
            const u = h - BURST;
            rock.rotation.z *= 0.85; rock.position.y += (GROUND - rock.position.y) * 0.2;
            for (const p of pieces) {
                if (p.kind === 'cup') {
                    const s = ease((u - 0.3) / 0.8);
                    p.m.position.y = p.home.y - 0.55 * s;
                    p.m.scale.setScalar(1 - 0.08 * s);
                    fade(p, 1 - ease((u - 0.55) / 0.55));
                    continue;
                }
                p.v.y += G * dt;
                p.m.position.addScaledVector(p.v, dt);
                p.m.rotation.x += p.w.x * dt; p.m.rotation.y += p.w.y * dt; p.m.rotation.z += p.w.z * dt;
                fade(p, 1 - ease((u - (p.kind === 'cap' ? 0.55 : 0.35)) / 0.45));
            }
            seamMat.opacity = 0;
            core.intensity = Math.max(0, 7 * (1 - u * 1.6));
            for (const p of pieces) p.mats[1].emissiveIntensity = Math.max(0, 0.35 * (1 - u * 2));
            flashMat.opacity = 0.75 * Math.max(0, u < 0.06 ? u / 0.06 : 1 - (u - 0.06) / 0.4);
            flash.scale.setScalar((0.3 + 2.0 * ease(u / 0.45)) * EGG_S);
            sparkMat.opacity = Math.max(0, 1 - u / 1.1);
            for (let i = 0; i < SPARKS; i++) {
                const v = sparkVel[i];
                sparkPos[i * 3] = v.x * u;
                sparkPos[i * 3 + 1] = GROUND + (H + 0.05) * EGG_S + v.y * u + 0.5 * G * 0.35 * u * u;
                sparkPos[i * 3 + 2] = v.z * u;
            }
            sparkGeo.attributes.position.needsUpdate = true;
            shadowMat.opacity = shadowBase * (1 - ease((u - 0.4) / 0.7));
            animateChick(u);
            if (h >= END) { finish(); return; }
        }
        renderer.render(scene, camera);
    }

    // ---- laying ----
    function animateHen(t) {
        const hen = H_.hen;
        if (t >= HEN_END) { hen.visible = false; henShadow.visible = false; return; }
        hen.visible = henShadow.visible = true;
        let x, walking = 0, o = 1, squat = 0, jump = 0, look = 0, flap = 0, strain = 0;
        if (t < HEN_IN) {
            const k = t / HEN_IN;
            x = lerp(henIn, henX, 1 - (1 - k) ** 2);
            walking = 1 - ease((k - 0.75) / 0.25);
            o = ease(t / 0.35);
        } else if (t < HEN_OFF) {
            x = henX;
            squat = ease((t - SQUAT) / 0.3) * (1 - ease((t - POP) / 0.12));
            strain = t > SQUAT + 0.2 && t < POP ? 1 : 0;
            if (t >= POP) jump = Math.max(0, Math.sin(Math.PI * (t - POP) / 0.3));
            if (t >= POP && t < POP + 0.6) flap = Math.sin((t - POP) * 38) * (1 - (t - POP) / 0.6);
            // a look at the camera on arriving, then back over her shoulder at the egg
            look = 0.8 * ease((t - HEN_IN) / 0.15) * (1 - ease((t - SQUAT) / 0.15));
            look += 2.3 * ease((t - POP - 0.25) / 0.2) * (1 - ease((t - HEN_OFF + 0.05) / 0.2));
        } else {
            const k = (t - HEN_OFF) / (HEN_END - HEN_OFF);
            x = lerp(henX, henOut, k * k * 0.4 + k * 0.6);
            walking = ease(k / 0.15);
            o = 1 - ease((k - 0.55) / 0.45);
        }
        const s = henS;
        const phase = Math.abs(x - henIn) / (0.11 * s);
        hen.position.set(x, GROUND + 0.28 * s * jump, -0.05);
        for (const [i, leg] of H_.legs.entries()) leg.rotation.z = 0.55 * walking * Math.sin(phase + i * Math.PI);
        H_.body.position.y = 0.04 * walking * Math.abs(Math.sin(phase)) - 0.12 * squat;
        H_.body.rotation.z = -0.08 * squat;
        const jig = strain * Math.sin(t * 46) * 0.045;
        H_.body.scale.set(1 + jig + 0.04 * squat, 1 - jig, 1 + 0.04 * squat);
        H_.head.position.x = -0.4 - 0.05 * walking * Math.sin(phase * 2);
        H_.head.rotation.y = look;
        H_.head.rotation.z = strain * 0.25;
        for (const w of H_.wings) w.rotation.x = -w.userData.side * (0.15 * squat + 0.9 * Math.abs(flap));
        fadeMats(H_.mats, o);
        henShadowMat.opacity = shadowBase * o * (1 - 0.5 * jump);
        henShadow.position.x = x;
        henShadow.scale.set(1.15 * s * (1 - 0.3 * jump), 0.5 * s, 1);
    }
    function layEgg(t) {
        if (t < POP) { egg.visible = false; shadow.visible = false; return; }
        egg.visible = shadow.visible = true;
        const k = t - POP;
        // out from under her tail, a drop and a little bounce, rolling into place
        const x0 = henX + 0.42 * henS, y0 = GROUND + 0.3 * henS;
        const x = lerp(x0, 0, 1 - (1 - clamp01(k / 0.8)) ** 3);
        let y = GROUND;
        if (k < 0.26) y = lerp(y0, GROUND, (k / 0.26) ** 2);
        else if (k < 0.5) y = GROUND + 0.12 * Math.sin(Math.PI * (k - 0.26) / 0.24);
        const sc = lerp(0.22, EGG_S, easeOutBack((k - 0.05) / 0.65));
        rock.position.set(x, y, 0);
        rock.scale.setScalar(Math.max(0.22, sc));
        egg.rotation.z = -x / (R * EGG_S) + 0.12 * Math.sin(k * 14) * (1 - clamp01((k - 0.8) / 0.25));
        rock.rotation.z = 0;
        shadow.position.x = x;
        const air = (y - GROUND) / (y0 - GROUND);
        shadow.scale.set(sc * (1 - 0.4 * air), 0.55 * sc * (1 - 0.4 * air), 1);
        shadowMat.opacity = shadowBase * Math.min(1, k / 0.15);
    }
    function animateFeathers(t, dt) {
        const k = t - POP;
        if (k < 0) return;
        if (k > 2.2) { for (const p of feathers) p.f.visible = false; return; }
        if (!feathers[0].f.visible) {
            for (const [i, p] of feathers.entries()) {
                p.f.visible = true;
                p.f.position.set(henX + 0.3 * henS, GROUND + 0.55 * henS, 0.1);
                const a = hash(i + 7) * Math.PI;
                p.v.set(Math.cos(a) * (0.6 + hash(i + 11)), 0.8 + hash(i + 13) * 1.2, (hash(i + 17) - 0.5) * 0.8);
            }
        }
        for (const p of feathers) {
            p.v.y += -2.2 * dt; p.v.multiplyScalar(1 - 2.4 * dt);   // floaty
            p.f.position.addScaledVector(p.v, dt);
            p.f.position.x += Math.sin(t * 5 + p.ph) * 0.25 * dt;
            p.f.rotation.z = Math.sin(t * 4 + p.ph) * 0.8; p.f.rotation.y += p.w * dt;
        }
        featherMat.opacity = Math.min(1, k / 0.08) * (1 - ease((k - 1.2) / 1));
    }

    // ---- the chick ----
    function peek(k) {
        if (!peeking) {
            peeking = true;
            for (const p of pieces) p.mats[1].visible = true; // the inside shows through the gap
        }
        const up = easeOutBack(k / 0.3);
        const jiggle = k > 0.3 ? 0.012 * Math.sin(k * 30) * Math.max(0, 1 - (k - 0.3) / 0.3) : 0;
        C_.chick.position.y = CHICK_Y + 0.3 * up;
        for (const p of pieces) if (p.kind === 'cap') {
            p.m.position.set(p.home.x + 0.04 * up, p.home.y + 0.32 * up + jiggle, p.home.z);
            p.m.rotation.z = -0.28 * up;
        }
        // a look left and right, and a blink
        const l = k - 0.35;
        C_.head.rotation.y = l > 0 ? 0.65 * Math.sin(l * 6) * Math.min(1, l * 4) : 0;
        const blink = Math.abs(k - 0.8) < 0.06 ? 0.15 : 1;
        for (const e of C_.eyes) e.scale.y = 0.03 * blink;
        rock.rotation.z *= 0.8;
    }
    function animateChick(u) {
        const c = C_.chick;
        if (!chickFree) {
            chickFree = true;
            scene.attach(c);               // out of the egg: keep where it is
            chickFrom = c.position.clone();
            // beside the portrait if there is room, else just past the egg
            chickLand = Math.max(R * EGG_S + 0.22, Math.min(1.12, visR - 0.24));
        }
        // a hop out of the shell, then two happy hops on the spot, fading
        const hops = [
            [0, 0.55, chickFrom.x, chickLand, chickFrom.y, 0.45],
            [0.8, 1.05, chickLand, chickLand, GROUND, 0.12],
            [1.2, 1.45, chickLand, chickLand, GROUND, 0.12],
        ];
        let x = chickLand, y = GROUND, inAir = false, squash = 0;
        for (const [a, b, xa, xb, ya, hgt] of hops) {
            if (u < a) { x = xa; y = GROUND; break; }   // waiting for this hop
            if (u <= b) {
                const k = (u - a) / (b - a);
                x = lerp(xa, xb, k); y = lerp(ya, GROUND, k) + hgt * Math.sin(Math.PI * k);
                inAir = true; break;
            }
            x = xb; y = GROUND;
            squash = Math.max(squash, Math.max(0, 1 - (u - b) / 0.12));
        }
        c.position.set(x, y, 0.15);
        c.rotation.y = lerp(-0.15, 0.9, ease(u / 0.4)) * (1 - 0.8 * ease((u - 0.6) / 0.3));
        c.rotation.z = inAir ? -0.15 : 0;
        c.scale.set(1 + 0.15 * squash, 1 - 0.18 * squash, 1 + 0.15 * squash).multiplyScalar(EGG_S);
        C_.head.rotation.y *= 0.9;
        for (const w of C_.wings) w.rotation.z = inAir ? w.userData.side * (0.4 + 0.5 * Math.sin(u * 60)) : 0;
        for (const e of C_.eyes) e.scale.y = 0.03;
        fadeMats(C_.mats, 1 - ease((u - 1.45) / 0.5));
    }
    function fade(p, o) {
        o = Math.max(0, Math.min(1, o));
        for (const m of p.mats) { if (o < 1 && !m.transparent) { m.transparent = true; m.needsUpdate = true; } m.opacity = o; }
        p.m.visible = o > 0.01;
    }
    function startBurst() {
        burst = true;
        blob.classList.add('is-emerging'); // the portrait springs up out of the cup
        for (const p of pieces) {
            if (p.kind === 'cap') {
                p.v.set(-0.9, 3.3, 0.9); p.w.set(-2.5, 1.5, 4.5);
            } else if (p.kind === 'chip') {
                const out = 1.4 + hash(p.phi * 10) * 1.3;
                p.v.set(Math.sin(p.phi) * out, 1.4 + hash(p.phi * 7) * 1.8, Math.cos(p.phi) * out);
                p.w.set((hash(p.phi * 3) - 0.5) * 18, (hash(p.phi * 5) - 0.5) * 18, (hash(p.phi * 9) - 0.5) * 18);
            }
        }
        sparks.visible = true;
        for (const p of pieces) p.mats[1].visible = true;
    }
    function finish() {
        dispose();
        blob.classList.remove('is-egg', 'is-egg3d', 'is-emerging');
        const svg = blob.querySelector('.egg-hatch'); if (svg) svg.remove();
    }
    function dispose() {
        if (disposed) return;
        disposed = true;
        cancelAnimationFrame(raf); ro.disconnect();
        scene.traverse((o) => {
            if (o.geometry) o.geometry.dispose();
            const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
            for (const m of ms) { if (m.map) m.map.dispose(); m.dispose(); }
        });
        map.dispose(); bumpMap.dispose();
        if (scene.environment) scene.environment.dispose();
        renderer.dispose(); renderer.forceContextLoss();
        canvas.remove();
    }

    const api = {
        ready: false,
        play() {
            if (playing || disposed) return;
            playing = true; t0 = performance.now();
            // a theme switch mid-hatch is rare; pick shadow strength once
            shadowMat.opacity = shadowBase = dark() ? 1 : 0.6;
            resize(); layout();
        },
        dispose,
    };
    let shadowBase = dark() ? 1 : 0.6;
    shadowMat.opacity = shadowBase;
    // first frame drawn: hide the flat SVG egg and show this one
    requestAnimationFrame((now) => {
        last = now;
        renderer.render(scene, camera);
        api.ready = true;
        blob.classList.add('is-egg3d');
        raf = requestAnimationFrame(frame);
    });
    return api;
}
