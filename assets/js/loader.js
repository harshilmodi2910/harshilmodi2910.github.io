// Page loader: a full-screen cover with the 3D shield turning in the middle, in
// place of the usual spinning ring. The shield itself is mounted by the page (see
// index.md); this script decides when the cover goes away:
// - once the page has loaded and the shield has turned for a moment, or
// - once the page has loaded and the shield is clearly not coming (no WebGL, slow
//   network), or
// - after a hard limit, whatever happens.
// Then it fades out, gives the GPU back and tells the page ("loader:done"), so the
// intro terminal can start typing. If this script never runs, a CSS timer hides
// the cover anyway (see .page-loader in style.css).
(function () {
    var root = document.documentElement;
    var cover = document.querySelector('.page-loader');
    if (!cover || !root.classList.contains('is-loading')) return;
    var shield = document.getElementById('loader-shield');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var SHOW = reduce ? 400 : 1300;  // how long the shield turns once it is on screen
    var WAIT = 4000;                 // after load, how long to wait for a shield that is not ready
    var LIMIT = 7000;                // never cover the page for longer than this

    var loaded = document.readyState === 'complete', readyAt = 0, loadedAt = loaded ? Date.now() : 0, done = false;

    function check() {
        if (done) return;
        if (!readyAt && shield && shield.classList.contains('is-ready')) readyAt = Date.now();
        var failed = !shield || shield.classList.contains('is-failed');
        if (loaded && (readyAt ? Date.now() - readyAt >= SHOW : failed || Date.now() - loadedAt >= WAIT)) finish();
    }

    function finish() {
        if (done) return;
        done = true;
        clearInterval(poll);
        cover.classList.add('is-leaving');
        setTimeout(function () {
            root.classList.remove('is-loading');
            if (shield && shield._shield) shield._shield.dispose();
            cover.remove();
            document.dispatchEvent(new CustomEvent('loader:done'));
        }, reduce ? 0 : 550);
    }

    if (!loaded) window.addEventListener('load', function () { loaded = true; loadedAt = Date.now(); check(); });
    var poll = setInterval(check, 100);
    setTimeout(finish, LIMIT);
})();
