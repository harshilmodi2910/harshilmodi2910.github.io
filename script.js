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

    var navToggle = document.getElementById('nav-toggle');
    var menu = document.getElementById('nav-menu');
    function setMenu(open) {
        menu.classList.toggle('open', open);
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    if (navToggle && menu) {
        navToggle.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
        menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); navToggle.focus(); }
        });
    }

    // Top progress trace follows the scroll position; set on the navbar so the line and its packet share it (0 at the top, 1 at the bottom).
    var bar = document.querySelector('.scroll-progress');
    if (bar) {
        var ticking = false;
        var update = function () {
            var max = root.scrollHeight - window.innerHeight;
            bar.parentNode.style.setProperty('--scroll', max > 0 ? Math.min(1, window.scrollY / max) : 0);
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

    // Role line: every second, one letter in "Cyber", one in "security" and one in
    // "Analyst" turn into a random 0 or 1 (the letters from the last tick come back).
    // Screen readers get the plain text from a hidden copy. Off for reduced motion.
    var role = document.querySelector('.role-glitch');
    if (role && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        var text = role.textContent;
        var words = [[0, 5], [5, 13], [14, 21]]; // Cyber | security | Analyst
        var last = [-1, -1, -1];
        var tick = function () {
            var swap = {};
            words.forEach(function (w, k) {
                var i;
                do { i = w[0] + Math.floor(Math.random() * (w[1] - w[0])); } while (i === last[k]);
                last[k] = i;
                swap[i] = Math.random() < 0.5 ? '0' : '1';
            });
            role.textContent = '';
            for (var i = 0; i < text.length; i++) {
                if (swap[i]) {
                    var b = document.createElement('span');
                    b.className = 'bit';
                    b.textContent = swap[i];
                    role.appendChild(b);
                } else {
                    role.appendChild(document.createTextNode(text[i]));
                }
            }
        };
        tick();
        setInterval(tick, 1000);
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
