// Theme toggle, mobile menu, and copy-on-click for the email address.
(function () {
    var root = document.documentElement;

    var toggle = document.getElementById('theme-toggle');
    function label() {
        var light = root.getAttribute('data-theme') === 'light';
        toggle.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
    }
    if (toggle) {
        label();
        toggle.addEventListener('click', function () {
            var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
            root.setAttribute('data-theme', next);
            try { localStorage.setItem('portfolio-theme', next); } catch (e) {}
            label();
        });
    }

    // While the page is scrolling, decorative motion pauses so scrolling gets the
    // frame budget: html.is-scrolling (CSS pauses the nav's data flow), and the
    // morphing shape behind the portrait. The shape also rests while off screen.
    var scrollTimer = null;
    var blob = document.querySelector('svg.photo-frame');
    var blobSeen = true;
    function blobPlay() {
        if (!blob || !blob.pauseAnimations) return;
        if (blobSeen && !root.classList.contains('is-scrolling')) blob.unpauseAnimations();
        else blob.pauseAnimations();
    }
    window.addEventListener('scroll', function () {
        if (!scrollTimer) { root.classList.add('is-scrolling'); blobPlay(); }
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(function () {
            scrollTimer = null;
            root.classList.remove('is-scrolling');
            blobPlay();
        }, 200);
    }, { passive: true });
    if (blob && 'IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) {
            blobSeen = entries[entries.length - 1].isIntersecting;
            blobPlay();
        }).observe(blob);
    }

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

    // Sections fade up once as they scroll into view. Skipped for reduced motion,
    // and a timer reveals everything anyway so nothing can stay hidden.
    var blocks = document.querySelectorAll('.cv-block');
    if (blocks.length && 'IntersectionObserver' in window &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        root.classList.add('js-reveal');
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
            });
        }, { rootMargin: '0px 0px -8% 0px' });
        blocks.forEach(function (b) { b.classList.add('reveal'); io.observe(b); });
        setTimeout(function () { blocks.forEach(function (b) { b.classList.add('in'); }); }, 4000);
    }

    // The section crossing a line 40% down the screen is the one being read; its
    // heading gets the active style. Near the very bottom the last section wins.
    var sections = document.querySelectorAll('.cv-block');
    if (sections.length) {
        var current = null, pending = false;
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
    // moment, then the letter comes back as the next one flips. The real letter
    // always stays in the HTML: the glyph is drawn over it by CSS on screen only
    // (.bit::after), so print, copy and screen readers get "Cybersecurity
    // Analyst". Off for reduced motion; the line is plain text without JS.
    var role = document.querySelector('.role-glitch');
    if (role && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        var text = role.textContent;            // "Cybersecurity Analyst"
        var spots = [0, 2, 5, 9, 12, 15, 18];   // C b | s r y | n y
        var glyphs = ['0', '1', '#'];
        var last = -1;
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
            if (role.closest('.is-pending, .is-typing')) { setTimeout(flip, 300); return; }
            var at;
            do { at = spots[Math.floor(Math.random() * spots.length)]; } while (at === last);
            last = at;
            render(at, glyphs[Math.floor(Math.random() * glyphs.length)]);
            setTimeout(flip, 450 + Math.random() * 450);
        };
        setTimeout(flip, 600);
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
    // Photo frame: hold the shape (and its outline) still for visitors who ask for reduced motion
    var blob = document.querySelector('.photo-frame');
    if (blob && window.matchMedia('(prefers-reduced-motion: reduce)').matches && blob.pauseAnimations) {
        blob.pauseAnimations();
    }
    // Hanging name tag: with a mouse, it drops down and swings when the pointer is over the
    // portrait (or the tag itself) and goes away as soon as the pointer leaves. Touch has no
    // hover, so a tap toggles it; a tap elsewhere or Esc closes it.
    var photo = document.querySelector('.photo-blob');
    if (photo && photo.querySelector('.name-tag')) {
        photo.addEventListener('pointerenter', function (e) {
            if (e.pointerType === 'mouse') photo.classList.add('is-tag-open');
        });
        photo.addEventListener('pointerleave', function (e) {
            if (e.pointerType === 'mouse') photo.classList.remove('is-tag-open');
        });
        photo.addEventListener('click', function (e) {
            if (e.target.closest('.name-tag-card')) return; // let the link open
            if (e.pointerType === 'mouse') { photo.classList.add('is-tag-open'); return; }
            photo.classList.toggle('is-tag-open');
        });
        document.addEventListener('click', function (e) {
            if (!photo.contains(e.target)) photo.classList.remove('is-tag-open');
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') photo.classList.remove('is-tag-open');
        });
    }
})();
