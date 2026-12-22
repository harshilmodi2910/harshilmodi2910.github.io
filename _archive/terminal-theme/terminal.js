// Intro terminal: "$ whoami" and the name are typed as if into a shell, then the
// rest of the lines drop into place one after another (a short fade and slide).
// - it waits for the page loader to close, so the typing is seen from the start
// - each line keeps its final height while it types, so nothing below it jumps
// - a click or a key press inside the terminal finishes the animation at once
// Without JS everything is simply shown. Reduced motion: shown at once, no typing.
(function () {
    var term = document.getElementById('intro-term');
    if (!term) return;
    var lines = Array.prototype.slice.call(term.querySelectorAll('.term-line'));
    var caret = term.querySelector('.term-caret');
    if (!lines.length) return;

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { finishAll(); return; }

    term.classList.add('is-booting');
    lines.forEach(function (l) { l.classList.add('is-pending'); });

    var skipped = false, timer = null;
    var CMD = 22, OUT = 6, NAME = 36, ENTER = 140, GAP = 60;

    // Text nodes to type in a line: for commands only the command itself, for
    // output every visible text node (screen-reader-only copies are left alone)
    function textNodes(line) {
        var root = line.querySelector('.term-cmd') || line;
        var out = [];
        var walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
        for (var n = walk.nextNode(); n; n = walk.nextNode()) {
            if (!/\S/.test(n.data)) continue;
            if (n.parentNode.closest('.sr-only, .term-prompt')) continue;
            out.push({ node: n, text: n.data });
        }
        return out;
    }

    function wait(ms, fn) { timer = setTimeout(fn, ms); }

    function typeLine(line, done) {
        var isCmd = line.classList.contains('term-in');
        var speed = isCmd ? CMD : line.classList.contains('intro-name') ? NAME : OUT;
        line.style.minHeight = line.offsetHeight + 'px';
        line.classList.remove('is-pending');
        line.classList.add('is-typing');

        var nodes = line._nodes;
        nodes.forEach(function (t) { t.node.data = ''; });
        var i = 0, j = 0;
        (function step() {
            if (i >= nodes.length) return end();
            var t = nodes[i];
            if (caret && caret.parentNode !== t.node.parentNode) {
                t.node.parentNode.insertBefore(caret, t.node.nextSibling);
            }
            // type a couple of characters per tick for long output, so the paragraph is quick
            var n = !isCmd && t.text.length > 40 ? 2 : 1;
            j = Math.min(t.text.length, j + n);
            t.node.data = t.text.slice(0, j);
            if (j >= t.text.length) { i++; j = 0; }
            wait(speed * (0.6 + Math.random() * 0.8), step);
        })();

        function end() {
            line.classList.remove('is-typing');
            line.style.minHeight = '';
            wait(isCmd ? ENTER : GAP, done);
        }
    }

    function parkCaret() {
        var last = term.querySelector('.term-last');
        if (caret && last) last.appendChild(caret);
    }

    function finishAll() {
        lines.forEach(function (l) {
            l.classList.remove('is-pending', 'is-typing');
            l.style.minHeight = '';
            if (l._nodes) l._nodes.forEach(function (t) { t.node.data = t.text; });
        });
        parkCaret();
        term.classList.remove('is-booting');
        term.classList.add('is-done');
    }

    function skip() {
        if (skipped || term.classList.contains('is-done')) return;
        skipped = true;
        clearTimeout(timer);
        finishAll();
    }

    // remember the full text of every line up front, so skipping can restore it
    lines.forEach(function (l) { l._nodes = textNodes(l); });

    // typed up to and including the name; every line after it drops in
    var nameLine = term.querySelector('.intro-name');
    var typedCount = nameLine ? lines.indexOf(nameLine) + 1 : lines.length;
    var DROP_STAGGER = 110; // ms between one line and the next
    var DROP_TIME = 420;    // matches the term-drop animation in style.css

    var idx = 0;
    function run() {
        if (skipped) return;
        if (idx < typedCount) return typeLine(lines[idx++], run);
        dropRest();
    }

    function dropRest() {
        var rest = lines.slice(typedCount);
        parkCaret(); // the caret rides in with the last prompt line
        rest.forEach(function (line, k) {
            setTimeout(function () {
                if (skipped) return;
                line.classList.remove('is-pending');
                line.classList.add('is-dropping');
            }, k * DROP_STAGGER);
        });
        wait(Math.max(0, rest.length - 1) * DROP_STAGGER + DROP_TIME, function () {
            rest.forEach(function (l) { l.classList.remove('is-dropping'); });
            finishAll();
        });
    }

    term.addEventListener('click', function (e) { if (!e.target.closest('a')) skip(); });
    term.addEventListener('keydown', skip);
    window.addEventListener('beforeprint', skip); // print the finished terminal, never half-typed
    // start once the page loader (assets/js/loader.js) is gone
    var started = false;
    function begin() { if (!started) { started = true; wait(200, run); } }
    if (document.documentElement.classList.contains('is-loading')) {
        document.addEventListener('loader:done', begin);
        setTimeout(begin, 9000); // in case the loader script never ran
    } else {
        begin();
    }
})();
