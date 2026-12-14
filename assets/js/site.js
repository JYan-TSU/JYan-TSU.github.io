(function () {
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function isYear(v) { return /^\d{4}$/.test(v); }

  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
  }

  // Highlight [ADD: ...] placeholders so missing information is easy to spot.
  var main = document.getElementById('main');
  var found = 0;
  if (main) {
    var walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) {
      if (/\[ADD:[^\]]*\]/.test(walker.currentNode.nodeValue)) nodes.push(walker.currentNode);
    }
    nodes.forEach(function (node) {
      var frag = document.createDocumentFragment();
      node.nodeValue.split(/(\[ADD:[^\]]*\])/).forEach(function (part) {
        if (/^\[ADD:/.test(part)) {
          var m = document.createElement('mark');
          m.className = 'ph';
          m.textContent = part;
          frag.appendChild(m);
          found++;
        } else if (part) {
          frag.appendChild(document.createTextNode(part));
        }
      });
      node.parentNode.replaceChild(frag, node);
    });
  }
  var banner = document.getElementById('ph-banner');
  if (banner && found > 0) banner.hidden = false;

  function fillSelect(select, values) {
    if (!select) return;
    values.forEach(function (v) {
      var o = document.createElement('option');
      o.value = v; o.textContent = v;
      select.appendChild(o);
    });
  }
  function unique(arr) { return arr.filter(function (v, i) { return v && arr.indexOf(v) === i; }); }

  // Research page: filter projects by area and status
  var state = { area: 'all', status: 'all' };
  var projects = $all('.project-list .project');
  var empty = document.querySelector('.empty-msg');
  $all('[data-filter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-filter');
      state[key] = btn.getAttribute('data-value');
      $all('[data-filter="' + key + '"]').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      var shown = 0;
      projects.forEach(function (p) {
        var areas = (p.getAttribute('data-areas') || '').split(' ');
        var ok = (state.area === 'all' || areas.indexOf(state.area) !== -1) &&
                 (state.status === 'all' || p.getAttribute('data-status') === state.status);
        p.hidden = !ok;
        if (ok) shown++;
      });
      if (empty) empty.hidden = shown > 0;
    });
  });

  // Publications: search + year / area / type
  var pubs = $all('#publications .pub');
  if (pubs.length && document.getElementById('pub-search')) {
    var search = document.getElementById('pub-search');
    var yearSel = document.getElementById('pub-year');
    var areaSel = document.getElementById('pub-area');
    var typeSel = document.getElementById('pub-type');
    var count = document.querySelector('.result-count');
    var pubEmpty = document.querySelector('.pub-empty');
    fillSelect(yearSel, unique(pubs.map(function (li) { return li.getAttribute('data-year'); }).filter(isYear)).sort().reverse());

    var applyPubs = function () {
      var q = (search.value || '').trim().toLowerCase();
      var shown = 0;
      pubs.forEach(function (li) {
        var areas = (li.getAttribute('data-areas') || '').split(' ');
        var ok = (yearSel.value === 'all' || li.getAttribute('data-year') === yearSel.value) &&
                 (areaSel.value === 'all' || areas.indexOf(areaSel.value) !== -1) &&
                 (typeSel.value === 'all' || li.getAttribute('data-type') === typeSel.value) &&
                 (!q || li.textContent.toLowerCase().indexOf(q) !== -1);
        li.hidden = !ok;
        if (ok) shown++;
      });
      $all('#publications .year-group').forEach(function (g) {
        g.hidden = !g.querySelector('.pub:not([hidden])');
      });
      $all('#publications .pub-section').forEach(function (g) {
        g.hidden = !g.querySelector('.pub:not([hidden])');
      });
      count.textContent = 'Showing ' + shown + ' of ' + pubs.length + ' publications';
      pubEmpty.hidden = shown > 0;
    };
    [yearSel, areaSel, typeSel].forEach(function (s) { s.addEventListener('change', applyPubs); });
    search.addEventListener('input', applyPubs);

    // Links like publications/#area-ai preselect a research area
    var fromHash = function () {
      var m = /^#area-([\w-]+)$/.exec(location.hash);
      if (m && areaSel.querySelector('option[value="' + m[1] + '"]')) {
        areaSel.value = m[1];
        document.getElementById('publications').scrollIntoView();
      }
      applyPubs();
    };
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }

  // Funding: status chips + agency + year (a project counts for every year it was active)
  var grants = $all('.grant-list .grant');
  if (grants.length) {
    var gState = 'all';
    var agencySel = document.getElementById('grant-agency');
    var gYearSel = document.getElementById('grant-year');
    var grantEmpty = document.querySelector('.grant-empty');
    var years = [];
    grants.forEach(function (g) {
      var s = g.getAttribute('data-start'), e = g.getAttribute('data-end');
      if (isYear(s)) {
        var end = isYear(e) ? +e : +s;
        for (var y = +s; y <= end; y++) years.push(String(y));
      }
    });
    fillSelect(agencySel, unique(grants.map(function (g) { return g.getAttribute('data-agency'); })
      .filter(function (a) { return a.indexOf('[ADD') === -1; })).sort());
    fillSelect(gYearSel, unique(years).sort().reverse());

    var applyGrants = function () {
      var shown = 0;
      grants.forEach(function (g) {
        var s = g.getAttribute('data-start'), e = g.getAttribute('data-end');
        var y = gYearSel.value;
        var inYear = y === 'all' || (isYear(s) && +s <= +y && +y <= (isYear(e) ? +e : +s));
        var ok = (gState === 'all' || g.getAttribute('data-status') === gState) &&
                 (agencySel.value === 'all' || g.getAttribute('data-agency') === agencySel.value) && inYear;
        g.hidden = !ok;
        if (ok) shown++;
      });
      grantEmpty.hidden = shown > 0;
    };
    $all('[data-grant-status]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        gState = btn.getAttribute('data-grant-status');
        $all('[data-grant-status]').forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        applyGrants();
      });
    });
    agencySel.addEventListener('change', applyGrants);
    gYearSel.addEventListener('change', applyGrants);
  }
})();
