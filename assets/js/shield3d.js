// Two-sided 3D "coin" for the home page intro and the /3d/ page, drawn with three.js.
// Front: the shield with a padlock. Back: a hooded figure at a laptop inside binary code.
// It turns slowly from one side to the other; drag to spin it yourself.
//
// Both sides are built in the browser from traced outlines, extruded into solid,
// bevelled relief:
//   assets/3d/cyber-security-shapes.json  (from cyber-security.png, one layer)
//   assets/3d/binary-code-layers.json     (from binary-code.png, one layer per colour)
// That is about 36 KB in total instead of several megabytes of GLB.
//
// No overlap: the two sides sit back to back with a gap between them, and each
// side fades out as it turns edge-on, so only the side facing you is visible.
//
// Colour: one material set per theme. Each side's front is a gradient (highlight,
// main, secondary), side walls are the base material, edges catch the glow (dark)
// or reflection (light) colour. Parts of the back design (face, screen, keyboard,
// digits) take their own tones from the same palette.
import * as THREE from 'three';
import { RoomEnvironment } from '../three/addons/RoomEnvironment.js';

const FINISH = {
    dark: {
        highlight: '#8B5CF6', main: '#6841A5', secondary: '#302044', base: '#51416F',
        hover: '#A78BFA', hoverGlow: 0.05, edge: '#C4B5FD', edgeStrength: 0.6, edgePower: 2.6,
        shadow: '#08060D', metalness: 0.6, roughness: 0.42, env: 0.55,
        nodes: 0xA78BFA, rimLights: [0x8B5CF6, 0xC4B5FD], blend: 'add',
        parts: { face: '#C4B5FD', screen: '#A78BFA', keyboard: '#51416F', digits: '#8B5CF6' },
    },
    light: {
        highlight: '#8B5CF6', main: '#7041A6', secondary: '#8965B3', base: '#D6C5EB',
        hover: '#6D28D9', hoverGlow: 0.0, edge: '#E4D9F2', edgeStrength: 0.45, edgePower: 2.8,
        shadow: '#3b2a55', metalness: 0.45, roughness: 0.4, env: 0.85,
        nodes: 0x8965B3, rimLights: [0x8B5CF6, 0xE4D9F2], blend: 'normal',
        parts: { face: '#D6C5EB', screen: '#8965B3', keyboard: '#7041A6', digits: '#8B5CF6' },
    },
};

// relief height of each part of the back design (raised parts sit in front of the hood)
const BACK_DEPTH = { hood: 0.12, face: 0.15, screen: 0.18, keyboard: 0.18, digits: 0.11 };
const FRONT_DEPTH = 0.14;
const GAP = 0.05;            // half the space between the two sides, in model units
const DWELL = 4.5;           // seconds each side rests facing the viewer
const BACK_URL = '/assets/3d/binary-code-layers.json';

export function mountShield(el, opts = {}) {
    const full = !!opts.trapScroll; // the /3d/ page: model fills the screen, every gesture drives it
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;

    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (e) {
        el.classList.add('is-failed');
        return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.setClearColor(0x000000, 0);
    const canvas = renderer.domElement;
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', opts.label || '3D two-sided coin: a shield with a padlock on one side, a hooded figure at a laptop surrounded by binary code on the other');
    el.appendChild(canvas);

    const scene = new THREE.Scene();
    // soft studio reflections, so the finishes read as real materials
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);

    // pivot: rotation; tilt: hover lean; float: idle bob; coin: holds both sides
    const pivot = new THREE.Group();
    const tilt = new THREE.Group();
    const float = new THREE.Group();
    const coin = new THREE.Group();
    scene.add(pivot); pivot.add(tilt); tilt.add(float); float.add(coin);

    const hemi = new THREE.HemisphereLight(0xeef0ff, 0x08060d, 0.6);
    scene.add(hemi);
    const key = new THREE.DirectionalLight(0xf1ebff, 0.85);
    key.position.set(2, 3, 4);
    scene.add(key);
    const rimA = new THREE.PointLight(0x818cf8, 16, 12);
    rimA.position.set(-2.5, 1.5, 1.5);
    const rimB = new THREE.PointLight(0xa78bfa, 14, 12);
    rimB.position.set(2.5, -1.5, 1.2);
    scene.add(rimA, rimB);

    // ---------- materials ----------
    const uniforms = {
        uHighlight: { value: new THREE.Color() },
        uMain: { value: new THREE.Color() },
        uSecondary: { value: new THREE.Color() },
        uBaseMat: { value: new THREE.Color() },
        uHoverCol: { value: new THREE.Color() },
        uHoverGlow: { value: 0 },
        uEdge: { value: new THREE.Color() },
        uRimStrength: { value: 1 },
        uRimPower: { value: 2 },
        uShift: { value: 0 },
        uHover: { value: 0 },
    };
    const materials = [];
    // part: null for the gradient body, or a key of FINISH.*.parts for a flat tone
    function makeMaterial(part) {
        const own = { uPart: { value: new THREE.Color() }, uPartMix: { value: part ? 1 : 0 } };
        const material = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, transparent: true });
        material.userData.part = part;
        material.userData.own = own;
        material.onBeforeCompile = (shader) => {
            Object.assign(shader.uniforms, uniforms, own);
            shader.vertexShader = shader.vertexShader
                .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;\nvarying vec3 vWNorm;\nvarying vec3 vONorm;')
                .replace('#include <project_vertex>', '#include <project_vertex>\n\tvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;\n\tvWNorm = normalize(mat3(modelMatrix) * objectNormal);\n\tvONorm = objectNormal;');
            shader.fragmentShader = shader.fragmentShader
                .replace('#include <common>', `#include <common>
varying vec3 vWPos;
varying vec3 vWNorm;
varying vec3 vONorm;
uniform vec3 uHighlight;
uniform vec3 uMain;
uniform vec3 uSecondary;
uniform vec3 uBaseMat;
uniform vec3 uHoverCol;
uniform float uHoverGlow;
uniform vec3 uEdge;
uniform vec3 uPart;
uniform float uPartMix;
uniform float uRimStrength;
uniform float uRimPower;
uniform float uShift;
uniform float uHover;`)
                .replace('#include <color_fragment>', `#include <color_fragment>
	// front: highlight at the top, main in the middle, secondary below; slides a little as it turns
	float gy = clamp(0.5 - 0.42 * (vWPos.y + 0.3 * vWPos.x) + 0.12 * sin(uShift * 0.5), 0.0, 1.0);
	vec3 face = gy < 0.5 ? mix(uHighlight, uMain, gy * 2.0) : mix(uMain, uSecondary, gy * 2.0 - 1.0);
	// parts with their own tone keep a gentle top-to-bottom shading
	face = mix(face, uPart * (1.06 - 0.12 * gy), uPartMix);
	// side walls (normals pointing sideways) are the base material; bevels blend between the two
	float side = smoothstep(0.25, 0.85, 1.0 - abs(normalize(vONorm).z));
	diffuseColor.rgb = mix(face, uBaseMat, side);
	// hover: the body moves toward the hover colour
	diffuseColor.rgb = mix(diffuseColor.rgb, uHoverCol, 0.18 * uHover);`)
                .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
	// edges facing away from the camera catch the glow / reflection colour
	vec3 wn = normalize(vWNorm);
	vec3 toCam = normalize(cameraPosition - vWPos);
	float fres = pow(1.0 - abs(dot(wn, toCam)), uRimPower);
	float h = 0.5 + 0.5 * sin(uShift + vWPos.y * 1.4 + vWPos.x * 0.8);
	totalEmissiveRadiance = uEdge * (0.85 + 0.15 * h) * fres * uRimStrength * (1.0 + 0.3 * uHover) + uHoverCol * uHoverGlow * uHover;`);
        };
        materials.push(material);
        return material;
    }

    // Network "nodes" drifting around the coin
    const COUNT = coarse ? 90 : 160;
    const base = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
        const r = 1.35 + Math.random() * 0.55;
        const a = Math.random() * Math.PI * 2;
        base[i * 3] = Math.cos(a) * r;
        base[i * 3 + 1] = (Math.random() - 0.5) * 2.0;
        base[i * 3 + 2] = Math.sin(a) * r * 0.55;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(base.slice(), 3));
    const pMat = new THREE.PointsMaterial({ size: 0.03, transparent: true, opacity: 0.7, depthWrite: false });
    scene.add(new THREE.Points(pGeo, pMat));

    function applyTheme() {
        const f = document.documentElement.getAttribute('data-theme') === 'light' ? FINISH.light : FINISH.dark;
        uniforms.uHighlight.value.set(f.highlight);
        uniforms.uMain.value.set(f.main);
        uniforms.uSecondary.value.set(f.secondary);
        uniforms.uBaseMat.value.set(f.base);
        uniforms.uHoverCol.value.set(f.hover);
        uniforms.uHoverGlow.value = f.hoverGlow;
        uniforms.uEdge.value.set(f.edge);
        uniforms.uRimStrength.value = f.edgeStrength;
        uniforms.uRimPower.value = f.edgePower;
        hemi.groundColor.set(f.shadow);
        materials.forEach((m) => {
            m.metalness = f.metalness;
            m.roughness = f.roughness;
            m.envMapIntensity = f.env;
            if (m.userData.part) m.userData.own.uPart.value.set(f.parts[m.userData.part]);
        });
        rimA.color.set(f.rimLights[0]);
        rimB.color.set(f.rimLights[1]);
        pMat.color.set(f.nodes);
        pMat.blending = f.blend === 'add' ? THREE.AdditiveBlending : THREE.NormalBlending;
        pMat.needsUpdate = true;
    }
    new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    // ---------- build both sides ----------
    const BEVEL = { bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.012, bevelSegments: 3, curveSegments: 4 };
    function toShapes(list) {
        const toV = (pts) => pts.map(([x, y]) => new THREE.Vector2(x, y));
        return list.map((sh) => {
            const shape = new THREE.Shape(toV(sh.outer));
            sh.holes.forEach((h) => shape.holes.push(new THREE.Path(toV(h))));
            return shape;
        });
    }
    // one side: layers of [shapes, depth, part]; its relief rises from z = GAP toward +z
    function buildSide(layers) {
        const group = new THREE.Group();
        const box = new THREE.Box3();
        layers.forEach(([shapes, depth, part]) => {
            const geo = new THREE.ExtrudeGeometry(shapes, { depth, ...BEVEL });
            geo.deleteAttribute('uv');
            geo.translate(0, 0, BEVEL.bevelThickness);
            geo.computeBoundingBox();
            box.union(geo.boundingBox);
            group.add(new THREE.Mesh(geo, makeMaterial(part)));
        });
        // scale to a common size and centre it, keeping the back of the relief at z = GAP
        const size = box.getSize(new THREE.Vector3());
        const centre = box.getCenter(new THREE.Vector3());
        const s = 2.2 / Math.max(size.x, size.y);
        group.children.forEach((m) => {
            m.scale.setScalar(s);
            m.position.set(-centre.x * s, -centre.y * s, GAP);
        });
        return group;
    }

    let dist = 6, aspectK = 1;
    const sides = { front: null, back: null };
    const getJSON = (url) => fetch(url).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });

    Promise.all([getJSON(opts.shapes), getJSON(opts.back || BACK_URL).catch(() => null)])
        .then(([frontData, backData]) => {
            sides.front = buildSide([[toShapes(frontData.shapes), FRONT_DEPTH, null]]);
            coin.add(sides.front);
            if (backData) {
                sides.back = buildSide(backData.layers.map((L) => [
                    toShapes(L.shapes), BACK_DEPTH[L.name] || 0.12, L.name === 'hood' ? null : L.name,
                ]));
                sides.back.rotation.y = Math.PI; // reads the right way round from behind
                coin.add(sides.back);
            }
            applyTheme();
            const fit = 1.1 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
            dist = fit * (full ? 1.12 : 1.27);
            resize();
            el.classList.add('is-ready');
        })
        .catch(() => el.classList.add('is-failed'));

    // ---------- drag to spin ----------
    let rotY = 0, rotX = 0, velY = 0, velX = 0, lastMove = 0;
    let hovering = false, hoverAmt = 0, px = 0, py = 0, dragId = null, lastX = 0, lastY = 0;
    // automatic turning: rest on a side, then turn half a revolution to the other
    let auto = false, target = 0, spinVel = 0, restSince = 0, spinDir = 1, swayAmt = 0;

    // in the intro an up/down swipe still scrolls the page; on the full-screen page every gesture drives the model
    canvas.style.touchAction = full ? 'none' : 'pan-y';
    canvas.style.cursor = 'grab';

    canvas.addEventListener('pointerdown', (e) => {
        if (dragId !== null) return;
        dragId = e.pointerId;
        lastX = e.clientX; lastY = e.clientY;
        canvas.setPointerCapture(e.pointerId);
        canvas.style.cursor = 'grabbing';
        velX = velY = 0;
        auto = false;
    });
    canvas.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        px = ((e.clientX - r.left) / r.width) * 2 - 1;
        py = ((e.clientY - r.top) / r.height) * 2 - 1;
        if (e.pointerId !== dragId) return;
        const dx = e.clientX - lastX, dy = e.clientY - lastY;
        lastX = e.clientX; lastY = e.clientY;
        velY = dx * 0.008;
        velX = dy * 0.006;
        rotY += velY;
        rotX = THREE.MathUtils.clamp(rotX + velX, -0.7, 0.7);
        if (Math.abs(dx) > 0.5) spinDir = Math.sign(dx);
        lastMove = performance.now();
    });
    function release(e) {
        if (e.pointerId !== dragId) return;
        dragId = null;
        canvas.style.cursor = 'grab';
        lastMove = performance.now();
    }
    canvas.addEventListener('pointerup', release);
    canvas.addEventListener('pointercancel', release);
    canvas.addEventListener('pointerenter', () => { hovering = true; el.classList.add('is-hover'); });
    canvas.addEventListener('pointerleave', () => { hovering = false; px = py = 0; el.classList.remove('is-hover'); });

    // ---------- sizing, visibility, loop ----------
    function resize() {
        const w = el.clientWidth, h = el.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        // the model is about as wide as tall: back off on narrow (portrait) screens so it fits
        aspectK = Math.max(1, 1.1 / camera.aspect);
    }
    new ResizeObserver(resize).observe(el);

    let visible = true;
    new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }, { threshold: 0 }).observe(el);

    const clock = new THREE.Clock();
    let t = 0;
    const pos = pGeo.attributes.position;
    const normal = new THREE.Vector3();
    const toCam = new THREE.Vector3();

    function setOpacity(group, o) {
        group.visible = o > 0.01;
        group.children.forEach((m) => {
            m.material.opacity = o;
            // fully shown: write depth like a solid; while fading: draw after the solid side
            m.material.depthWrite = o > 0.5;
            m.renderOrder = o > 0.5 ? 0 : 1;
        });
    }

    renderer.setAnimationLoop(() => {
        if (!visible || document.hidden) { clock.getDelta(); return; }
        const dt = Math.min(clock.getDelta(), 0.05);
        if (!reduce) t += dt;
        const now = performance.now();

        if (dragId === null) {
            if (!auto) {
                // inertia after a drag
                rotY += velY; rotX += velX;
                velY *= 0.94; velX *= 0.94;
                rotX = THREE.MathUtils.clamp(rotX, -0.7, 0.7);
                if (now - lastMove > 1200 && Math.abs(velY) < 0.003) {
                    // settle on whichever side is nearest, then carry on turning by itself
                    auto = true;
                    target = Math.round(rotY / Math.PI) * Math.PI;
                    spinVel = 0;
                    restSince = now;
                }
            } else {
                // critically damped spring toward the target angle: eases in and out, no overshoot
                const k = 7, c = 2 * Math.sqrt(k);
                spinVel += (k * (target - rotY) - c * spinVel) * dt;
                rotY += spinVel * dt;
                rotX += (0 - rotX) * 0.05;
                const settled = Math.abs(target - rotY) < 0.02 && Math.abs(spinVel) < 0.05;
                // the rest timer runs only while settled and not hovered (no turning while someone looks closely)
                if (!settled || hovering) restSince = now;
                if (!reduce && now - restSince > DWELL * 1000) {
                    target += Math.PI * spinDir;
                    restSince = now;
                }
            }
        }
        // a gentle sway while resting on a side
        const resting = auto && Math.abs(target - rotY) < 0.3;
        swayAmt += ((resting && !reduce ? 1 : 0) - swayAmt) * 0.03;
        pivot.rotation.set(rotX, rotY + Math.sin(t * 0.6) * 0.22 * swayAmt, 0);

        // hover: lean toward the pointer, glow a little brighter, nodes speed up
        hoverAmt += ((hovering && dragId === null ? 1 : 0) - hoverAmt) * 0.08;
        tilt.rotation.y += (px * 0.22 * hoverAmt - tilt.rotation.y) * 0.08;
        tilt.rotation.x += (py * 0.15 * hoverAmt - tilt.rotation.x) * 0.08;
        tilt.scale.setScalar(1 + 0.04 * hoverAmt);
        uniforms.uHover.value = hoverAmt;
        float.position.y = reduce ? 0 : Math.sin(t * 1.2) * 0.05;
        uniforms.uShift.value = rotY * 2.2 + rotX * 1.4 + tilt.rotation.y * 2.5 + t * 0.12;

        camera.position.set(0, 0, dist * aspectK);
        camera.lookAt(0, 0, 0);

        // show only the side facing the viewer; each fades out as it turns edge-on
        if (sides.front) {
            coin.updateWorldMatrix(true, false);
            normal.set(0, 0, 1).transformDirection(coin.matrixWorld);
            const facing = normal.dot(toCam.copy(camera.position).normalize());
            const fFront = sides.back ? THREE.MathUtils.smoothstep(facing, -0.18, 0.18) : 1;
            setOpacity(sides.front, fFront);
            if (sides.back) setOpacity(sides.back, 1 - fFront);
        }

        // nodes orbit; on hover they spread out a little
        const spin = t * (0.12 + 0.25 * hoverAmt);
        const spread = 1 + 0.12 * hoverAmt;
        const cs = Math.cos(spin), sn = Math.sin(spin);
        for (let i = 0; i < COUNT; i++) {
            const x = base[i * 3], y = base[i * 3 + 1], z = base[i * 3 + 2];
            pos.setXYZ(i, (x * cs - z * sn) * spread, y * spread + Math.sin(t + i) * 0.03, (x * sn + z * cs) * spread);
        }
        pos.needsUpdate = true;
        pMat.opacity = 0.5 + 0.35 * hoverAmt;

        renderer.render(scene, camera);
    });
}
