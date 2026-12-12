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
