// 3D shield for the home page intro and the /3d/ page, drawn with three.js.
// Drag to spin; on hover it leans toward the pointer. No zoom.
//
// The model is built in the browser: the icon's outlines (traced from
// cyber-security.png into assets/3d/cyber-security-shapes.json) are extruded into
// a solid, bevelled shield. That is about 11 KB instead of a multi-megabyte GLB.
//
// Colour: a violet gradient body (highlight at the top, main colour in the middle,
// base colour below) that slides a little as the shield turns; the edges glow,
// and on hover the body warms toward the hover colour and the glow brightens.
// The dark theme uses the exact material colours from the brief.
import * as THREE from 'three';
import { RoomEnvironment } from '../three/addons/RoomEnvironment.js';

// base: [top highlight, main, base], hover: colour the body warms toward,
// rim: edge glow, shadow: ambient shadow tint
const FINISH = {
    dark: {
        base: ['#8B5CF6', '#6841A5', '#302044'], hover: '#A78BFA', shadow: '#08060D',
        metalness: 0.35, roughness: 0.32, env: 0.65,
        rim: ['#C4B5FD', '#C4B5FD'], rimStrength: 0.85, rimPower: 2.3,
        nodes: 0xA78BFA, rimLights: [0x8B5CF6, 0xC4B5FD],
    },
    light: {
        base: ['#9f7aea', '#8b5cf6', '#6d28d9'], hover: '#a78bfa', shadow: '#2a1f40',
        metalness: 0.3, roughness: 0.32, env: 0.9,
        rim: ['#ddd6fe', '#a78bfa'], rimStrength: 0.55, rimPower: 2.4,
        nodes: 0x8b5cf6, rimLights: [0x8b5cf6, 0xa78bfa],
    },
};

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
    canvas.setAttribute('aria-label', opts.label || '3D model of a shield with a padlock and circuit lines');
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
    const key = new THREE.DirectionalLight(0xffffff, 1.2);
    key.position.set(2, 3, 4);
    scene.add(key);
    const rimA = new THREE.PointLight(0x818cf8, 16, 12);
    rimA.position.set(-2.5, 1.5, 1.5);
    const rimB = new THREE.PointLight(0xa78bfa, 14, 12);
    rimB.position.set(2.5, -1.5, 1.2);
    scene.add(rimA, rimB);

    // ---------- material: theme finish + glowing edges ----------
    const uniforms = {
        uBase0: { value: new THREE.Color() },
        uBase1: { value: new THREE.Color() },
        uBase2: { value: new THREE.Color() },
        uHoverCol: { value: new THREE.Color() },
        uRim0: { value: new THREE.Color() },
        uRim1: { value: new THREE.Color() },
        uRimStrength: { value: 1 },
        uRimPower: { value: 2 },
        uShift: { value: 0 },
        uHover: { value: 0 },
    };
    const material = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide });
    material.onBeforeCompile = (shader) => {
        Object.assign(shader.uniforms, uniforms);
        shader.vertexShader = shader.vertexShader
            .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;\nvarying vec3 vWNorm;')
            .replace('#include <project_vertex>', '#include <project_vertex>\n\tvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;\n\tvWNorm = normalize(mat3(modelMatrix) * objectNormal);');
        shader.fragmentShader = shader.fragmentShader
            .replace('#include <common>', `#include <common>
varying vec3 vWPos;
varying vec3 vWNorm;
uniform vec3 uBase0;
uniform vec3 uBase1;
uniform vec3 uBase2;
uniform vec3 uHoverCol;
uniform vec3 uRim0;
uniform vec3 uRim1;
uniform float uRimStrength;
uniform float uRimPower;
uniform float uShift;
uniform float uHover;`)
            .replace('#include <color_fragment>', `#include <color_fragment>
	// violet gradient on the body: light at the top, #8B5CF6 in the middle, deep at the bottom;
	// it slides a little as the shield turns
	float gy = clamp(0.5 - 0.42 * (vWPos.y + 0.3 * vWPos.x) + 0.12 * sin(uShift * 0.5), 0.0, 1.0);
	diffuseColor.rgb = gy < 0.5 ? mix(uBase0, uBase1, gy * 2.0) : mix(uBase1, uBase2, gy * 2.0 - 1.0);
	// hover: the body warms toward the hover colour
	diffuseColor.rgb = mix(diffuseColor.rgb, uHoverCol, 0.35 * uHover);`)
            .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
	// edges facing away from the camera glow; the hue drifts between the two accent shades as the shield turns
	vec3 wn = normalize(vWNorm);
	vec3 toCam = normalize(cameraPosition - vWPos);
	float fres = pow(1.0 - abs(dot(wn, toCam)), uRimPower);
	float h = 0.5 + 0.5 * sin(uShift + vWPos.y * 1.4 + vWPos.x * 0.8);
	// hover: the edge glow brightens and a faint violet light fills the body
	totalEmissiveRadiance = mix(uRim0, uRim1, h) * fres * uRimStrength * (1.0 + 1.2 * uHover) + uHoverCol * 0.1 * uHover;`);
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
        uniforms.uBase0.value.set(f.base[0]);
        uniforms.uBase1.value.set(f.base[1]);
        uniforms.uBase2.value.set(f.base[2]);
        uniforms.uHoverCol.value.set(f.hover);
        hemi.groundColor.set(f.shadow);
        uniforms.uRim0.value.set(f.rim[0]);
        uniforms.uRim1.value.set(f.rim[1]);
        uniforms.uRimStrength.value = f.rimStrength;
        uniforms.uRimPower.value = f.rimPower;
        material.metalness = f.metalness;
        material.roughness = f.roughness;
        material.envMapIntensity = f.env;
        rimA.color.set(f.rimLights[0]);
        rimB.color.set(f.rimLights[1]);
        pMat.color.set(f.nodes);
        pMat.blending = f === FINISH.light ? THREE.NormalBlending : THREE.AdditiveBlending;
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
            dist = fit * (full ? 1.12 : 1.32);
            resize();
            el.classList.add('is-ready');
        })
        .catch(() => el.classList.add('is-failed'));

    // ---------- drag to spin ----------
    let rotY = 0, rotX = 0, velY = 0, velX = 0, lastMove = 0;
    let hovering = false, hoverAmt = 0, px = 0, py = 0, dragId = null, lastX = 0, lastY = 0;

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
        tilt.rotation.y += (px * 0.35 * hoverAmt - tilt.rotation.y) * 0.08;
        tilt.rotation.x += (py * 0.25 * hoverAmt - tilt.rotation.x) * 0.08;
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
