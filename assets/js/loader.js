// Page loader: a full-screen cover with one terminal line ("$ establishing secure
// session...") in the middle. This script decides when the cover goes away, and it
// goes as soon as the page can be shown:
// - "ready" means the HTML is parsed, the web fonts are in and the portrait has
//   decoded. It does not wait for the ribbons or images further down.
// - The line is always shown for at least MIN_SHOWN (from the start of the visit),
//   so it never pops in and straight back out.
// - After LIMIT the page opens whatever is still loading.
// Then the cover fades and lifts while the page eases in underneath, and the page is
// told ("loader:done") so the intro terminal starts typing. If this script never
// runs, a CSS timer hides the cover anyway (see .page-loader).
// Whether the cover shows at all (once per session, never with reduced motion) is
// decided by the inline script in _layouts/default.html: no "is-loading", no loader.
(function () {
    var root = document.documentElement;
    var cover = document.querySelector('.page-loader');
    if (!cover || !root.classList.contains('is-loading')) return;

    var MIN_SHOWN = 1000; // the line is on screen at least this long
    var LIMIT = 3000;     // never cover the page for longer than this
    var FADE = 400; // matches the .is-leaving transition in style.css

    var done = false; // performance.now() counts from the start of navigation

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
            cover.remove();
        }, FADE);
    }

    // the page is ready: open once the line has had its time on screen
    function whenReady() {
        setTimeout(function () { requestAnimationFrame(finish); },
            Math.max(0, MIN_SHOWN - performance.now()));
    }

    domReady()
        .then(function () { return Promise.all([fontsReady(), heroImagesReady()]); })
        .then(whenReady, whenReady);
    setTimeout(finish, LIMIT);
})();
