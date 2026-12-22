// Home page map: picking a node opens its panel in the inspector and lights its line.
// Panels are <details>, so on phones (stage hidden) they work as an accordion without this.
(function () {
    var map = document.getElementById('map');
    if (!map) return;
    var nodes = Array.prototype.slice.call(map.querySelectorAll('.node'));
    var panels = Array.prototype.slice.call(map.querySelectorAll('.panel'));
    var edges = map.querySelectorAll('[data-edge]');
    var inspector = map.querySelector('.inspector');
    var wide = window.matchMedia('(min-width: 760px)');

    function mark(key) {
        nodes.forEach(function (n) { n.setAttribute('aria-pressed', n.dataset.node === key ? 'true' : 'false'); });
        edges.forEach(function (e) { e.classList.toggle('is-on', e.dataset.edge === key); });
    }
    function select(key) {
        panels.forEach(function (p) { p.open = p.id === 'panel-' + key; });
        mark(key);
        inspector.scrollTop = 0;
    }

    nodes.forEach(function (n) {
        n.addEventListener('click', function () {
            select(n.dataset.node);
            // tablets: the inspector sits under the stage, so bring it into view
            var r = inspector.getBoundingClientRect();
            if (r.bottom > window.innerHeight) inspector.scrollIntoView({ block: 'nearest' });
        });
    });
    // Escape goes back to the centre node
    map.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape' || !wide.matches) return;
        select('me');
        map.querySelector('.node-me').focus({ preventScroll: true });
    });
    // from the phone accordion to the stage: exactly one panel has to be open
    function sync() {
        if (!wide.matches) return;
        var open = panels.filter(function (p) { return p.open; })[0];
        select(open ? open.id.slice(6) : 'me');
    }
    if (wide.addEventListener) wide.addEventListener('change', sync);
    sync();
})();
