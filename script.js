// Theme toggle, mobile menu, and copy-on-click for the email address.
(function () {
    var root = document.documentElement;

    // Theme: dark is the default and has no attribute; light is data-theme="light" on
    // <html> (a .light class is honoured too). The visitor's choice is remembered, and
    // set before first paint in _layouts/default.html, so reloads never flash.
    var toggle = document.getElementById('theme-toggle');
    function isLight() {
        return root.getAttribute('data-theme') === 'light' || root.classList.contains('light');
    }
    function setTheme(light) {
        if (light) root.setAttribute('data-theme', 'light');
        else { root.removeAttribute('data-theme'); root.classList.remove('light'); }
        if (toggle) label();
        barColour();
    }
    // the phone browser's own bar takes the page colour
    function barColour() {
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.content = getComputedStyle(root).getPropertyValue('--bg').trim();
    }
    barColour();
    function wantLight() {
        try { return localStorage.getItem('portfolio-theme') === 'light'; } catch (e) { return isLight(); }
    }
    function label() {
        toggle.setAttribute('aria-label', isLight() ? 'Switch to dark theme' : 'Switch to light theme');
    }
    // another tab changed the theme, or the page came back from the back/forward
    // cache: follow the stored choice
    window.addEventListener('storage', function (e) {
        if (e.key === 'portfolio-theme') setTheme(wantLight());
    });
    window.addEventListener('pageshow', function (e) {
        if (e.persisted && wantLight() !== isLight()) setTheme(wantLight());
    });
    if (toggle) {
        label();
        toggle.addEventListener('click', function () {
            // decided when the switch happens, not on click, so quick repeated clicks
            // still alternate while a cross-fade is pending
            function apply() {
                var next = !isLight();
                setTheme(next);
                try { localStorage.setItem('portfolio-theme', next ? 'light' : 'dark'); } catch (e) {}
            }
            var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            if (reduce) { apply(); return; }
            if (document.startViewTransition) {
                // the whole page cross-fades as one picture, so every
                // colour changes together (see html.theme-vt in style.css)
                root.classList.add('theme-vt');
                var vt = document.startViewTransition(apply);
                vt.finished.finally(function () { root.classList.remove('theme-vt'); });
            } else {
                // older browsers: plain colours fade (see .theme-switching)
                root.classList.add('theme-switching');
                clearTimeout(toggle._fade);
                toggle._fade = setTimeout(function () { root.classList.remove('theme-switching'); }, 360);
                apply();
            }
        });
    }

    // While the page is scrolling, decorative motion pauses so scrolling gets the
    // frame budget: html.is-scrolling (CSS pauses the nav's data flow).
    var scrollTimer = null;
    window.addEventListener('scroll', function () {
        if (!scrollTimer) root.classList.add('is-scrolling');
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(function () {
            scrollTimer = null;
            root.classList.remove('is-scrolling');
        }, 200);
    }, { passive: true });

    var navToggle = document.getElementById('nav-toggle');
    var menu = document.getElementById('nav-menu');
    var scrim = document.getElementById('nav-scrim');
    // phone menu (style.css animates it): the panel, the dimmed page behind it and
    // the page scroll lock go on and off together
    function setMenu(open) {
        menu.classList.toggle('open', open);
        if (scrim) scrim.classList.toggle('open', open);
        root.classList.toggle('nav-open', open);
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    }
    if (navToggle && menu) {
        navToggle.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
        menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
        if (scrim) scrim.addEventListener('click', function () { setMenu(false); });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); navToggle.focus(); }
        });
        // back at desktop width the bar shows its own links: drop the open state
        var wide = window.matchMedia('(min-width: 1041px)');
        var onWide = function () { if (wide.matches && menu.classList.contains('open')) setMenu(false); };
        if (wide.addEventListener) wide.addEventListener('change', onWide);
    }

    // Network scroll progress: --scroll (0 at the top, 1 at the bottom) drives the wire
    // and its packet; each device lights up once the packet reaches it, and the last
    // one reached is marked current.
    var bar = document.querySelector('.net-progress, .scroll-line');
    if (bar) {
        var nodes = bar.querySelectorAll('.net-node');
        var cables = bar.querySelectorAll('.net-cable');
        var ticking = false;
        var update = function () {
            var max = root.scrollHeight - window.innerHeight;
            var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
            bar.style.setProperty('--scroll', p);
            var last = nodes.length - 1, current = -1;
            for (var i = 0; i <= last; i++) {
                var lit = p > 0.002 && p >= i / last - 0.001;
                nodes[i].classList.toggle('is-lit', lit);
                if (lit) current = i;
            }
            for (var j = 0; j <= last; j++) nodes[j].classList.toggle('is-current', j === current);
            // only the hop the packet is on carries the flowing light (one animation, not seven)
            var hop = p > 0.002 && p < 0.998 ? Math.min(cables.length - 1, Math.floor(p * cables.length)) : -1;
            for (var c = 0; c < cables.length; c++) cables[c].classList.toggle('is-flowing', c === hop);
            ticking = false;
        };
        var onScroll = function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        update();
    }

    // The section crossing a line 40% down the screen is the one being read; its
    // heading gets the active style. Near the very bottom the last section wins.
    var sections = document.querySelectorAll('.cv-block');
    if (sections.length) {
        // the layout marks the first one before the page is drawn
        var current = document.querySelector('.cv-block.is-current'), pending = false;
        // home sidebar: the link of the section being read is marked too
        var strip = document.querySelector('.side-nav ul');
        var mark = function () {
            if (!strip) return;
            strip.querySelectorAll('a').forEach(function (a) {
                var on = !!current && a.getAttribute('href') === '#' + current.id;
                if (!on) { a.removeAttribute('aria-current'); return; }
                a.setAttribute('aria-current', 'true');
                // narrow phones: keep it in view in the sideways-scrolling strip
                if (strip.scrollWidth > strip.clientWidth) strip.scrollLeft = a.offsetLeft - strip.offsetLeft - 16;
            });
        };
        mark();
        var pick = function () {
            pending = false;
            var line = window.innerHeight * 0.4, found = null;
            var atEnd = window.innerHeight + window.scrollY >= root.scrollHeight - 4;
            if (atEnd) {
                found = sections[sections.length - 1];
            } else {
                for (var i = 0; i < sections.length; i++) {
                    var r = sections[i].getBoundingClientRect();
                    if (r.top <= line && r.bottom > line) { found = sections[i]; break; }
                }
            }
            if (found !== current) {
                if (current) current.classList.remove('is-current');
                if (found) found.classList.add('is-current');
                current = found;
                mark();
            }
        };
        var queue = function () { if (!pending) { pending = true; requestAnimationFrame(pick); } };
        window.addEventListener('scroll', queue, { passive: true });
        window.addEventListener('resize', queue);
        pick();
    }

    // Clicking an email link still opens the mail app; it also copies the address.
    var toast;
    document.addEventListener('click', function (e) {
        var a = e.target.closest('a[href^="mailto:"]');
        if (!a || !navigator.clipboard) return;
        navigator.clipboard.writeText(a.getAttribute('href').slice(7)).then(function () {
            if (!toast) {
                toast = document.createElement('div');
                toast.className = 'toast';
                toast.setAttribute('role', 'status');
                document.body.appendChild(toast);
            }
            toast.textContent = 'Email address copied';
            toast.classList.add('show');
            clearTimeout(toast.timer);
            toast.timer = setTimeout(function () { toast.classList.remove('show'); }, 2000);
        }).catch(function () {});
    });
})();
