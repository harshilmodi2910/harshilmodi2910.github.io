// Theme toggle, mobile menu, and copy-on-click for the email address.
(function () {
    var root = document.documentElement;

    // Theme: dark is the default and has no attribute; light is data-theme="light"
    // on <html> (a .light class is honoured too). The same rule runs before first
    // paint in _layouts/default.html, so reloads never flash the wrong theme.
    var toggle = document.getElementById('theme-toggle');
    function isLight() {
        return root.getAttribute('data-theme') === 'light' || root.classList.contains('light');
    }
    function setTheme(light) {
        if (light) root.setAttribute('data-theme', 'light');
        else { root.removeAttribute('data-theme'); root.classList.remove('light'); }
        if (toggle) label();
    }
    function storedLight() {
        try { return localStorage.getItem('portfolio-theme') === 'light'; } catch (e) { return isLight(); }
    }
    function label() {
        toggle.setAttribute('aria-label', isLight() ? 'Switch to dark theme' : 'Switch to light theme');
    }
    // another tab changed the theme, or the page came back from the back/forward
    // cache: follow the stored choice
    window.addEventListener('storage', function (e) {
        if (e.key === 'portfolio-theme') setTheme(e.newValue === 'light');
    });
    window.addEventListener('pageshow', function (e) {
        if (e.persisted && storedLight() !== isLight()) setTheme(storedLight());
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
                // the whole page cross-fades as one picture, so gradients, glows and
                // the binary canvas blend too (see html.theme-vt in style.css)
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
    var bar = document.querySelector('.net-progress');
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
            }
        };
        var queue = function () { if (!pending) { pending = true; requestAnimationFrame(pick); } };
        window.addEventListener('scroll', queue, { passive: true });
        window.addEventListener('resize', queue);
        pick();
    }

    // Role line: one letter at a time flips to 0, 1 or #, picked at random from
    // C, b (Cyber), s, r, y (security) and n, y (Analyst). Each flip shows for a
    // moment, then the letter comes back as the next one flips. A run is 4 flips,
    // then the plain text comes back and the timer stops: once after the intro
    // terminal has typed the line, and again on hover or focus of the role line
    // (never two runs at once). The real letter
    // always stays in the HTML: the glyph is drawn over it by CSS on screen only
    // (.bit::after), so print, copy and screen readers get "Cybersecurity
    // Analyst". Off for reduced motion; the line is plain text without JS.
    var role = document.querySelector('.role-glitch');
    if (role && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        var text = role.textContent;            // "Cybersecurity Analyst"
        var spots = [0, 2, 5, 9, 12, 15, 18];   // C b | s r y | n y
        var glyphs = ['0', '1', '#'];
        var FLIPS = 4;
        var last = -1;
        var left = 0;                           // flips still to show in this run
        var timer = null;                       // set while a run is going
        var render = function (at, glyph) {
            role.textContent = '';
            role.appendChild(document.createTextNode(text.slice(0, at)));
            var b = document.createElement('span');
            b.className = 'bit';
            b.textContent = text.charAt(at);
            b.setAttribute('data-glyph', glyph);
            role.appendChild(b);
            role.appendChild(document.createTextNode(text.slice(at + 1)));
        };
        var flip = function () {
            // wait until the intro terminal has typed this line out
            if (role.closest('.is-pending, .is-typing')) { timer = setTimeout(flip, 300); return; }
            if (left === 0) {
                // run over: put the plain text back and stop
                role.textContent = text;
                timer = null;
                return;
            }
            left--;
            var at;
            do { at = spots[Math.floor(Math.random() * spots.length)]; } while (at === last);
            last = at;
            render(at, glyphs[Math.floor(Math.random() * glyphs.length)]);
            timer = setTimeout(flip, 450 + Math.random() * 450);
        };
        var run = function (delay) {
            if (timer !== null) return;         // a run is already going
            left = FLIPS;
            timer = setTimeout(flip, delay);
        };
        run(600);
        var line = role.closest('.cv-role') || role;
        line.addEventListener('mouseenter', function () { run(0); });
        line.addEventListener('focusin', function () { run(0); });
        window.addEventListener('beforeprint', function () { role.textContent = text; });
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
