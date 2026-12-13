// Binary grid behind the intro text: rows and columns of 0s and 1s.
// - slow waves of light drift across the grid (like the ribbons background)
// - a violet gradient runs across it, from the theme palette
// - digits flip all the time; now and then a sweep runs along a row or a column,
//   flipping every digit it passes
// - near the pointer, digits light up and flip faster
// It stays faint so the text above keeps at least 4.5:1 contrast, ignores the mouse
// (links stay clickable), pauses off screen, and holds still for reduced motion.
(function () {
    var host = document.querySelector('.intro-text');
    if (!host) return;
    var area = host.closest('.intro') || host;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var canvas = document.createElement('canvas');
    canvas.className = 'binary-field';
    canvas.setAttribute('aria-hidden', 'true');
    host.insertBefore(canvas, host.firstChild);
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var PALETTE = {
        dark: { a: [139, 92, 246], b: [196, 181, 253], max: 0.2, min: 0.04 },   // #8B5CF6 to #C4B5FD
        light: { a: [112, 65, 166], b: [139, 92, 246], max: 0.17, min: 0.035 }, // #7041A6 to #8B5CF6
    };
    var CELL_W = 15, CELL_H = 20, FONT = 13;
    var cols = 0, rows = 0, digits = [], glow = [], dpr = 1, w = 0, h = 0;
    var mx = -1e4, my = -1e4, hover = 0, hovering = false;
    var sweep = null, nextSweep = 1.5;

    function resize() {
        var r = canvas.getBoundingClientRect();
        w = r.width; h = r.height;
        if (!w || !h) return;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        var c = Math.ceil(w / CELL_W), rr = Math.ceil(h / CELL_H);
        if (c !== cols || rr !== rows) {
            cols = c; rows = rr;
            digits = new Uint8Array(cols * rows);
            glow = new Float32Array(cols * rows);
            for (var i = 0; i < digits.length; i++) digits[i] = Math.random() < 0.5 ? 1 : 0;
        }
        draw(0);
    }

    function theme() {
        return document.documentElement.getAttribute('data-theme') === 'light' ? PALETTE.light : PALETTE.dark;
    }

    var t = 0, last = performance.now(), visible = true;
    function draw(dt) {
        if (!w || !h) return;
        var p = theme();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        ctx.font = FONT + 'px ui-monospace, "Cascadia Mono", Consolas, Menlo, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        // random flips everywhere (a few per frame), more near the pointer
        if (!reduce && dt > 0) {
            var flips = Math.round(digits.length * 0.25 * dt);
            for (var f = 0; f < flips; f++) {
                var k = (Math.random() * digits.length) | 0;
                digits[k] ^= 1; glow[k] = Math.max(glow[k], 0.35);
            }
            // a sweep along one row or one column, flipping what it passes
            nextSweep -= dt;
            if (!sweep && nextSweep <= 0) {
                var isRow = Math.random() < 0.5;
                sweep = { row: isRow, line: (Math.random() * (isRow ? rows : cols)) | 0, pos: -2, len: isRow ? cols : rows, dir: Math.random() < 0.5 ? 1 : -1 };
                nextSweep = 2.2 + Math.random() * 2.5;
            }
            if (sweep) {
                var before = Math.floor(sweep.pos);
                sweep.pos += dt * (sweep.row ? 34 : 18);
                for (var s = Math.max(0, before); s <= Math.min(sweep.len - 1, Math.floor(sweep.pos)); s++) {
                    var idx = sweep.dir > 0 ? s : sweep.len - 1 - s;
                    var cell = sweep.row ? sweep.line * cols + idx : idx * cols + sweep.line;
                    digits[cell] ^= 1; glow[cell] = 1;
                }
                if (sweep.pos > sweep.len + 2) sweep = null;
            }
        }
        hover += ((hovering ? 1 : 0) - hover) * Math.min(1, dt * 6);

        var R = 90; // pointer radius in px
        for (var y = 0; y < rows; y++) {
            var cy = y * CELL_H + CELL_H / 2;
            for (var x = 0; x < cols; x++) {
                var i = y * cols + x;
                var cx = x * CELL_W + CELL_W / 2;
                // two slow waves crossing: bands of light drifting through the grid
                var wave = 0.5 + 0.5 * Math.sin(cx * 0.012 + cy * 0.006 - t * 0.5);
                wave = wave * 0.65 + 0.35 * (0.5 + 0.5 * Math.sin(cx * 0.005 - cy * 0.014 + t * 0.32));
                // pointer: light up nearby digits and flip them faster
                var d = Math.hypot(cx - mx, cy - my);
                var near = d < R ? (1 - d / R) * hover : 0;
                if (near > 0.15 && !reduce && Math.random() < near * dt * 6) { digits[i] ^= 1; glow[i] = 1; }
                var a = p.min + (p.max - p.min) * Math.max(wave * wave, near, glow[i]);
                if (glow[i] > 0) glow[i] = Math.max(0, glow[i] - dt * 1.6);
                // violet gradient: across the grid, nudged by the wave
                var g = Math.min(1, Math.max(0, x / cols * 0.7 + wave * 0.3 + near * 0.4));
                ctx.fillStyle = 'rgba(' + Math.round(p.a[0] + (p.b[0] - p.a[0]) * g) + ',' + Math.round(p.a[1] + (p.b[1] - p.a[1]) * g) + ',' + Math.round(p.a[2] + (p.b[2] - p.a[2]) * g) + ',' + a.toFixed(3) + ')';
                ctx.fillText(digits[i] ? '1' : '0', cx, cy);
            }
        }
    }

    // the motion is slow, so 24 redraws a second is plenty and keeps it light on phones
    var STEP = 1 / 24, acc = 0;
    function frame(now) {
        var dt = Math.min((now - last) / 1000, 0.1);
        last = now;
        if (visible && !document.hidden) {
            acc += dt;
            if (acc >= STEP) {
                var step = Math.min(acc, 0.1);
                acc = 0;
                if (!reduce) t += step;
                draw(step);
            }
        }
        if (!reduce) requestAnimationFrame(frame);
    }

    area.addEventListener('pointermove', function (e) {
        if (e.pointerType === 'touch') return;
        var r = canvas.getBoundingClientRect();
        mx = e.clientX - r.left; my = e.clientY - r.top;
        hovering = true;
    });
    area.addEventListener('pointerleave', function () { hovering = false; });

    new ResizeObserver(resize).observe(canvas);
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(canvas);
    }
    new MutationObserver(function () { draw(0); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    resize();
    requestAnimationFrame(frame);
})();
