// 3D shield for the home page intro and the /3d/ page, drawn with three.js.
// Drag to spin; on hover it leans toward the pointer. No zoom.
//
// The model is built in the browser: the icon's outlines (traced from
// cyber-security.png into assets/3d/cyber-security-shapes.json) are extruded into
// a solid, bevelled shield. That is about 11 KB instead of a multi-megabyte GLB.
//
// Colour: a gradient in one family (indigo, violet, blue) that is worked out per
// pixel from the direction each surface faces and from the model's rotation, so
// the colours flow across the shield as it turns or leans. Lighter tints in the
// dark theme, deeper shades in the light theme.
import * as THREE from 'three';

const PALETTES = {
    dark: ['#818cf8', '#a78bfa', '#60a5fa'],  // indigo 400, violet 400, blue 400
    light: ['#4f46e5', '#7c3aed', '#2563eb'], // indigo 600, violet 600, blue 600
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
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);

    // pivot: user rotation; tilt: hover lean; float: idle bob
    const pivot = new THREE.Group();
    const tilt = new THREE.Group();
    const float = new THREE.Group();
    scene.add(pivot); pivot.add(tilt); tilt.add(float);

    scene.add(new THREE.HemisphereLight(0xeef0ff, 0x10102a, 1.1));
    const key = new THREE.DirectionalLight(0xffffff, 1.5);
    key.position.set(2, 3, 4);
    scene.add(key);
    const rimA = new THREE.PointLight(0x818cf8, 16, 12);
    rimA.position.set(-2.5, 1.5, 1.5);
    const rimB = new THREE.PointLight(0xa78bfa, 14, 12);
    rimB.position.set(2.5, -1.5, 1.2);
    scene.add(rimA, rimB);

    // ---------- colour-shifting material ----------
    const uniforms = {
        uC0: { value: new THREE.Color() },
        uC1: { value: new THREE.Color() },
        uC2: { value: new THREE.Color() },
        uShift: { value: 0 },
    };
    const material = new THREE.MeshStandardMaterial({
        metalness: 0.4,
        roughness: 0.32,
        emissive: 0xffffff,
        emissiveIntensity: 0.3,
        side: THREE.DoubleSide,
    });
    material.onBeforeCompile = (shader) => {
        Object.assign(shader.uniforms, uniforms);
        shader.vertexShader = shader.vertexShader
            .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;\nvarying vec3 vWNorm;')
            .replace('#include <project_vertex>', '#include <project_vertex>\n\tvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;\n\tvWNorm = normalize(mat3(modelMatrix) * objectNormal);');
        shader.fragmentShader = shader.fragmentShader
            .replace('#include <common>', `#include <common>
varying vec3 vWPos;
varying vec3 vWNorm;
uniform vec3 uC0;
uniform vec3 uC1;
uniform vec3 uC2;
uniform float uShift;
vec3 shieldPalette(float t) {
    t = fract(t) * 3.0;
    if (t < 1.0) return mix(uC0, uC1, smoothstep(0.0, 1.0, t));
    if (t < 2.0) return mix(uC1, uC2, smoothstep(0.0, 1.0, t - 1.0));
    return mix(uC2, uC0, smoothstep(0.0, 1.0, t - 2.0));
}`)
            .replace('#include <color_fragment>', `#include <color_fragment>
	vec3 wn = normalize(vWNorm);
	float g = 0.22 * vWPos.y + 0.12 * vWPos.x + 0.28 * wn.x - 0.18 * wn.y + uShift;
	diffuseColor.rgb = shieldPalette(g);`)
            .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n\ttotalEmissiveRadiance *= diffuseColor.rgb;');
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

    let baseGlow = 0.3;
    function applyTheme() {
        const light = document.documentElement.getAttribute('data-theme') === 'light';
        const p = light ? PALETTES.light : PALETTES.dark;
        uniforms.uC0.value.set(p[0]);
        uniforms.uC1.value.set(p[1]);
        uniforms.uC2.value.set(p[2]);
        baseGlow = light ? 0.14 : 0.3;
        material.metalness = light ? 0.25 : 0.4;
        pMat.color.set(light ? 0x6366f1 : 0xa5b4fc);
        pMat.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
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
    canvas.addEventListener('pointerenter', () => { hovering = true; });
    canvas.addEventListener('pointerleave', () => { hovering = false; px = py = 0; });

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
        material.emissiveIntensity = baseGlow * (1 + 0.8 * hoverAmt);
        float.position.y = reduce ? 0 : Math.sin(t * 1.2) * 0.05;

        // colours follow the rotation (and drift very slowly on their own)
        uniforms.uShift.value = rotY * 0.32 + rotX * 0.2 + tilt.rotation.y * 0.45 + tilt.rotation.x * 0.25 + t * 0.015;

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
