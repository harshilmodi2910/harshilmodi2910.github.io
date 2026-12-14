// Page loader: a full-screen cover with the 3D shield turning in the middle. The
// shield itself is mounted by the page (see index.md); this script decides when the
// cover goes away, and it goes as soon as the page can be shown:
// - "ready" means the HTML is parsed, the web fonts are in and the portrait has
//   decoded. It does not wait for three.js, the ribbons or images further down.
// - The shield is always shown for at least MIN_SHOWN (from the start of the visit),
//   and once the 3D shield is drawn it turns for at least SPIN before the page opens,
//   so it never pops in and straight back out.
// - After LIMIT the page opens whatever is still loading.
// Then the cover fades and lifts while the page eases in underneath, the GPU is given
// back and the page is told ("loader:done") so the intro terminal starts typing. If
// this script never runs, a CSS timer hides the cover anyway (see .page-loader).
(function () {
    var root = document.documentElement;
    var cover = document.querySelector('.page-loader');
    if (!cover || !root.classList.contains('is-loading')) return;
    var shield = document.getElementById('loader-shield');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var MIN_SHOWN = 1500; // the shield is on screen at least this long
    var SPIN = 600;       // once the 3D shield is drawn, let it turn at least this long
    var LIMIT = 5000;     // never cover the page for longer than this
    var FADE = reduce ? 200 : 700; // matches the .is-leaving transition in style.css

    var done = false; // performance.now() counts from the start of navigation
    var readyAt = 0;      // when the 3D shield was first drawn

    function domReady() {
        return new Promise(function (resolve) {
            if (document.readyState !== 'loading') resolve();
            else document.addEventListener('DOMContentLoaded', resolve, { once: true });
        });
    }
    function fontsReady() {
        return document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    }
    // the images in the first screen (the portrait), so the intro does not pop in half drawn
    function heroImagesReady() {
        var imgs = Array.prototype.slice.call(document.querySelectorAll('.intro img, .intro image'));
        return Promise.all(imgs.map(function (img) {
            if (img.decode) return img.decode().catch(function () {});
            var src = img.getAttribute('href') || img.getAttribute('xlink:href');
            if (!src) return Promise.resolve();
            return new Promise(function (resolve) {
                var i = new Image();
                i.onload = i.onerror = resolve;
                i.src = src;
            });
        }));
    }

    function finish() {
        if (done) return;
        done = true;
        root.classList.add('is-revealing');
        cover.classList.add('is-leaving');
        document.dispatchEvent(new CustomEvent('loader:done'));
        setTimeout(function () {
            root.classList.remove('is-loading', 'is-revealing');
            if (shield && shield._shield) shield._shield.dispose();
            cover.remove();
        }, FADE);
    }

    // the page is ready: open once the shield has had its time on screen
    var pageReady = false;
    function check() {
        if (done || !pageReady) return;
        var now = performance.now();
        if (!readyAt && shield && shield.classList.contains('is-ready')) readyAt = now;
        var failed = !shield || shield.classList.contains('is-failed');
        var shieldDone = readyAt ? now - readyAt >= SPIN : failed || now >= MIN_SHOWN + 1000;
        if (now >= MIN_SHOWN && shieldDone) { clearInterval(poll); requestAnimationFrame(finish); }
    }
    var poll = setInterval(function () {
        if (!readyAt && shield && shield.classList.contains('is-ready')) readyAt = performance.now();
        check();
    }, 50);
    function whenReady() { pageReady = true; check(); }

    domReady()
        .then(function () { return Promise.all([fontsReady(), heroImagesReady()]); })
        .then(whenReady, whenReady);
    setTimeout(finish, LIMIT);
})();
