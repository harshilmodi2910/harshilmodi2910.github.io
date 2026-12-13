// 3D shield for the home page intro and the /3d/ page, drawn with three.js.
// Drag to spin, scroll (or pinch) to zoom, gentle tilt toward the pointer on hover.
//
// The model is built in the browser: the icon's outlines (traced from
// cyber-security.png into assets/3d/cyber-security-shapes.json) are extruded into
// a solid, bevelled shield. That is about 11 KB instead of a multi-megabyte GLB.
//
// In the intro (trapScroll: false) the wheel only zooms while there is room to
// zoom; at the far limit, scrolling down moves the page as usual, so the hero
// never traps the page. On touch screens a sideways drag spins the model and an
// up/down drag still scrolls the page.
import * as THREE from 'three';

const TOP = new THREE.Color('#22d3ee');    // cyan, from the HM logo
const BOTTOM = new THREE.Color('#00f5a0'); // mint green, from the HM logo

export function mountShield(el, opts = {}) {
    const trapScroll = !!opts.trapScroll;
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
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);

    // pivot: user rotation; tilt: hover lean; float: idle bob
    const pivot = new THREE.Group();
    const tilt = new THREE.Group();
    const float = new THREE.Group();
    scene.add(pivot); pivot.add(tilt); tilt.add(float);

    scene.add(new THREE.HemisphereLight(0xbfefff, 0x0b1020, 1.1));
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(2, 3, 4);
    scene.add(key);
    const rimA = new THREE.PointLight(0x22d3ee, 18, 12);
    rimA.position.set(-2.5, 1.5, 1.5);
    const rimB = new THREE.PointLight(0x8b5cf6, 14, 12);
    rimB.position.set(2.5, -1.5, 1.2);
    scene.add(rimA, rimB);

    // Gradient colour per vertex; the emissive glow follows the same gradient.
    const material = new THREE.MeshStandardMaterial({
        vertexColors: true,
        metalness: 0.45,
        roughness: 0.3,
        emissive: 0xffffff,
        emissiveIntensity: 0.32,
        side: THREE.DoubleSide,
    });
    material.onBeforeCompile = (shader) => {
        shader.fragmentShader = shader.fragmentShader.replace(
            '#include <emissivemap_fragment>',
            '#include <emissivemap_fragment>\n\ttotalEmissiveRadiance *= vColor.rgb;'
        );
    };

    // Network "nodes" drifting around the shield
    const COUNT = coarse ? 90 : 160;
    const base = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
        const r = 1.35 + Math.random() * 0.55;
        const a = Math.random() * Math.PI * 2;
        const y = (Math.random() - 0.5) * 2.0;
        base[i * 3] = Math.cos(a) * r;
        base[i * 3 + 1] = y;
        base[i * 3 + 2] = Math.sin(a) * r * 0.55;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(base.slice(), 3));
    const pMat = new THREE.PointsMaterial({ size: 0.03, color: 0x22d3ee, transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending });
    const points = new THREE.Points(pGeo, pMat);
    scene.add(points);

    function applyTheme() {
        const light = document.documentElement.getAttribute('data-theme') === 'light';
        material.emissiveIntensity = light ? 0.12 : 0.32;
        material.metalness = light ? 0.25 : 0.45;
        pMat.color.set(light ? 0x0891b2 : 0x22d3ee);
        pMat.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
        pMat.needsUpdate = true;
        baseGlow = material.emissiveIntensity;
    }
    let baseGlow = 0.32;
    applyTheme();
    new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    // Camera distance limits are set once the model size is known
    let dist = 6, target = 6, minD = 3, maxD = 7, aspectK = 1;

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

            // gradient colour from bottom (mint) to top (cyan)
            const pos = geo.attributes.position;
            const col = new Float32Array(pos.count * 3);
            const tmp = new THREE.Color();
            for (let i = 0; i < pos.count; i++) {
                const t = (pos.getY(i) - bb.min.y) / (bb.max.y - bb.min.y || 1);
                tmp.copy(BOTTOM).lerp(TOP, t);
                col[i * 3] = tmp.r; col[i * 3 + 1] = tmp.g; col[i * 3 + 2] = tmp.b;
            }
            geo.setAttribute('color', new THREE.BufferAttribute(col, 3));

            const mesh = new THREE.Mesh(geo, material);
            const size = bb.getSize(new THREE.Vector3());
            const centre = bb.getCenter(new THREE.Vector3());
            const s = 2.2 / Math.max(size.x, size.y);
            mesh.scale.setScalar(s);
            mesh.position.set(-centre.x * s, -centre.y * s, 0);
            float.add(mesh);

            const fit = 1.1 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
            maxD = fit * (trapScroll ? 1.9 : 1.32);
            minD = fit * (trapScroll ? 0.6 : 0.85);
            dist = target = trapScroll ? fit * 1.12 : maxD;
            resize();
            el.classList.add('is-ready');
        })
        .catch(() => el.classList.add('is-failed'));

    // ---------- controls ----------
    let rotY = 0, rotX = 0, velY = 0, velX = 0, lastMove = 0;
    let hovering = false, hoverAmt = 0, px = 0, py = 0;
    const pointers = new Map();
    let pinchStart = 0, pinchDist = 0, dragging = false, interacted = false;

    // in the intro an up/down swipe still scrolls the page; on the full-screen page every gesture drives the model
    canvas.style.touchAction = trapScroll ? 'none' : 'pan-y';
    canvas.style.cursor = 'grab';

    function markInteracted() {
        if (!interacted) { interacted = true; el.classList.add('is-touched'); }
    }

    canvas.addEventListener('pointerdown', (e) => {
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        canvas.setPointerCapture(e.pointerId);
        if (pointers.size === 2) {
            const [a, b] = [...pointers.values()];
            pinchStart = Math.hypot(a.x - b.x, a.y - b.y);
            pinchDist = target;
        }
        dragging = true;
        canvas.style.cursor = 'grabbing';
        velX = velY = 0;
    });
    canvas.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        px = ((e.clientX - r.left) / r.width) * 2 - 1;
        py = ((e.clientY - r.top) / r.height) * 2 - 1;
        const p = pointers.get(e.pointerId);
        if (!p) return;
        if (pointers.size === 2) {
            p.x = e.clientX; p.y = e.clientY;
            const [a, b] = [...pointers.values()];
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (pinchStart > 0) target = THREE.MathUtils.clamp(pinchDist * (pinchStart / d), minD, maxD);
            markInteracted();
            return;
        }
        const dx = e.clientX - p.x, dy = e.clientY - p.y;
        p.x = e.clientX; p.y = e.clientY;
        velY = dx * 0.008;
        velX = dy * 0.006;
        rotY += velY;
        rotX = THREE.MathUtils.clamp(rotX + velX, -0.7, 0.7);
        lastMove = performance.now();
        markInteracted();
    });
    function release(e) {
        pointers.delete(e.pointerId);
        if (pointers.size < 2) pinchStart = 0;
        if (pointers.size === 0) { dragging = false; canvas.style.cursor = 'grab'; lastMove = performance.now(); }
    }
    canvas.addEventListener('pointerup', release);
    canvas.addEventListener('pointercancel', release);
    canvas.addEventListener('pointerenter', () => { hovering = true; });
    canvas.addEventListener('pointerleave', () => { hovering = false; px = py = 0; });

    canvas.addEventListener('wheel', (e) => {
        const zoomingIn = e.deltaY < 0;
        const room = zoomingIn ? target > minD + 0.01 : target < maxD - 0.01;
        if (!trapScroll && !room) return; // at the limit: let the page scroll
        e.preventDefault();
        target = THREE.MathUtils.clamp(target * Math.exp(e.deltaY * 0.0012), minD, maxD);
        markInteracted();
    }, { passive: false });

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
        if (!dragging) {
            rotY += velY; rotX += velX;
            velY *= 0.94; velX *= 0.94;
            const idle = performance.now() - lastMove > 2500;
            if (idle && !reduce) {
                const sway = Math.sin(t * 0.45) * 0.55;
                rotY += (sway - rotY) * 0.02;
                rotX += (0 - rotX) * 0.03;
            }
            rotX = THREE.MathUtils.clamp(rotX, -0.7, 0.7);
        }
        pivot.rotation.set(rotX, rotY, 0);

        // hover: lean toward the pointer, glow a little brighter, nodes speed up
        hoverAmt += ((hovering && !dragging ? 1 : 0) - hoverAmt) * 0.08;
        tilt.rotation.y += (px * 0.35 * hoverAmt - tilt.rotation.y) * 0.08;
        tilt.rotation.x += (py * 0.25 * hoverAmt - tilt.rotation.x) * 0.08;
        tilt.scale.setScalar(1 + 0.04 * hoverAmt);
        material.emissiveIntensity = baseGlow * (1 + 0.9 * hoverAmt);
        float.position.y = reduce ? 0 : Math.sin(t * 1.2) * 0.05;

        // nodes orbit; on hover they spread out a little
        const spin = t * (0.12 + 0.25 * hoverAmt);
        const spread = 1 + 0.12 * hoverAmt;
        const c = Math.cos(spin), s = Math.sin(spin);
        for (let i = 0; i < COUNT; i++) {
            const x = base[i * 3], y = base[i * 3 + 1], z = base[i * 3 + 2];
            pos.setXYZ(i, (x * c - z * s) * spread, y * spread + Math.sin(t + i) * 0.03, (x * s + z * c) * spread);
        }
        pos.needsUpdate = true;
        pMat.opacity = 0.55 + 0.35 * hoverAmt;

        dist += (target - dist) * 0.12;
        camera.position.set(0, 0, dist * aspectK);
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
    });
}
