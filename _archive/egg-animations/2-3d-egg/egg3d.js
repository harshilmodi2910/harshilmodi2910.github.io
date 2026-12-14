// 3D hatching egg for the intro portrait, drawn with three.js.
//
// The egg is built in the browser (no model file): a real egg profile is swept
// around its axis, and the shell is cut along a zigzag crack into thick pieces
// (outer glossy shell, chalky inner wall and a broken edge joining them): the top
// cap, a ring of chips along the crack and the bottom cup. A speckled texture and
// a fine pore bump are painted into canvases.
//
// Timeline after play(): the egg rocks, a glowing seam spreads around it while light
// builds up inside, it rocks harder, then bursts: the cap flies off spinning, the
// chips scatter, sparks and a flash go out, and the portrait (the SVG beneath the
// canvas) springs up while the bottom cup sinks away. Then everything is disposed.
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
const BURST = 1.75;   // seconds from play() to the burst
const END = BURST + 1.5;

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

    // the canvas is 1.8x the portrait box: at z=6 with a 30 degree view it spans 3.215 units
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

    // flash and sparks (additive)
    const flashMat = new THREE.SpriteMaterial({
        map: glowTexture('rgba(255,255,255,1)', 'rgba(196,181,253,0.55)'),
        blending: THREE.AdditiveBlending, transparent: true, opacity: 0, depthWrite: false, toneMapped: false,
    });
    const flash = new THREE.Sprite(flashMat); flash.position.set(0, -0.82 + H + 0.05, 0.2); scene.add(flash);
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
    const G = -7.5;
    const ease = (x) => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);

    function frame(now) {
        if (disposed) return;
        raf = requestAnimationFrame(frame);
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        const idle = now / 1000;
        egg.rotation.y = 0.35 * Math.sin(idle * 0.6) + (playing ? 0 : 0);
        if (!playing) {
            rock.rotation.z = 0.03 * Math.sin(idle * 1.7);
            renderer.render(scene, camera);
            return;
        }
        const t = (now - t0) / 1000;

        if (!burst) {
            // two rounds of rocking, the second harder with little hops
            let z = 0, hop = 0;
            if (t < 0.75) z = 0.16 * Math.sin(t * 22) * Math.sin(Math.PI * t / 0.75);
            else if (t > 0.95 && t < BURST) {
                const u = (t - 0.95) / (BURST - 0.95);
                z = 0.24 * Math.sin(u * 30) * Math.sin(Math.PI * u);
                hop = 0.05 * Math.abs(Math.sin(u * 15)) * Math.sin(Math.PI * u);
            }
            rock.rotation.z = z; rock.position.y = -0.82 + hop;
            shadow.scale.set(1 - hop * 2, 0.55 - hop, 1);
            // crack spreads and glows, light builds inside
            const c = ease((t - 0.35) / 1.1);
            seam.geometry.setDrawRange(0, Math.floor(seamCount * c / 3) * 3);
            seamMat.opacity = Math.min(1, c * 3);
            seamMat.color.setHSL(0.75, 0.9, 0.85 + 0.15 * Math.sin(t * 25) * c);
            for (const p of pieces) p.mats[1].emissiveIntensity = c * 0.35;
            core.intensity = 3.5 * c;
            if (t >= BURST) startBurst();
        } else {
            const u = t - BURST;
            rock.rotation.z *= 0.85; rock.position.y += (-0.82 - rock.position.y) * 0.2;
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
            seamMat.opacity = Math.max(0, 1 - u * 6);
            core.intensity = Math.max(0, 7 * (1 - u * 1.6));
            for (const p of pieces) p.mats[1].emissiveIntensity = Math.max(0, 0.35 * (1 - u * 2));
            flashMat.opacity = 0.75 * Math.max(0, u < 0.06 ? u / 0.06 : 1 - (u - 0.06) / 0.4);
            flash.scale.setScalar(0.3 + 2.0 * ease(u / 0.45));
            sparkMat.opacity = Math.max(0, 1 - u / 1.1);
            for (let i = 0; i < SPARKS; i++) {
                const v = sparkVel[i];
                sparkPos[i * 3] = v.x * u;
                sparkPos[i * 3 + 1] = -0.82 + H + 0.05 + v.y * u + 0.5 * G * 0.35 * u * u;
                sparkPos[i * 3 + 2] = v.z * u;
            }
            sparkGeo.attributes.position.needsUpdate = true;
            shadowMat.opacity = shadowBase * (1 - ease((u - 0.4) / 0.7));
            if (t >= END) { finish(); return; }
        }
        renderer.render(scene, camera);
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
