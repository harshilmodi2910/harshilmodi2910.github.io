// 3D shield for the home page intro and the /3d/ page, drawn with three.js.
// Drag to spin; on hover it leans toward the pointer. No zoom.
//
// The model is built in the browser: the icon's outlines (traced from
// cyber-security.png into assets/3d/cyber-security-shapes.json) are extruded into
// a solid, bevelled shield. That is about 11 KB instead of a multi-megabyte GLB.
//
// Colour: two designs, one per theme, each from its own set of material colours.
// The front of the shield is a gradient (highlight at the top, main colour in the
// middle, secondary colour below) that slides a little as it turns; the side
// walls are the base material; the edges catch the glow (dark) or reflection
// (light) colour; on hover the body moves toward the hover colour.
import * as THREE from 'three';
import { RoomEnvironment } from '../three/addons/RoomEnvironment.js';

const FINISH = {
    dark: {
        highlight: '#8B5CF6', main: '#6841A5', secondary: '#302044', base: '#51416F',
        hover: '#A78BFA', hoverGlow: 0.05, edge: '#C4B5FD', edgeStrength: 0.6, edgePower: 2.6,
        shadow: '#08060D', metalness: 0.6, roughness: 0.42, env: 0.55,
        nodes: 0xA78BFA, rimLights: [0x8B5CF6, 0xC4B5FD], blend: 'add',
    },
    light: {
        highlight: '#8B5CF6', main: '#7041A6', secondary: '#8965B3', base: '#D6C5EB',
        hover: '#6D28D9', hoverGlow: 0.0, edge: '#E4D9F2', edgeStrength: 0.45, edgePower: 2.8,
        shadow: '#3b2a55', metalness: 0.45, roughness: 0.4, env: 0.85,
        nodes: 0x8965B3, rimLights: [0x8B5CF6, 0xE4D9F2], blend: 'normal',
    },
};

export function mountShield(el, opts = {}) {
    const full = !!opts.trapScroll; // the /3d/ page: model fills the screen, every gesture drives it
    // background: a decorative layer behind text; no dragging (links above stay clickable),
    // it just leans toward the pointer anywhere inside opts.pointerArea
    const bg = !!opts.background;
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
    if (bg) {
        canvas.setAttribute('aria-hidden', 'true');
        canvas.style.pointerEvents = 'none';
    } else {
        canvas.setAttribute('role', 'img');
        canvas.setAttribute('aria-label', opts.label || '3D model of a shield with a padlock and circuit lines');
    }
    el.appendChild(canvas);

    const scene = new THREE.Scene();
    // soft studio reflections, so the metal and porcelain finishes read as real materials
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);

    // pivot: user rotation; tilt: hover lean; float: idle bob
    const pivot = new THREE.Group();
    const tilt = new THREE.Group();
    const float = new THREE.Group();
    scene.add(pivot); pivot.add(tilt); tilt.add(float);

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

    // ---------- material: theme finish + glowing edges ----------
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
    const material = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide });
    material.onBeforeCompile = (shader) => {
        Object.assign(shader.uniforms, uniforms);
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
uniform float uRimStrength;
uniform float uRimPower;
uniform float uShift;
uniform float uHover;`)
            .replace('#include <color_fragment>', `#include <color_fragment>
	// front: highlight at the top, main in the middle, secondary below; slides a little as the shield turns
	float gy = clamp(0.5 - 0.42 * (vWPos.y + 0.3 * vWPos.x) + 0.12 * sin(uShift * 0.5), 0.0, 1.0);
	vec3 face = gy < 0.5 ? mix(uHighlight, uMain, gy * 2.0) : mix(uMain, uSecondary, gy * 2.0 - 1.0);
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
	// hover: the edge glow brightens and a faint violet light fills the body
	totalEmissiveRadiance = uEdge * (0.85 + 0.15 * h) * fres * uRimStrength * (1.0 + 0.3 * uHover) + uHoverCol * uHoverGlow * uHover;`);
    };

    // Network "nodes" drifting around the shield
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
        hemi.groundColor.set(f.shadow);
        uniforms.uRimStrength.value = f.edgeStrength;
        uniforms.uRimPower.value = f.edgePower;
        material.metalness = f.metalness;
        material.roughness = f.roughness;
        material.envMapIntensity = f.env;
        rimA.color.set(f.rimLights[0]);
        rimB.color.set(f.rimLights[1]);
        pMat.color.set(f.nodes);
        pMat.blending = f.blend === 'add' ? THREE.AdditiveBlending : THREE.NormalBlending;
        pMat.needsUpdate = true;
    }
    applyTheme();
    new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    let dist = 6, aspectK = 1;

    fetch(opts.shapes)
        .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then((data) => {
            const toV = (pts) => pts.map(([x, y]) => new THREE.Vector2(x, y));
            const shapes = data.shapes.map((sh) => {
                const shape = new THREE.Shape(toV(sh.outer));
                sh.holes.forEach((h) => shape.holes.push(new THREE.Path(toV(h))));
                return shape;
            });
            const depth = 0.14;
            const geo = new THREE.ExtrudeGeometry(shapes, {
                depth, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.012, bevelSegments: 3, curveSegments: 4,
            });
            geo.deleteAttribute('uv');
            geo.translate(0, 0, -depth / 2);
            geo.computeBoundingBox();
            const bb = geo.boundingBox;

            const mesh = new THREE.Mesh(geo, material);
            const size = bb.getSize(new THREE.Vector3());
            const centre = bb.getCenter(new THREE.Vector3());
            const s = 2.2 / Math.max(size.x, size.y);
            mesh.scale.setScalar(s);
            mesh.position.set(-centre.x * s, -centre.y * s, 0);
            float.add(mesh);

            const fit = 1.1 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
            dist = fit * (full || bg ? 1.12 : 1.27);
            resize();
            el.classList.add('is-ready');
        })
        .catch(() => el.classList.add('is-failed'));

    // ---------- drag to spin ----------
    let rotY = 0, rotX = 0, velY = 0, velX = 0, lastMove = 0;
    let hovering = false, hoverAmt = 0, px = 0, py = 0, dragId = null, lastX = 0, lastY = 0;

    if (bg) {
        // follow the pointer across the whole area (the canvas itself ignores the mouse)
        const area = opts.pointerArea || el;
        area.addEventListener('pointermove', (e) => {
            if (e.pointerType === 'touch') return;
            const r = canvas.getBoundingClientRect();
            px = THREE.MathUtils.clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
            py = THREE.MathUtils.clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1);
            hovering = true;
        });
        area.addEventListener('pointerleave', () => { hovering = false; px = py = 0; });
    } else {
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
    }

    // ---------- sizing, visibility, loop ----------
    function resize() {
        const w = el.clientWidth, h = el.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        // the shield is a little wider than tall: back off on narrow (portrait) screens so it fits
        aspectK = Math.max(1, 1.1 / camera.aspect);
    }
    new ResizeObserver(resize).observe(el);

    let visible = true;
    new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }, { threshold: 0 }).observe(el);

    const clock = new THREE.Clock();
    let t = 0;
    const pos = pGeo.attributes.position;

    renderer.setAnimationLoop(() => {
        if (!visible || document.hidden) { clock.getDelta(); return; }
        const dt = Math.min(clock.getDelta(), 0.05);
        if (!reduce) t += dt;

        // inertia after a drag, then ease back into a slow sway when idle
        if (dragId === null) {
            rotY += velY; rotX += velX;
            velY *= 0.94; velX *= 0.94;
            if (!reduce && performance.now() - lastMove > 2500) {
                const sway = Math.sin(t * 0.45) * 0.55;
                rotY += (sway - rotY) * 0.02;
                rotX += (0 - rotX) * 0.03;
            }
            rotX = THREE.MathUtils.clamp(rotX, -0.7, 0.7);
        }
        pivot.rotation.set(rotX, rotY, 0);

        // hover: lean toward the pointer, glow a little brighter, nodes speed up
        hoverAmt += ((hovering && dragId === null ? 1 : 0) - hoverAmt) * 0.08;
        tilt.rotation.y += (px * 0.22 * hoverAmt - tilt.rotation.y) * 0.08;
        tilt.rotation.x += (py * 0.15 * hoverAmt - tilt.rotation.x) * 0.08;
        tilt.scale.setScalar(1 + 0.04 * hoverAmt);
        uniforms.uHover.value = hoverAmt;
        float.position.y = reduce ? 0 : Math.sin(t * 1.2) * 0.05;

        // the edge glow's hue follows the rotation (and drifts very slowly on its own)
        uniforms.uShift.value = rotY * 2.2 + rotX * 1.4 + tilt.rotation.y * 2.5 + t * 0.12;

        // nodes orbit; on hover they spread out a little
        const spin = t * (0.12 + 0.25 * hoverAmt);
        const spread = 1 + 0.12 * hoverAmt;
        const c = Math.cos(spin), s = Math.sin(spin);
        for (let i = 0; i < COUNT; i++) {
            const x = base[i * 3], y = base[i * 3 + 1], z = base[i * 3 + 2];
            pos.setXYZ(i, (x * c - z * s) * spread, y * spread + Math.sin(t + i) * 0.03, (x * s + z * c) * spread);
        }
        pos.needsUpdate = true;
        pMat.opacity = 0.5 + 0.35 * hoverAmt;

        camera.position.set(0, 0, dist * aspectK);
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
    });
}
