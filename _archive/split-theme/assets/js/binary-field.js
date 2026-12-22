// Binary grid behind the whole page: rows and columns of 0s and 1s.
// - one fixed canvas the size of the window, behind everything (pointer-events off)
// - the grid scrolls with the page, so it reads as the page's texture, not a screen
// - slow waves of light drift across it, with an emerald-to-cyan gradient from the theme palette
// - digits flip all the time; now and then a sweep runs along a row or a column
// - near the pointer, digits light up and flip faster
// - faint: CSS fades it further behind the reading column (see .binary-field), and
//   the digits there, all but invisible, are not drawn at all
// Drawn from a pre-rendered glyph atlas (drawImage is far cheaper than fillText per
// cell), 24 redraws a second, paused in background tabs, still for reduced motion.
// Scrolling stays cheap: the canvas is one row taller than the window and is slid
// with a CSS transform for the part of a row, so it is only redrawn when a new row
// comes into view, and the shimmer holds still while the page is moving.
(function () {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var canvas = document.createElement('canvas');
    canvas.className = 'binary-field';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(canvas, document.body.firstChild);
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Colours come from the theme tokens (--accent to --accent-secondary). Digits are
    // drawn at full strength; the canvas's CSS opacity (--grid-opacity) sets the peak.
    var FALLBACK = { dark: ['#10b981', '#06b6d4'], light: ['#115e59', '#2563eb'] };
    var CELL_W = 16, CELL_H = 22, FONT = 13;
    var GRADS = 8, ALPHAS = 12; // atlas: 2 digits x 8 colour steps x 12 alpha steps
    var cols = 0, rows = 0, digits, glow, dpr = 1, w = 0, h = 0;
    var atlas = null, aw = 0, ah = 0;
    var mx = -1e4, my = -1e4, hover = 0, hovering = false;
    var sweep = null, nextSweep = 1.5;

    function rgb(value, fallback) {
        var m = /^#?([0-9a-f]{6})$/i.exec((value || '').trim()) || /^#?([0-9a-f]{6})$/i.exec(fallback);
        var n = parseInt(m[1], 16);
        return [n >> 16 & 255, n >> 8 & 255, n & 255];
    }
    function theme() {
        var root = document.documentElement;
        var light = root.getAttribute('data-theme') === 'light' || root.classList.contains('light');
        var css = getComputedStyle(root), fb = light ? FALLBACK.light : FALLBACK.dark;
        return {
            a: rgb(css.getPropertyValue('--accent'), fb[0]),
            b: rgb(css.getPropertyValue('--accent-secondary'), fb[1]),
            max: 1,
            min: 0.2
        };
    }

    // One sprite per (digit, colour step, alpha step), laid out in a grid
    function buildAtlas() {
        var p = theme();
        aw = Math.ceil(CELL_W * dpr); ah = Math.ceil(CELL_H * dpr);
        atlas = document.createElement('canvas');
        atlas.width = aw * GRADS * 2;
        atlas.height = ah * ALPHAS;
        var a = atlas.getContext('2d');
        a.font = (FONT * dpr) + 'px ui-monospace, "Cascadia Mono", Consolas, Menlo, monospace';
        a.textAlign = 'center';
        a.textBaseline = 'middle';
        for (var al = 0; al < ALPHAS; al++) {
            var alpha = p.min + (p.max - p.min) * (al / (ALPHAS - 1));
            for (var g = 0; g < GRADS; g++) {
                var k = g / (GRADS - 1);
                var col = 'rgba(' + Math.round(p.a[0] + (p.b[0] - p.a[0]) * k) + ',' + Math.round(p.a[1] + (p.b[1] - p.a[1]) * k) + ',' + Math.round(p.a[2] + (p.b[2] - p.a[2]) * k) + ',' + alpha.toFixed(3) + ')';
                a.fillStyle = col;
                for (var d = 0; d < 2; d++) {
                    a.fillText(d ? '1' : '0', ((d * GRADS + g) + 0.5) * aw, (al + 0.5) * ah);
                }
            }
        }
    }

    function resize() {
        w = window.innerWidth; h = window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round((h + CELL_H) * dpr); // one spare row to slide into
        canvas.style.height = (h + CELL_H) + 'px';
        // style.css fades the canvas to 10% behind the middle 840px (wider screens
        // only), which leaves those digits practically invisible: don't draw them
        if (w > 760) {
            skipA = Math.ceil((w / 2 - 400) / CELL_W);
            skipB = Math.floor((w / 2 + 400) / CELL_W);
        } else { skipA = skipB = -1; }
        var c = Math.ceil(w / CELL_W) + 1, r = Math.ceil(h / CELL_H) + 2;
        if (c !== cols || r !== rows) {
            cols = c; rows = r;
            digits = new Uint8Array(cols * rows);
            glow = new Float32Array(cols * rows);
            for (var i = 0; i < digits.length; i++) digits[i] = Math.random() < 0.5 ? 1 : 0;
        }
        buildAtlas();
        fullNext = true;
        draw(0);
    }

    var t = 0, last = performance.now(), parity = 0, fullNext = true;
    var skipA = -1, skipB = -1; // columns hidden behind the reading column (see resize)
    // dt > 0 is a shimmer step: it redraws every other row (alternating), which halves
    // the work and still refreshes each row 12 times a second. dt = 0 (a scroll or a
    // resize) redraws everything.
    function draw(dt) {
        if (!w || !h) return;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        var half = dt > 0 && !fullNext;
        if (!half) ctx.clearRect(0, 0, canvas.width, canvas.height);
        fullNext = false;
        parity ^= 1;

        // The grid moves with the page: rows are numbered in page space and kept in a
        // ring buffer, so a row that scrolls off the top comes back in at the bottom
        var sy = window.scrollY || 0;
        var firstRow = Math.floor(sy / CELL_H);
        var offY = 0; // rows are drawn from the top of the canvas; place() slides it
        if (firstRow !== drawnRow) { half = false; ctx.clearRect(0, 0, canvas.width, canvas.height); }
        drawnRow = firstRow;
        place(sy);
        var cells = digits.length;

        if (!reduce && dt > 0) {
            var flips = Math.round(cells * 0.2 * dt);
            for (var f = 0; f < flips; f++) {
                var k = (Math.random() * cells) | 0;
                digits[k] ^= 1; glow[k] = Math.max(glow[k], 0.35);
            }
            nextSweep -= dt;
            if (!sweep && nextSweep <= 0) {
                var isRow = Math.random() < 0.5;
                sweep = { row: isRow, line: (Math.random() * (isRow ? rows : cols)) | 0, pos: -2, len: isRow ? cols : rows, dir: Math.random() < 0.5 ? 1 : -1 };
                nextSweep = 1.6 + Math.random() * 2.2;
            }
            if (sweep) {
                var before = Math.floor(sweep.pos);
                sweep.pos += dt * (sweep.row ? 40 : 22);
                for (var s = Math.max(0, before); s <= Math.min(sweep.len - 1, Math.floor(sweep.pos)); s++) {
                    var idx = sweep.dir > 0 ? s : sweep.len - 1 - s;
                    var cell = sweep.row ? sweep.line * cols + idx : idx * cols + sweep.line;
                    digits[cell] ^= 1; glow[cell] = 1;
                }
                if (sweep.pos > sweep.len + 2) sweep = null;
            }
        }
        hover += ((hovering ? 1 : 0) - hover) * Math.min(1, dt * 6);

        var R = 110, lastG = GRADS - 1, lastA = ALPHAS - 1;
        for (var y = 0; y < rows; y++) {
            var vr = firstRow + y;                       // row number in page space
            if (half && (y & 1) !== parity) continue;     // the other half's turn next step
            if (half) ctx.clearRect(0, Math.round(y * CELL_H * dpr), canvas.width, Math.round(CELL_H * dpr) + 1);
            var ring = ((vr % rows) + rows) % rows;      // its slot in the buffer
            var cy = y * CELL_H + offY + CELL_H / 2;     // on the canvas
            var sy2 = cy + firstRow * CELL_H - sy;       // on screen, for the pointer
            var py = vr * CELL_H + CELL_H / 2;           // on the page: waves scroll with it
            for (var x = 0; x < cols; x++) {
                if (x === skipA) { x = skipB - 1; continue; } // jump over the hidden middle
                var i = ring * cols + x;
                var cx = x * CELL_W + CELL_W / 2;
                var wave = 0.5 + 0.5 * Math.sin(cx * 0.01 + py * 0.005 - t * 0.5);
                wave = wave * 0.65 + 0.35 * (0.5 + 0.5 * Math.sin(cx * 0.004 - py * 0.012 + t * 0.32));
                var near = 0;
                if (hover > 0.01) {
                    var dx = cx - mx, dy = sy2 - my;
                    if (dx < R && dx > -R && dy < R && dy > -R) {
                        var d = Math.sqrt(dx * dx + dy * dy);
                        if (d < R) near = (1 - d / R) * hover;
                    }
                    if (near > 0.15 && !reduce && Math.random() < near * dt * 6) { digits[i] ^= 1; glow[i] = 1; }
                }
                var lvl = Math.max(wave * wave, near, glow[i]);
                if (glow[i] > 0) glow[i] = Math.max(0, glow[i] - dt * (half ? 3.2 : 1.6)); // half steps come twice as far apart
                var g = Math.min(1, x / cols * 0.7 + wave * 0.3 + near * 0.4);
                var gi = (g * lastG + 0.5) | 0, ai = (lvl * lastA + 0.5) | 0;
                ctx.drawImage(atlas, (digits[i] * GRADS + gi) * aw, ai * ah, aw, ah,
                    Math.round((cx - CELL_W / 2) * dpr), Math.round((cy - CELL_H / 2) * dpr), aw, ah);
            }
        }
    }

    // Slide the canvas up by the part of a row the page has scrolled past the last
    // drawn row (a compositor transform: no redraw)
    var drawnRow = 0;
    function place(sy) {
        canvas.style.transform = 'translate3d(0,' + (drawnRow * CELL_H - sy) + 'px,0)';
    }
    // follow a scroll: slide if the same rows are still in view, redraw if not
    function follow() {
        var sy = window.scrollY || 0;
        if (Math.floor(sy / CELL_H) !== drawnRow) draw(0);
        else place(sy);
    }

    // the motion is slow, so 24 redraws a second is plenty and keeps it light on phones
    var STEP = 1 / 24, acc = 0, scrolled = false, lastScroll = -1e4;
    function frame(now) {
        var dt = Math.min((now - last) / 1000, 0.1);
        last = now;
        if (!document.hidden) {
            if (scrolled) lastScroll = now;
            if (now - lastScroll < 200) {
                if (scrolled) follow(); // moving: keep up with the page, no shimmer
            } else {
                acc += dt;
                if (acc >= STEP) {
                    var step = Math.min(acc, 0.1);
                    acc = 0;
                    t += step;
                    draw(step);
                }
            }
            scrolled = false;
        }
        requestAnimationFrame(frame);
    }

    document.addEventListener('pointermove', function (e) {
        if (e.pointerType === 'touch') return;
        mx = e.clientX; my = e.clientY;
        hovering = true;
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', function () { hovering = false; });

    var queued = false;
    window.addEventListener('resize', function () {
        if (queued) return;
        queued = true;
        requestAnimationFrame(function () { queued = false; resize(); });
    });
    window.addEventListener('scroll', function () {
        if (!reduce) { scrolled = true; return; }
        // reduced motion: no animation loop, but the grid still has to follow the scroll
        if (queued) return;
        queued = true;
        requestAnimationFrame(function () { queued = false; follow(); });
    }, { passive: true });
    // <html> classes change all the time (is-scrolling...), so rebuild only when the theme does
    function isLight() { var r = document.documentElement; return r.getAttribute('data-theme') === 'light' || r.classList.contains('light'); }
    var lastLight = isLight();
    new MutationObserver(function () {
        var l = isLight();
        if (l === lastLight) return;
        lastLight = l;
        buildAtlas(); draw(0);
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
    resize();
    if (!reduce) requestAnimationFrame(frame);
})();
