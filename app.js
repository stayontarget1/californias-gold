/* CALIDEX — app */
(function () {
  'use strict';

  /* ---------------- icons ---------------- */
  var P = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    back: '<path d="m15 18-6-6 6-6"/>',
    chev: '<path d="m9 6 6 6-6 6"/>',
    more: '<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
    locate: '<path d="M3 11 21 3l-8 18-2-8-8-2z"/>',
    shuffle: '<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
    sliders: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
    nav: '<path d="M3 11 21 3l-8 18-2-8-8-2z"/>',
    heart: '<path d="M12 20.5s-7.5-4.6-9.6-9.3C.9 7.6 3.3 4 6.9 4c2.1 0 3.6 1.1 5.1 3 1.5-1.9 3-3 5.1-3 3.6 0 6 3.6 4.5 7.2-2.1 4.7-9.6 9.3-9.6 9.3z"/>',
    share: '<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>',
    map: '<path d="m9 4-6 2.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    area: '<path d="M4 20h16M6 20V9l6-5 6 5v11"/><path d="M10 20v-5h4v5"/>',
    ruler: '<path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>',
    tagi: '<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.3"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8z"/>',
    plane: '<path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/>',
    sparkle: '<path d="m12 3 1.9 5.6 5.6 1.9-5.6 1.9L12 18l-1.9-5.6-5.6-1.9 5.6-1.9z"/><path d="M19 3v4M17 5h4"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    // categories
    food: '<path d="M7 2v20M4 2v6a3 3 0 0 0 6 0V2M17 22V2c-2 0-3.5 2.5-3.5 6v5H17"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    glass: '<path d="M4 3h16l-8 9zM12 12v9M8 21h8"/>',
    sweet: '<path d="M7 10a5 5 0 0 1 10 0"/><path d="M6 10h12l-6 12z"/>',
    bag: '<path d="M5 8h14l-1.2 13H6.2z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    bed: '<path d="M3 19V5M3 14h18v5M21 14a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',
    landmark: '<path d="M3 21h18M5 21v-9M9.5 21v-9M14.5 21v-9M19 21v-9M2.5 9 12 3.5 21.5 9z"/>',
    tree: '<path d="M12 22v-5M12 2 6.5 10H9l-4 6h14l-4-6h2.5z"/>',
    mountain: '<path d="m2 20 7-12 4 6.5 2.5-3.5L22 20z"/>',
    monument: '<path d="M9.5 21 11 6l1-3 1 3 1.5 15M6 21h12"/>'
  };
  function ic(n, cls) { return '<svg class="i' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (P[n] || '') + '</svg>'; }
  // A small hand-drawn signpost for empty states.
  var DOODLE = '<svg class="doodle" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    + '<path d="M48 92c.6-20 .4-44 1-66"/><path d="M27 28c14-1 30-.6 44 .4l9 9.2-9 9c-15 .8-30 .6-44-.2-1.3-6-1.4-12.2 0-18.4z"/>'
    + '<path d="M73 56c-12-.8-25-.6-38 .2l-8 8.4 8 8c13 .6 26 .4 38-.4 1.2-5.4 1.2-10.8 0-16.2z"/>'
    + '<circle cx="44" cy="37.5" r="2.2" fill="currentColor" stroke="none"/><circle cx="56" cy="37.5" r="2.2" fill="currentColor" stroke="none"/>'
    + '<path d="M30 92c12-1.6 26-1.6 38 0"/></svg>';

  /* ---------------- categories (Notion's tag palette; brighter twins for dark mode) ---------------- */
  var CATS = [
    { key: 'Bars & Lounges', short: 'Bars', icon: 'glass', l: '#9065b0', d: '#ae86dc' },
    { key: 'Landmarks & Architecture', short: 'Landmarks', icon: 'landmark', l: '#c68a1f', d: '#dcab52' },
    { key: 'Michelin', short: 'Michelin', icon: 'star', l: '#d44c47', d: '#ec6b65' },
    { key: 'National Monuments', short: 'Monuments', icon: 'monument', l: '#7d7b77', d: '#a3a19d' },
    { key: 'Motels & Neon', short: 'Motels & Neon', icon: 'bed', l: '#c14c8a', d: '#e170aa' },
    { key: 'National Parks', short: 'National Parks', icon: 'mountain', l: '#2c8a7d', d: '#47ad9c' },
    { key: 'Parks & Playgrounds', short: 'Parks', icon: 'tree', l: '#448361', d: '#62a87c' },
    { key: 'Restaurants', short: 'Restaurants', icon: 'food', l: '#d9730d', d: '#ee9147' },
    { key: 'Shops', short: 'Shops', icon: 'bag', l: '#337ea9', d: '#5a9fd1' },
    { key: 'Sweets & Soda Fountains', short: 'Sweets', icon: 'sweet', l: '#9f6b53', d: '#c49379' }
  ];
  var CAT = {}; CATS.forEach(function (c) { CAT[c.key] = c; });
  var CHIP_ORDER = CATS.slice().sort(function (a, b) { return a.short.localeCompare(b.short); });
  var LIST_ORDER = CATS.slice().sort(function (a, b) { return a.key.localeCompare(b.key); });
  function catOf(key) { return CAT[key] || { key: key, short: key, icon: 'pin', l: '#787774', d: '#9b9a97' }; }
  function colOf(key) { var c = catOf(key); return effTheme() === 'dark' ? c.d : c.l; }

  /* ---------------- storage ---------------- */
  function load(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var saved = load('cx-saved', {});       // id -> timestamp
  var areasOn = load('cx-areas', true);   // area names + airports/landmarks on the map
  var themePref = (function () { try { return localStorage.getItem('cx-theme') || 'auto'; } catch (e) { return 'auto'; } })();

  /* ---------------- state ---------------- */
  var ALL = [], BY_ID = {}, REGIONS = [];
  var catOn = {}; CATS.forEach(function (c) { catOn[c.key] = true; });
  var region = '';            // '' = all
  var savedOnly = false;
  var query = '';
  var me = null;              // {lng, lat}
  var watchId = null;
  var selectedId = null;
  var stack = [{ v: 'explore' }];
  var listLimit = 60;
  var map, styleReady = false;

  var $ = function (id) { return document.getElementById(id); };
  var sheet = $('sheet'), head = $('sheetHead'), body = $('sheetBody'), top = $('top'), fabs = $('fabs'), qEl = $('q');
  var isWide = function () { return matchMedia('(min-width:900px)').matches; };

  /* ---------------- helpers ---------------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’‘]/g, "'"); }
  function slug(s) { return norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48); }
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36).slice(-4); }
  function miles(a, b) {
    var R = 3958.8, toR = Math.PI / 180;
    var dLat = (b.lat - a.lat) * toR, dLng = (b.lng - a.lng) * toR;
    var x = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * toR) * Math.cos(b.lat * toR) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(x));
  }
  function fmtMi(d) { return d < 0.1 ? 'here' : d < 10 ? d.toFixed(1) + ' mi' : Math.round(d).toLocaleString() + ' mi'; }
  function fmtN(n) { return n.toLocaleString('en-US'); }
  function plural(n, w) { return fmtN(n) + ' ' + w + (n === 1 ? '' : 's'); }
  function dirUrl(p) { return p.u.replace('?q=', '?daddr=') + '&dirflg=d'; }
  function gmapsUrl(p) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p.n + ' ' + (p.city || '') + (p.k === 'gold' ? ' CA' : '')); }
  function webUrl(p) { return 'https://www.google.com/search?q=' + encodeURIComponent(p.n + ' ' + (p.city || '')); }
  var toastT;
  function toast(msg) { var t = $('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('show'); }, 1700); }

  /* ---------------- theme ---------------- */
  var mqDark = matchMedia('(prefers-color-scheme: dark)');
  function effTheme() { return themePref === 'dark' || (themePref === 'auto' && mqDark.matches) ? 'dark' : 'light'; }
  function applyTheme() {
    var t = effTheme();
    document.documentElement.setAttribute('data-theme', t);
    if (map && map.__theme !== t) { map.__theme = t; styleReady = false; map.setStyle(STYLE[t], { diff: false }); }
  }
  if (mqDark.addEventListener) mqDark.addEventListener('change', function () { if (themePref === 'auto') { applyTheme(); render(); } });

  /* ---------------- data ---------------- */
  function prep(gold, national) {
    var seen = {};
    gold.forEach(function (p) { p.k = 'gold'; p.cat = p.c; });
    national.forEach(function (p) { p.cat = p.k === 'park' ? 'National Parks' : 'National Monuments'; p.r = ''; });
    ALL = gold.concat(national).filter(function (p) { return isFinite(p.lat) && isFinite(p.lng); });
    ALL.forEach(function (p) {
      var id = slug(p.n) + '-' + hash(p.lat.toFixed(4) + ',' + p.lng.toFixed(4));
      while (seen[id]) id += 'x';
      seen[id] = 1; p.id = id; BY_ID[id] = p;
      var d = p.d || '', i = d.indexOf(' — ');
      if (i > 0 && i < 48) { p.city = d.slice(0, i); p.blurb = d.slice(i + 3); } else { p.city = ''; p.blurb = d; }
      if (p.blurb) p.blurb = p.blurb.charAt(0).toUpperCase() + p.blurb.slice(1);
      if (p.k !== 'gold') p.city = '';
      p.s = ' ' + norm(p.n + ' ' + p.d + ' ' + (p.r || '') + ' ' + p.cat).replace(/[^a-z0-9']+/g, ' ') + ' ';
      p.sn = norm(p.n);
    });
    var rc = {};
    gold.forEach(function (p) { if (p.r) rc[p.r] = (rc[p.r] || 0) + 1; });
    REGIONS = Object.keys(rc).sort().map(function (r) { return { name: r, n: rc[r] }; });
    // Towns, for "donuts in pasadena". Centroids let a miss fall back to "closest to there".
    gold.forEach(function (p) {
      var c = norm(p.city).replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
      if (c.length < 4 || STOP[c]) return;
      var t = TOWNS[c] || (TOWNS[c] = { name: p.city, lat: 0, lng: 0, n: 0 });
      t.lat += p.lat; t.lng += p.lng; t.n++;
    });
    TOWN_KEYS = Object.keys(TOWNS).sort(function (a, b) { return b.length - a.length; });
    TOWN_KEYS.forEach(function (k) { TOWNS[k].lat /= TOWNS[k].n; TOWNS[k].lng /= TOWNS[k].n; });
    buildRegionAliases();
  }

  /* ---------------- areas (areas.js): a coarse mental map of SoCal ---------------- */
  var AREAS = [], ANCHORS = [], AREA_BY_ID = {};
  (function () {
    var src = window.CX_AREAS || { areas: [], anchors: [] };
    AREAS = src.areas; ANCHORS = src.anchors;
    AREAS.concat(ANCHORS).forEach(function (a) { AREA_BY_ID[a.id] = a; });
    ANCHORS.forEach(function (a) { a.r = a.k === 'air' ? 4 : 3; });
  })();
  function childrenOf(a) { return AREAS.filter(function (x) { return x.p === a.id; }); }
  // The area a point sits in: the snuggest neighborhood first, then the region.
  function areaAt(pt, tier1Only) {
    var best = null, bs = Infinity;
    if (!tier1Only) AREAS.forEach(function (a) { if (a.t !== 2) return; var s = miles(a, pt) / a.r; if (s <= 1.15 && s < bs) { bs = s; best = a; } });
    if (best) return best;
    AREAS.forEach(function (a) { if (a.t !== 1) return; var s = miles(a, pt) / a.r; if (s <= 1 && s < bs) { bs = s; best = a; } });
    return best;
  }
  function nearestAirport(pt) {
    var best = null, bd = Infinity;
    ANCHORS.forEach(function (a) { if (a.k !== 'air') return; var d = miles(a, pt); if (d < bd) { bd = d; best = a; } });
    return best && { a: best, d: bd };
  }
  function placesNear(a) {
    return ALL.filter(function (p) { return passes(p) && miles(a, p) <= a.r; })
      .map(function (p) { return { p: p, d: miles(a, p) }; }).sort(function (x, y) { return x.d - y.d; });
  }
  function areaKind(a) { return a.k === 'air' ? 'Airport' : a.k === 'fun' ? 'Landmark' : a.t === 1 ? 'Region' : 'Area'; }
  function areaIcon(a) { return a.k === 'air' ? 'plane' : a.k === 'fun' ? 'sparkle' : a.t === 1 ? 'map' : 'pin'; }

  function passes(p) {
    if (!catOn[p.cat]) return false;
    if (region && p.r !== region) return false;
    if (savedOnly && !saved[p.id]) return false;
    return true;
  }
  function filtered() { return ALL.filter(passes); }
  function activeFilterCount() {
    var off = CATS.filter(function (c) { return !catOn[c.key]; }).length;
    return (off ? 1 : 0) + (region ? 1 : 0) + (savedOnly ? 1 : 0);
  }

  function geojson(list) {
    return {
      type: 'FeatureCollection',
      features: list.map(function (p) {
        return { type: 'Feature', geometry: { type: 'Point', coordinates: [p.lng, p.lat] }, properties: { id: p.id, n: p.n, col: colOf(p.cat) } };
      })
    };
  }

  /* ---------------- plain-English search ----------------
     "coffee in the South Bay", "bars near me", "neon motels on route 66",
     "donuts pasadena", "Providence". Region and "near me" phrases narrow the
     area; category words ("bars", "food", "parks") narrow the kind of place;
     everything else has to appear in the name or description. */
  var STOP = ('a an and any are around at best by can cool do find for from get go good great i in is me my near of on or out over '
    + 'place places please show some spot spots stuff that the there things to try where which with what whats want looking fun nice').split(' ')
    .reduce(function (o, w) { o[w] = 1; return o; }, {});
  var CAT_WORDS = {
    'Bars & Lounges': ['bar', 'bars', 'lounge', 'lounges', 'pub', 'pubs', 'dive', 'dives', 'cocktail', 'cocktails', 'drink', 'drinks', 'saloon', 'saloons', 'brewery', 'breweries', 'nightlife'],
    'Restaurants': ['restaurant', 'restaurants', 'food', 'eat', 'eats', 'eating', 'dinner', 'lunch', 'dining'],
    'Michelin': ['michelin', 'starred', 'fancy'],
    'Sweets & Soda Fountains': ['sweets', 'sweet', 'dessert', 'desserts', 'treat', 'treats'],
    'Shops': ['shop', 'shops', 'shopping', 'store', 'stores'],
    'Motels & Neon': ['motel', 'motels', 'hotel', 'hotels', 'stay', 'stays', 'lodging', 'sleep'],
    'Landmarks & Architecture': ['landmark', 'landmarks', 'architecture', 'historic', 'history', 'sights', 'sightseeing'],
    'Parks & Playgrounds': ['park', 'parks', 'playground', 'playgrounds', 'outdoors', 'nature'],
    'National Monuments': ['monument', 'monuments']
  };
  var CAT_ALSO = { 'Restaurants': ['Michelin'], 'Parks & Playgrounds': ['National Parks'] };
  var WORD_CAT = {};
  Object.keys(CAT_WORDS).forEach(function (k) { CAT_WORDS[k].forEach(function (w) { WORD_CAT[w] = k; }); });
  var SYN = {
    coffee: ['coffee', 'cafe', 'espresso', 'roaster', 'roastery', 'latte'], cafe: ['cafe', 'coffee'], cafes: ['cafe', 'coffee'],
    donut: ['donut', 'doughnut'], donuts: ['donut', 'doughnut'], doughnut: ['donut', 'doughnut'],
    hike: ['hike', 'trail', 'trailhead', 'hiking'], hikes: ['hike', 'trail', 'trailhead', 'hiking'], hiking: ['hike', 'trail', 'trailhead', 'hiking'], trail: ['trail', 'trailhead', 'hike'],
    kids: ['playground', 'kids', 'children', 'family'], kid: ['playground', 'kids', 'children', 'family'],
    view: ['view', 'views', 'overlook', 'vista'], views: ['view', 'views', 'overlook', 'vista'],
    breakfast: ['breakfast', 'pancake', 'brunch', 'diner'], brunch: ['brunch', 'breakfast'],
    records: ['record', 'vinyl'], vinyl: ['record', 'vinyl'], books: ['book'], bookstore: ['book'],
    antique: ['antique', 'vintage'], antiques: ['antique', 'vintage'], icecream: ['ice cream', 'gelato'],
    museums: ['museum'], beaches: ['beach'], tacos: ['taco'], burgers: ['burger'], pies: ['pie'], diners: ['diner'],
    deco: ['deco'], googie: ['googie'], tiki: ['tiki'], neon: ['neon']
  };
  var NEAR = ['near me', 'nearby', 'close to me', 'around me', 'around here', 'close by', 'near here'];
  var LA = ['Metro LA', 'West LA', 'South Bay', 'San Fernando Valley', 'San Gabriel Valley & Around', 'East', 'South'];
  var REGION_ALIAS = []; // [{phrase, regions:[...], text:bool}]
  var TOWNS = {}, TOWN_KEYS = [];
  function buildRegionAliases() {
    var names = {}; REGIONS.forEach(function (r) { names[r.name] = 1; });
    function add(phrase, regions, text) {
      regions = regions.filter(function (r) { return names[r]; });
      if (regions.length) REGION_ALIAS.push({ phrase: phrase, regions: regions, text: text });
    }
    REGIONS.forEach(function (r) {
      if (r.name === 'East' || r.name === 'South') return; // too ambiguous on their own
      var n = norm(r.name).replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
      add(n, [r.name], true);
      norm(r.name).split(/\s*(?:&|\/|\band\b)\s*/).forEach(function (part) {
        part = part.replace(/\baround\b/, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
        if (part.length > 3 && part !== n) add(part, [r.name], true);
      });
    });
    [['los angeles', LA, false], ['la', LA, false], ['westside', ['West LA'], false], ['the valley', ['San Fernando Valley'], false],
     ['sfv', ['San Fernando Valley'], false], ['sgv', ['San Gabriel Valley & Around'], false], ['oc', ['Orange County'], false],
     ['ie', ['Inland Empire'], false], ['sd', ['San Diego County'], false], ['san diego', ['San Diego County'], true],
     ['bay area', ['San Francisco Bay Area'], false], ['sf', ['San Francisco Bay Area'], false], ['san francisco', ['San Francisco Bay Area'], true],
     ['dtla', ['Metro LA'], false], ['downtown la', ['Metro LA'], false], ['palm springs', ['Palm Springs & Coachella Valley'], true],
     ['joshua tree', ['Joshua Tree Area'], true], ['route 66', ['Mojave Desert & Route 66'], true], ['eastern sierra', ['395 / Eastern Sierra'], true],
     ['395', ['395 / Eastern Sierra'], false], ['yosemite', ['99 / Yosemite Route'], true], ['sequoia', ['Los Angeles to Sequoia'], true],
     ['redwoods', ['North Coast & Redwoods'], true], ['slo', ['Central Coast'], false], ['ventura', ['Ventura County'], true]
    ].forEach(function (a) { add(a[0], a[1], a[2]); });
    // Neighborhoods and landmarks ("coffee near LAX", "things to do in Hollywood").
    // Added after the regions so a region wins a tie ("south bay", "joshua tree").
    var taken = {}; REGION_ALIAS.forEach(function (a) { taken[a.phrase] = 1; });
    AREAS.concat(ANCHORS).forEach(function (ar) {
      [ar.name].concat(ar.aka || []).forEach(function (ph, i) {
        ph = norm(ph).replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
        if (ph.length < 3 || taken[ph] || STOP[ph]) return;
        if (i > 0 && !ar.k && TOWNS[ph]) return; // a real town ("hermosa beach") stays precise
        taken[ph] = 1; REGION_ALIAS.push({ phrase: ph, area: ar, text: !ar.k });
      });
    });
    REGION_ALIAS.sort(function (a, b) { return b.phrase.length - a.phrase.length; });
  }

  function parseQuery(raw) {
    var q = ' ' + norm(raw).replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
    var out = { near: false, regions: null, regionLabel: '', regionPhrase: '', cats: null, words: [], raw: raw.trim() };
    NEAR.forEach(function (ph) { if (q.indexOf(' ' + ph + ' ') >= 0) { out.near = true; q = q.replace(' ' + ph + ' ', ' '); } });
    if (/ ice cream /.test(q)) q = q.replace(' ice cream ', ' icecream ');
    var catSet = [];
    if (/ national parks? /.test(q)) { catSet.push('National Parks'); q = q.replace(/ national parks? /, ' '); }
    for (var i = 0; i < REGION_ALIAS.length; i++) {
      var a = REGION_ALIAS[i];
      if (q.indexOf(' ' + a.phrase + ' ') >= 0) {
        out.regionPhrase = a.text ? a.phrase : '';
        if (a.area) { out.area = a.area; out.regionLabel = a.area.name; }
        else { out.regions = a.regions; out.regionLabel = a.regions.length > 1 ? 'Los Angeles' : a.regions[0]; }
        q = q.replace(' ' + a.phrase + ' ', ' ');
        break;
      }
    }
    if (!out.regions && !out.area) {
      for (var j = 0; j < TOWN_KEYS.length; j++) {
        if (q.indexOf(' ' + TOWN_KEYS[j] + ' ') >= 0) {
          out.town = TOWN_KEYS[j]; out.regionLabel = TOWNS[out.town].name; q = q.replace(' ' + out.town + ' ', ' ');
          break;
        }
      }
    }
    q.trim().split(' ').forEach(function (w) {
      if (!w) return;
      if (WORD_CAT[w]) { var k = WORD_CAT[w]; if (catSet.indexOf(k) < 0) catSet.push(k); (CAT_ALSO[k] || []).forEach(function (x) { if (catSet.indexOf(x) < 0) catSet.push(x); }); return; }
      if (STOP[w]) return;
      out.words.push(w);
    });
    out.cats = catSet.length ? catSet : null;
    return out;
  }
  // Whole-word match with simple plurals ("taco" finds "tacos", "trail" doesn't find "trailer").
  var RX = {};
  function wordRx(w) {
    if (RX[w]) return RX[w];
    var base = [w];
    if (w.length > 3) { if (/s$/.test(w)) base.push(w.slice(0, -1)); if (/es$/.test(w)) base.push(w.slice(0, -2)); if (/ies$/.test(w)) base.push(w.slice(0, -3) + 'y'); }
    var alts = (SYN[w] || base).map(function (a) { return a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); });
    return (RX[w] = new RegExp(' (?:' + alts.join('|') + ")(?:s|es|'s|heads?)? "));
  }
  function wordHits(p, w) { return wordRx(w).test(p.s); }
  function searchList(raw) {
    var pq = parseQuery(raw);
    if (!pq.raw) return { items: [], pq: pq };
    var ref = refPoint().pt, nq = norm(pq.raw);
    var anywhere = false;
    var place = pq.town || pq.regions || pq.area;
    function inArea(p) {
      if (anywhere) return true;
      if (pq.town) return p.s.indexOf(' ' + pq.town + ' ') >= 0;
      if (pq.area) return miles(pq.area, p) <= pq.area.r || (!!pq.regionPhrase && p.s.indexOf(' ' + pq.regionPhrase + ' ') >= 0);
      if (!pq.regions) return true;
      if (pq.regions.indexOf(p.r) >= 0) return true;
      return pq.regionPhrase ? p.s.indexOf(' ' + pq.regionPhrase + ' ') >= 0 : false;
    }
    function areaCenter() {
      if (pq.area) return pq.area;
      if (pq.town) return TOWNS[pq.town];
      var pts = ALL.filter(function (p) { return pq.regions.indexOf(p.r) >= 0; }), c = { lat: 0, lng: 0 };
      pts.forEach(function (p) { c.lat += p.lat / pts.length; c.lng += p.lng / pts.length; });
      return c;
    }
    // Category words filter when they're the whole ask ("bars in the south bay");
    // with other words ("coffee shops") they only nudge the ranking.
    var catFilter = pq.cats && !pq.words.length;
    function run(requireAll) {
      var out = [];
      ALL.forEach(function (p) {
        if (!inArea(p)) return;
        if (catFilter && pq.cats.indexOf(p.cat) < 0) return;
        var hits = 0;
        for (var i = 0; i < pq.words.length; i++) if (wordHits(p, pq.words[i])) hits++;
        if (pq.words.length && (requireAll ? hits < pq.words.length : hits === 0)) return;
        if (!pq.words.length && !pq.cats && !place && !pq.near) return;
        var sc = hits * 10;
        if (p.sn === nq) sc += 1000;
        else if (p.sn.indexOf(nq) === 0) sc += 500;
        else if (nq.length > 2 && p.sn.indexOf(nq) >= 0) sc += 250;
        pq.words.forEach(function (w) { if ((' ' + p.sn).indexOf(' ' + w) >= 0) sc += 40; });
        if (pq.cats && pq.cats.indexOf(p.cat) >= 0) sc += 25;
        out.push({ p: p, sc: sc, d: miles(ref, p) });
      });
      return out;
    }
    // Near a landmark or in a neighborhood, distance from it is what matters.
    if (pq.area && !pq.near) ref = pq.area;
    var res = run(true), loose = false, closest = false;
    if (pq.area && pq.area.k && res.length) {
      res.sort(function (a, b) { return a.d - b.d; });
      return { items: res.map(function (o) { return o.p; }), pq: pq, from: pq.area, dists: res.map(function (o) { return o.d; }) };
    }
    if (!res.length && place && (pq.words.length || pq.cats)) {
      // Nothing in that area: show the closest matches to it instead.
      anywhere = true; ref = areaCenter(); res = run(true); closest = res.length > 0;
      res.forEach(function (o) { o.d = miles(ref, o.p); });
      if (closest) { res.sort(function (a, b) { return a.d - b.d; }); res = res.slice(0, 30); }
    }
    if (!res.length && pq.words.length > 1) { anywhere = false; ref = refPoint().pt; res = run(false); loose = true; }
    if (pq.near && me) res = res.filter(function (o) { return o.d < 40; });
    if (!closest) res.sort(pq.near ? function (a, b) { return a.d - b.d; } : function (a, b) { return b.sc - a.sc || a.d - b.d; });
    return { items: res.map(function (o) { return o.p; }), pq: pq, loose: loose, closest: closest, dists: closest ? res.map(function (o) { return o.d; }) : null };
  }

  /* ---------------- map ---------------- */
  var STYLE = { dark: 'https://tiles.openfreemap.org/styles/dark', light: 'https://tiles.openfreemap.org/styles/positron' };
  var CA_BOUNDS = [[-124.45, 32.5], [-114.1, 42.05]];

  function setPaint(id, prop, val) { try { if (map.getLayer(id)) map.setPaintProperty(id, prop, val); } catch (e) {} }
  function tintBasemap(t) {
    if (t === 'dark') {
      [['background', 'background-color', '#191919'], ['water', 'fill-color', '#16202a'], ['landuse_park', 'fill-color', '#1c221e'],
       ['landcover_wood', 'fill-color', '#1b201c'], ['landuse_residential', 'fill-color', '#1c1c1c'], ['building', 'fill-color', '#222222'],
       ['building', 'fill-outline-color', '#2a2a2a'], ['boundary_state', 'line-color', '#4a4a4a'], ['ne2_shaded', 'raster-opacity', 0.3],
       ['highway_path', 'line-color', '#2b2b2b'], ['highway_minor', 'line-color', '#272727'], ['highway_major_casing', 'line-color', '#222'],
       ['highway_major_inner', 'line-color', '#333'], ['highway_major_subtle', 'line-color', '#2e2e2e'], ['highway_motorway_casing', 'line-color', '#262626'],
       ['highway_motorway_inner', 'line-color', '#3e3e3e'], ['highway_motorway_subtle', 'line-color', '#343434']
      ].forEach(function (a) { setPaint(a[0], a[1], a[2]); });
    } else {
      setPaint('background', 'background-color', '#f6f5f4');
      setPaint('water', 'fill-color', '#c4dbe8');
      setPaint('landuse_park', 'fill-color', '#e4ece0');
    }
    ['road_oneway', 'road_oneway_opposite'].forEach(function (id) { try { if (map.getLayer(id)) map.setLayoutProperty(id, 'visibility', 'none'); } catch (e) {} });
  }

  function addLayers() {
    var dark = effTheme() === 'dark';
    tintBasemap(effTheme());
    // An invisible square the size of a bubble/dot, so area names steer around them.
    try { map.addImage('cx-block', { width: 56, height: 56, data: new Uint8Array(56 * 56 * 4) }, { pixelRatio: 2 }); } catch (e) {}
    map.addSource('places', { type: 'geojson', data: geojson(filtered()), cluster: true, clusterMaxZoom: 11, clusterRadius: 32, promoteId: 'id' });
    map.addSource('me', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
    map.addSource('sel', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
    map.addLayer({
      id: 'clusters', type: 'circle', source: 'places', filter: ['has', 'point_count'],
      paint: {
        'circle-color': dark ? '#2b2b2b' : '#ffffff',
        'circle-radius': ['step', ['get', 'point_count'], 14, 10, 17, 50, 21, 150, 26],
        'circle-stroke-width': 1, 'circle-stroke-color': dark ? 'rgba(255,255,255,.18)' : 'rgba(55,53,47,.18)'
      }
    });
    map.addLayer({
      id: 'cluster-count', type: 'symbol', source: 'places', filter: ['has', 'point_count'],
      layout: { 'text-field': ['get', 'point_count_abbreviated'], 'text-font': ['Noto Sans Bold'], 'text-size': 12.5, 'text-allow-overlap': true },
      paint: { 'text-color': dark ? '#f2f1ee' : '#191918' }
    });
    map.addLayer({ id: 'sel-halo', type: 'circle', source: 'sel', paint: { 'circle-radius': 18, 'circle-color': ['get', 'col'], 'circle-opacity': 0.22 } });
    map.addLayer({
      id: 'dots', type: 'circle', source: 'places', filter: ['!', ['has', 'point_count']],
      paint: {
        'circle-color': ['get', 'col'],
        'circle-radius': ['interpolate', ['linear'], ['zoom'], 5, 4.5, 10, 6, 14, 8, 17, 10],
        'circle-stroke-width': 1.6, 'circle-stroke-color': dark ? '#191919' : '#ffffff'
      }
    });
    map.addLayer({ id: 'sel-dot', type: 'circle', source: 'sel', paint: { 'circle-radius': 10, 'circle-color': ['get', 'col'], 'circle-stroke-width': 3, 'circle-stroke-color': '#ffffff' } });
    map.addLayer({
      id: 'labels', type: 'symbol', source: 'places', minzoom: 12.5, filter: ['!', ['has', 'point_count']],
      layout: { 'text-field': ['get', 'n'], 'text-font': ['Noto Sans Regular'], 'text-size': 12, 'text-offset': [0, 1.15], 'text-anchor': 'top', 'text-max-width': 9, 'text-optional': true, 'text-padding': 4 },
      paint: { 'text-color': dark ? '#e8e6e1' : '#37352f', 'text-halo-color': dark ? 'rgba(25,25,25,.92)' : 'rgba(255,255,255,.95)', 'text-halo-width': 1.4 }
    });
    map.addLayer({ id: 'me-halo', type: 'circle', source: 'me', paint: { 'circle-radius': 16, 'circle-color': '#0a84ff', 'circle-opacity': 0.18 } });
    map.addLayer({ id: 'me-dot', type: 'circle', source: 'me', paint: { 'circle-radius': 7, 'circle-color': '#0a84ff', 'circle-stroke-width': 3, 'circle-stroke-color': '#ffffff' } });
    addAreaLayers(dark);
    styleReady = true;
    refreshMe(); refreshSel(); refreshAreaSel();
  }

  /* Area names, airports and landmarks. Zoomed out you get the regions (Los Angeles,
     Orange County…); zoom in and they give way to neighborhoods (Hollywood, South Bay…).
     Inside SoCal the basemap's own town labels wait until you're zoomed in close,
     so the map shows ~30 names you need instead of 300 suburbs. */
  var SOCAL = ['within', { type: 'Polygon', coordinates: [[[-120.4, 32.45], [-114.3, 32.45], [-114.3, 35.15], [-120.4, 35.15], [-120.4, 32.45]]] }];
  var BASE_TOWNS = ['label_city', 'label_town', 'label_village', 'label_other', 'place_city_large', 'place_city', 'place_town', 'place_village', 'place_suburb', 'place_other'];
  var BASE_AIRPORT = ['airport'];
  var baseFilters = {};
  function badge(glyph, bg, fg, ring) {
    var s = 2, w = 28, c = document.createElement('canvas'); c.width = c.height = w * s;
    var g = c.getContext('2d'); g.scale(s, s);
    g.shadowColor = 'rgba(0,0,0,.22)'; g.shadowBlur = 3; g.shadowOffsetY = 1;
    g.beginPath(); if (g.roundRect) g.roundRect(3, 3, 22, 22, 7); else g.rect(3, 3, 22, 22);
    g.fillStyle = bg; g.fill(); g.shadowColor = 'transparent';
    g.lineWidth = 1; g.strokeStyle = ring; g.stroke();
    g.translate(7, 7); g.scale(14 / 24, 14 / 24); g.fillStyle = fg;
    g.fill(new Path2D(glyph));
    return { width: w * s, height: w * s, data: new Uint8Array(g.getImageData(0, 0, w * s, w * s).data.buffer) };
  }
  function addAreaLayers(dark) {
    var PLANE = 'M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z';
    var SPARK = 'M12 1.5 14.6 9.4 22.5 12 14.6 14.6 12 22.5 9.4 14.6 1.5 12 9.4 9.4z';
    try {
      map.addImage('cx-air', badge(PLANE, dark ? '#e8e6e1' : '#37352f', dark ? '#191919' : '#ffffff', dark ? 'rgba(0,0,0,.3)' : 'rgba(255,255,255,.6)'), { pixelRatio: 2 });
      map.addImage('cx-fun', badge(SPARK, dark ? '#2b2b2b' : '#ffffff', dark ? '#2e8fff' : '#0075de', dark ? 'rgba(255,255,255,.16)' : 'rgba(55,53,47,.16)'), { pixelRatio: 2 });
    } catch (e) {}
    map.addSource('areas', { type: 'geojson', data: { type: 'FeatureCollection', features: AREAS.map(function (a) {
      return { type: 'Feature', geometry: { type: 'Point', coordinates: [a.lng, a.lat] }, properties: { id: a.id, name: a.name, t: a.t, rank: a.rank || 5 } };
    }) } });
    map.addSource('anchors', { type: 'geojson', data: { type: 'FeatureCollection', features: ANCHORS.map(function (a) {
      return { type: 'Feature', geometry: { type: 'Point', coordinates: [a.lng, a.lat] }, properties: { id: a.id, k: a.k, label: a.k === 'air' ? a.code : a.name } };
    }) } });
    map.addSource('area-sel', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
    var ink = dark ? '#b3b1ac' : '#5f5e5a', halo = dark ? 'rgba(25,25,25,.9)' : 'rgba(255,255,255,.92)';
    var areaText = function (size) {
      return { 'text-field': ['upcase', ['get', 'name']], 'text-font': ['Noto Sans Bold'], 'text-size': size, 'text-letter-spacing': 0.11,
        'text-max-width': 7, 'text-line-height': 1.15, 'text-padding': 4, 'symbol-sort-key': ['get', 'rank'],
        'text-variable-anchor': ['center', 'top', 'bottom', 'left', 'right'], 'text-radial-offset': 1.5 };
    };
    // Below the place dots, so a tap on a dot always wins.
    map.addLayer({ id: 'area-fill', type: 'fill', source: 'area-sel', paint: { 'fill-color': dark ? '#2e8fff' : '#0075de', 'fill-opacity': dark ? 0.08 : 0.06 } }, 'clusters');
    map.addLayer({ id: 'area-line', type: 'line', source: 'area-sel', paint: { 'line-color': dark ? '#2e8fff' : '#0075de', 'line-opacity': 0.55, 'line-width': 1.5, 'line-dasharray': [2, 2] } }, 'clusters');
    map.addLayer({
      id: 'areas-1', type: 'symbol', source: 'areas', minzoom: 5.6, maxzoom: 8.35, filter: ['==', ['get', 't'], 1],
      layout: areaText(['interpolate', ['linear'], ['zoom'], 6, 10.5, 8.5, 13]),
      paint: { 'text-color': ink, 'text-halo-color': halo, 'text-halo-width': 1.6, 'text-opacity': ['interpolate', ['linear'], ['zoom'], 5.6, 0, 6.1, 1, 8.0, 1, 8.35, 0] }
    }, 'sel-halo');
    map.addLayer({
      id: 'areas-2', type: 'symbol', source: 'areas', minzoom: 8.0, maxzoom: 13.2, filter: ['==', ['get', 't'], 2],
      layout: areaText(['interpolate', ['linear'], ['zoom'], 8.5, 10, 12, 12.5]),
      paint: { 'text-color': ink, 'text-halo-color': halo, 'text-halo-width': 1.6, 'text-opacity': ['interpolate', ['linear'], ['zoom'], 8.0, 0, 8.35, 1, 12.4, 1, 13.2, 0] }
    }, 'sel-halo');
    map.addLayer({
      id: 'anchors-air', type: 'symbol', source: 'anchors', minzoom: 7.4, filter: ['==', ['get', 'k'], 'air'],
      layout: { 'icon-image': 'cx-air', 'icon-allow-overlap': true, 'text-field': ['get', 'label'], 'text-font': ['Noto Sans Bold'], 'text-size': 11.5,
        'text-anchor': 'left', 'text-offset': [1.05, 0], 'text-optional': true, 'text-letter-spacing': 0.04 },
      paint: { 'text-color': dark ? '#f2f1ee' : '#191918', 'text-halo-color': halo, 'text-halo-width': 1.5 }
    }, 'sel-halo');
    map.addLayer({
      id: 'anchors-fun', type: 'symbol', source: 'anchors', minzoom: 9.4, filter: ['==', ['get', 'k'], 'fun'],
      layout: { 'icon-image': 'cx-fun', 'icon-size': ['interpolate', ['linear'], ['zoom'], 9.4, 0.8, 12, 1],
        'text-field': ['step', ['zoom'], '', 11, ['get', 'label']], 'text-font': ['Noto Sans Bold'], 'text-size': 11.5,
        'text-anchor': 'left', 'text-offset': [1.05, 0], 'text-optional': true, 'text-max-width': 8 },
      paint: { 'text-color': dark ? '#f2f1ee' : '#191918', 'text-halo-color': halo, 'text-halo-width': 1.5 }
    }, 'sel-halo');
    // Invisible footprints of the bubbles and dots: names steer around them in normal
    // browsing; the area guide turns them off and fades the bubbles instead.
    map.addLayer({ id: 'cluster-block', type: 'symbol', source: 'places', filter: ['has', 'point_count'],
      layout: { 'icon-image': 'cx-block', 'icon-allow-overlap': true, 'icon-padding': 1, 'icon-size': ['step', ['get', 'point_count'], 1, 10, 1.21, 50, 1.5, 150, 1.86] } }, 'sel-halo');
    map.addLayer({ id: 'dot-block', type: 'symbol', source: 'places', filter: ['!', ['has', 'point_count']],
      layout: { 'icon-image': 'cx-block', 'icon-size': 0.5, 'icon-allow-overlap': true, 'icon-padding': 0 } }, 'sel-halo');
    // Remember the basemap's town filters so the toggle can put them back.
    baseFilters = {};
    var st = map.getStyle().layers;
    st.forEach(function (L) {
      if (BASE_TOWNS.indexOf(L.id) < 0) return;
      baseFilters[L.id] = L.filter || true;
      var near = JSON.parse(JSON.stringify(L));
      near.id = L.id + '-near'; near.minzoom = Math.max(L.minzoom || 0, 12);
      near.filter = L.filter ? ['all', L.filter, SOCAL] : SOCAL;
      try { map.addLayer(near, L.id); } catch (e) {}
    });
    applyAreas();
  }
  // Orientation mode: while the area guide or an area page is open, every name shows
  // and the place bubbles step back, so the map reads as "here's where things are".
  var orient = false;
  function applyAreas() {
    if (!map || !map.getLayer('areas-1')) return;
    var vis = areasOn || orient ? 'visible' : 'none', dim = orient ? 0.22 : 1;
    ['areas-1', 'areas-2', 'anchors-air', 'anchors-fun'].forEach(function (id) {
      map.setLayoutProperty(id, 'visibility', vis);
      if (id.indexOf('anchors') === 0) map.setLayoutProperty(id, 'icon-allow-overlap', true);
    });
    map.setLayoutProperty('anchors-fun', 'text-field', orient ? ['step', ['zoom'], '', 9.6, ['get', 'label']] : ['step', ['zoom'], '', 11, ['get', 'label']]);
    map.setLayerZoomRange('anchors-fun', orient ? 9.4 : 10.8, 24);
    ['cluster-block', 'dot-block'].forEach(function (id) { map.setLayoutProperty(id, 'visibility', orient ? 'none' : 'visible'); });
    setPaint('clusters', 'circle-opacity', dim); setPaint('clusters', 'circle-stroke-opacity', dim);
    setPaint('cluster-count', 'text-opacity', orient ? 0 : 1);
    setPaint('dots', 'circle-opacity', orient ? 0.4 : 1); setPaint('dots', 'circle-stroke-opacity', orient ? 0.4 : 1);
    setPaint('labels', 'text-opacity', orient ? 0 : 1);

    ['areas-1', 'areas-2', 'anchors-air', 'anchors-fun'].forEach(function (id) { map.setLayoutProperty(id, 'visibility', vis); });
    Object.keys(baseFilters).forEach(function (id) {
      var f = baseFilters[id] === true ? null : baseFilters[id];
      try {
        map.setFilter(id, areasOn ? (f ? ['all', f, ['!', SOCAL]] : ['!', SOCAL]) : f);
        if (map.getLayer(id + '-near')) map.setLayoutProperty(id + '-near', 'visibility', vis);
      } catch (e) {}
    });
    BASE_AIRPORT.forEach(function (id) { if (map.getLayer(id)) map.setLayoutProperty(id, 'visibility', areasOn ? 'none' : 'visible'); });
  }
  var areaSelId = null;
  function circle(a) {
    var pts = [], dLat = a.r / 69, dLng = a.r / (69 * Math.cos(a.lat * Math.PI / 180));
    for (var i = 0; i <= 72; i++) { var t = i / 72 * 2 * Math.PI; pts.push([a.lng + dLng * Math.cos(t), a.lat + dLat * Math.sin(t)]); }
    return { type: 'Feature', geometry: { type: 'Polygon', coordinates: [pts] }, properties: {} };
  }
  function refreshAreaSel() {
    if (!styleReady) return; var s = map.getSource('area-sel'); if (!s) return;
    var a = areaSelId && AREA_BY_ID[areaSelId];
    s.setData({ type: 'FeatureCollection', features: a ? [circle(a)] : [] });
  }

  function refreshData() { if (!styleReady) return; var s = map.getSource('places'); if (s) s.setData(geojson(filtered())); }
  function refreshMe() {
    if (!styleReady) return; var s = map.getSource('me'); if (!s) return;
    s.setData({ type: 'FeatureCollection', features: me ? [{ type: 'Feature', geometry: { type: 'Point', coordinates: [me.lng, me.lat] }, properties: {} }] : [] });
  }
  function refreshSel() {
    if (!styleReady) return; var s = map.getSource('sel'); if (!s) return;
    var p = selectedId && BY_ID[selectedId];
    s.setData({ type: 'FeatureCollection', features: p ? [{ type: 'Feature', geometry: { type: 'Point', coordinates: [p.lng, p.lat] }, properties: { col: colOf(p.cat) } }] : [] });
  }
  (function pulse() {
    if (styleReady && selectedId && map.getLayer('sel-halo')) {
      var t = (performance.now() % 1600) / 1600;
      map.setPaintProperty('sel-halo', 'circle-radius', 12 + t * 16);
      map.setPaintProperty('sel-halo', 'circle-opacity', 0.35 * (1 - t));
    }
    requestAnimationFrame(pulse);
  })();

  function dropBoot() { var b = $('boot'); if (b) { b.classList.add('gone'); setTimeout(function () { b.remove(); }, 400); } }
  function initMap() {
    var t = effTheme(), last = load('cx-view', null);
    map = new maplibregl.Map({
      container: 'map', style: STYLE[t],
      bounds: last ? undefined : CA_BOUNDS, center: last ? last.c : undefined, zoom: last ? last.z : undefined,
      fitBoundsOptions: { padding: { top: 90, bottom: 120, left: 20, right: 20 } },
      attributionControl: false, dragRotate: false, pitchWithRotate: false, touchPitch: false, maxZoom: 18.5, minZoom: 2
    });
    map.__theme = t;
    map.touchZoomRotate.disableRotation();
    map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right');
    map.on('style.load', function () { styleReady = false; addLayers(); });
    map.on('load', function () {
      var at = document.querySelector('.maplibregl-ctrl-attrib'); if (at) at.classList.remove('maplibregl-compact-show');
      dropBoot();
    });
    map.on('moveend', function () {
      var c = map.getCenter(); save('cx-view', { c: [+c.lng.toFixed(5), +c.lat.toFixed(5)], z: +map.getZoom().toFixed(2) });
      if (cur().v === 'explore') renderSoon();
    });
    map.on('click', onMapClick);
    map.on('mousemove', function (e) {
      if (!styleReady) return;
      map.getCanvas().style.cursor = map.queryRenderedFeatures(e.point, { layers: ['dots', 'clusters', 'anchors-air', 'anchors-fun', 'areas-2', 'areas-1'] }).length ? 'pointer' : '';
    });
    setTimeout(dropBoot, 6000); // offline: never leave the splash up
  }

  function onMapClick(e) {
    if (!styleReady) return;
    var r = matchMedia('(pointer:coarse)').matches ? 16 : 8;
    var box = [[e.point.x - r, e.point.y - r], [e.point.x + r, e.point.y + r]];
    var feats = map.queryRenderedFeatures(box, { layers: ['dots', 'clusters'] });
    if (!feats.length && areasOn) {
      var af = map.queryRenderedFeatures(box, { layers: ['anchors-air', 'anchors-fun', 'areas-2', 'areas-1'] });
      if (af.length) { openArea(af[0].properties.id, { fly: !!AREA_BY_ID[af[0].properties.id].t }); return; }
    }
    if (!feats.length) {
      if (cur().v === 'place' || cur().v === 'area') goHome();
      else if (cur().v === 'search' && !query) closeSearch();
      else if (sheetState !== 'peek') setSheet('peek');
      return;
    }
    var best = null, bd = Infinity;
    feats.forEach(function (f) {
      var pt = map.project(f.geometry.coordinates), dx = pt.x - e.point.x, dy = pt.y - e.point.y, d = dx * dx + dy * dy;
      if (d < bd) { bd = d; best = f; }
    });
    if (best.properties.cluster_id != null) {
      Promise.resolve(map.getSource('places').getClusterExpansionZoom(best.properties.cluster_id)).then(function (z) {
        map.easeTo({ center: best.geometry.coordinates, zoom: Math.min(z + 0.3, 16), duration: 450, padding: mapPad() });
      });
    } else openPlace(best.properties.id, { fly: false });
  }

  function mapPad() {
    if (isWide()) return { top: 40, bottom: 40, left: 420, right: 40 };
    return { top: top.getBoundingClientRect().bottom + 10, bottom: visibleSheet() + 10, left: 20, right: 20 };
  }
  function flyTo(p, zoom) { map.flyTo({ center: [p.lng, p.lat], zoom: Math.max(map.getZoom(), zoom || 14), padding: mapPad(), duration: 900, essential: true }); }

  /* ---------------- location ---------------- */
  function startLocate(fly, then) {
    if (!navigator.geolocation) { toast('Location isn’t available here'); return; }
    var first = true;
    if (watchId != null) navigator.geolocation.clearWatch(watchId);
    watchId = navigator.geolocation.watchPosition(function (pos) {
      me = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      save('cx-loc', 1);
      $('locBtn').classList.add('live');
      refreshMe();
      if (first) {
        first = false;
        if (fly) map.flyTo({ center: [me.lng, me.lat], zoom: Math.max(map.getZoom(), 12), padding: mapPad(), duration: 900 });
        if (then) then();
        render();
      }
    }, function (err) {
      if (fly) toast(err && err.code === 1 ? 'Location permission is off' : 'Couldn’t find your location');
    }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 });
  }

  /* ---------------- sheet ---------------- */
  var sheetState = 'peek', H = 0, detents = {};
  function measure() {
    var vh = window.innerHeight;
    H = vh - top.getBoundingClientRect().bottom - 4;
    sheet.style.height = isWide() ? '' : H + 'px';
    var safeB = Math.max(0, (parseFloat(getComputedStyle(body).paddingBottom) || 18) - 18);
    var peekH = Math.max(88, Math.min(20 + head.offsetHeight + 6 + safeB, 180));
    detents = { full: 0, half: Math.max(0, H - Math.round(vh * 0.5)), peek: Math.max(0, H - peekH) };
  }
  function visibleSheet() { return isWide() ? 0 : H - (detents[sheetState] || 0); }
  function setSheet(s, noAnim) {
    sheetState = s;
    if (isWide()) { sheet.classList.add('full'); sheet.style.transform = ''; placeFabs(); return; }
    measure();
    if (noAnim) sheet.classList.add('dragging');
    sheet.style.transform = 'translateY(' + detents[s] + 'px)';
    sheet.classList.toggle('full', s === 'full');
    if (s !== 'full') body.scrollTop = 0;
    if (noAnim) { void sheet.offsetHeight; sheet.classList.remove('dragging'); }
    placeFabs();
  }
  function placeFabs(y) {
    var vis = y != null ? H - y : visibleSheet();
    var hide = !isWide() && vis > window.innerHeight * 0.55;
    fabs.style.bottom = (vis + 12) + 'px';
    fabs.style.opacity = hide ? 0 : 1;
    fabs.style.pointerEvents = hide ? 'none' : '';
    var br = document.querySelector('.maplibregl-ctrl-bottom-right');
    if (br && !isWide()) br.style.bottom = Math.min(vis, window.innerHeight * 0.55) + 'px';
  }

  (function () {
    var st = null;
    function curY() { var m = /translateY\(([-\d.]+)px\)/.exec(sheet.style.transform); return m ? parseFloat(m[1]) : detents[sheetState]; }
    sheet.addEventListener('touchstart', function (e) {
      if (isWide() || e.touches.length > 1) return;
      var t = e.touches[0];
      st = { y: t.clientY, y0: curY(), inBody: body.contains(e.target), sTop: body.scrollTop, decided: false, drag: false, last: t.clientY, lastT: Date.now(), v: 0 };
    }, { passive: true });
    sheet.addEventListener('touchmove', function (e) {
      if (!st) return;
      var t = e.touches[0], dy = t.clientY - st.y;
      if (!st.decided) {
        if (Math.abs(dy) < 6) return;
        st.decided = true;
        st.drag = !(st.inBody && sheetState === 'full' && (st.sTop > 0 || dy < 0));
        if (st.drag) { sheet.classList.add('dragging'); if (document.activeElement === qEl) qEl.blur(); }
      }
      if (!st.drag) return;
      e.preventDefault();
      var y = st.y0 + dy;
      if (y < 0) y = y / 3;
      var maxY = detents.peek + 40;
      if (y > maxY) y = maxY + (y - maxY) / 3;
      sheet.style.transform = 'translateY(' + y + 'px)';
      placeFabs(y);
      var now = Date.now(); st.v = (t.clientY - st.last) / Math.max(1, now - st.lastT); st.last = t.clientY; st.lastT = now;
    }, { passive: false });
    function end() {
      if (!st) return;
      var s = st; st = null;
      if (!s.drag) return;
      sheet.classList.remove('dragging');
      var y = curY() + s.v * 220, best = 'peek', bd = Infinity;
      ['full', 'half', 'peek'].forEach(function (k) { var d = Math.abs(detents[k] - y); if (d < bd) { bd = d; best = k; } });
      setSheet(best);
    }
    sheet.addEventListener('touchend', end);
    sheet.addEventListener('touchcancel', end);
    sheet.querySelector('.grab').addEventListener('click', function () { setSheet(sheetState === 'peek' ? 'half' : sheetState === 'half' ? 'full' : 'peek'); });
    head.addEventListener('click', function (e) { if (!isWide() && sheetState === 'peek' && !e.target.closest('button,a,input')) setSheet('half'); });
  })();

  /* ---------------- views ---------------- */
  function cur() { return stack[stack.length - 1]; }
  function push(v, state) { stack.push(v); listLimit = 60; render(); setSheet(state || (sheetState === 'peek' ? 'half' : sheetState)); }
  function pop() {
    if (stack.length > 1) stack.pop();
    var v = cur();
    selectedId = v.v === 'place' ? v.id : null; refreshSel();
    setHash(v.v === 'place' ? 'p=' + v.id : v.v === 'area' ? 'a=' + v.id : '');
    listLimit = 60; render(); setSheet(v.v === 'explore' ? 'half' : sheetState);
  }
  function goHome() { stack = [{ v: 'explore' }]; selectedId = null; refreshSel(); setHash(''); render(); setSheet('peek'); }
  function setHash(h) { try { history.replaceState(null, '', h ? '#' + h : location.pathname + location.search); } catch (e) {} }

  var rT;
  function renderSoon() { clearTimeout(rT); rT = setTimeout(render, 120); }
  function render() {
    var v = cur();
    if (v.v === 'explore') renderExplore();
    else if (v.v === 'search') renderSearch();
    else if (v.v === 'place') renderPlace(v.id);
    else if (v.v === 'filters') renderFilters();
    else if (v.v === 'menu') renderMenu();
    else if (v.v === 'area') renderArea(v.id);
    else if (v.v === 'areas') renderAreas();
    renderChips();
    var as = v.v === 'area' && AREA_BY_ID[v.id] && !AREA_BY_ID[v.id].k ? v.id : null;
    if (as !== areaSelId) { areaSelId = as; refreshAreaSel(); }
    var o = v.v === 'areas' || v.v === 'area';
    if (o !== orient) { orient = o; applyAreas(); }
    top.classList.toggle('open', v.v === 'search' || document.activeElement === qEl);
    if (!isWide()) { measure(); sheet.style.transform = 'translateY(' + detents[sheetState] + 'px)'; placeFabs(); }
  }

  function refPoint() {
    if (me) return { pt: me };
    var c = map ? map.getCenter() : { lng: -118.25, lat: 34.05 };
    return { pt: { lng: c.lng, lat: c.lat } };
  }
  function iconBox(c, cls) { return '<span class="ico' + (cls ? ' ' + cls : '') + '" style="--c:' + colOf(c.key) + '">' + ic(c.icon) + '</span>'; }
  function rowHtml(p, ref, metaOverride) {
    var c = catOf(p.cat);
    var sub = p.k === 'gold' ? [p.city || p.r, c.short].filter(Boolean).join(' · ') : c.short;
    var d = metaOverride != null ? metaOverride : (ref ? fmtMi(miles(ref, p)) : '');
    return '<button class="row" data-id="' + p.id + '">' + iconBox(c)
      + '<span class="rtxt"><b>' + esc(p.n) + '</b><small>' + esc(sub) + '</small></span>'
      + '<span class="rmeta">' + (saved[p.id] ? ic('heart', 'heart') : '') + esc(d) + '</span></button>';
  }
  function listHtml(items, ref) {
    if (!items.length) return '';
    var h = '<div class="list">' + items.slice(0, listLimit).map(function (p) { return rowHtml(p, ref); }).join('') + '</div>';
    if (items.length > listLimit) h += '<button class="more" data-more>Show more</button>';
    return h;
  }
  function emptyHtml(title, text, btn) {
    return '<div class="empty">' + DOODLE + '<b>' + esc(title) + '</b>' + esc(text) + '</div>' + (btn ? '<div style="text-align:center">' + btn + '</div>' : '');
  }

  function renderExplore() {
    var list = filtered(), inView = list;
    if (map) { var b = map.getBounds(); inView = list.filter(function (p) { return b.contains([p.lng, p.lat]); }); }
    var ref = refPoint().pt;
    inView.forEach(function (p) { p._d = miles(ref, p); });
    inView.sort(function (a, b) { return a._d - b._d; });
    // Name the part of SoCal the map is looking at, so the list always says where it is.
    var here = null;
    if (map && !savedOnly && !region) { var z = map.getZoom(), c = map.getCenter(); if (z >= 8) here = areaAt({ lat: c.lat, lng: c.lng }, z < 10.6); }
    var title = savedOnly ? 'Saved' : region || (here ? here.name : me && inView.length && inView[0]._d < 30 ? 'Near you' : 'In this area');
    var sub = inView.length ? plural(inView.length, 'place') + (me ? ' · closest first' : '') : 'Nothing on this part of the map';
    var nf = activeFilterCount();
    head.innerHTML = '<div class="hrow"><div class="htitle">'
      + (here ? '<button class="tlink" data-area="' + here.id + '"><h2>' + esc(title) + '</h2>' + ic('chev', 'chev') + '</button>' : '<h2>' + esc(title) + '</h2>')
      + '<p>' + sub + '</p></div>'
      + '<button class="circ" data-act="areas" aria-label="Areas guide">' + ic('compass') + '</button>'
      + '<button class="circ" data-act="filters" aria-label="Filters">' + ic('sliders') + (nf ? '<span class="dot"></span>' : '') + '</button>'
      + '<button class="circ" data-act="menu" aria-label="Saved and settings">' + ic('more') + '</button></div>';
    if (!inView.length) {
      body.innerHTML = emptyHtml('Nothing here yet', nf ? 'Your filters might be hiding things. Clear them, or zoom out.' : 'Zoom out or slide the map to find more.',
        nf ? '<button class="more" data-act="reset">Clear filters</button>' : '');
      return;
    }
    body.innerHTML = listHtml(inView, me);
  }

  function renderSearch() {
    if (!query) {
      head.innerHTML = '<div class="hrow"><div class="htitle"><h2>Search</h2><p>Ask the way you’d ask a friend</p></div></div>';
      var recent = load('cx-recent', []).map(function (id) { return BY_ID[id]; }).filter(Boolean);
      var ideas = ['Things to do near Disneyland', 'Coffee near LAX', 'Coffee in the South Bay', 'Bars near me', 'Neon motels on Route 66', 'Donuts in Pasadena', 'Tiki', 'Art Deco', 'Diners in the Valley', 'Hikes in Joshua Tree', 'Michelin in OC', 'Lighthouses'];
      body.innerHTML = '<div class="sect">Ideas</div><div class="list">'
        + ideas.map(function (s) { return '<button class="row" data-q="' + esc(s) + '"><span class="ico" style="--c:var(--muted)">' + ic('search') + '</span><span class="rtxt"><b style="font-weight:500">' + esc(s) + '</b></span></button>'; }).join('')
        + '</div>' + (recent.length ? '<div class="sect">Recently viewed</div>' + listHtml(recent, me) : '');
      return;
    }
    var r = searchList(query), pq = r.pq, tags = [];
    if (pq.cats && !pq.words.length) pq.cats.forEach(function (k) { var c = catOf(k); tags.push('<span class="tag" style="--c:' + colOf(k) + '">' + ic(c.icon) + esc(c.short) + '</span>'); });
    if (pq.area) tags.push('<button class="tag" data-area="' + pq.area.id + '">' + ic(areaIcon(pq.area)) + esc(pq.area.name) + '</button>');
    else if (pq.regionLabel) tags.push('<span class="tag">' + ic('pin') + esc(pq.regionLabel) + '</span>');
    if (pq.near) tags.push('<span class="tag" style="--c:#0a84ff">' + ic('locate') + (me ? 'Near you' : 'Near the map center') + '</span>');
    pq.words.forEach(function (w) { tags.push('<span class="tag">“' + esc(w === 'icecream' ? 'ice cream' : w) + '”</span>'); });
    head.innerHTML = '<div class="hrow"><div class="htitle"><h2>' + (r.items.length ? plural(r.items.length, 'result') : 'No results') + '</h2>'
      + (tags.length ? '<div class="tags">' + tags.join('') + '</div>' : '') + '</div></div>';
    if (pq.near && !me) startLocate(false, function () { if (cur().v === 'search') render(); });
    body.innerHTML = r.items.length
      ? (r.from ? '<p class="sect" style="margin-top:4px">Closest to ' + esc(r.from.name) + ' first</p>'
          + '<div class="list">' + r.items.slice(0, listLimit).map(function (p, i) { return rowHtml(p, null, fmtMi(r.dists[i])); }).join('') + '</div>'
          + (r.items.length > listLimit ? '<button class="more" data-more>Show more</button>' : '')
        : r.closest ? '<p class="sect" style="margin-top:4px">Nothing in ' + esc(pq.regionLabel) + ' matched, so here’s the closest.</p>'
          + '<div class="list">' + r.items.slice(0, listLimit).map(function (p, i) { return rowHtml(p, null, fmtMi(r.dists[i])); }).join('') + '</div>'
        : (r.loose ? '<p class="sect" style="margin-top:4px">No place matched every word, so these match some of them.</p>' : '') + listHtml(r.items, me))
      : emptyHtml('Nothing matched', 'Try a town, a kind of place, or fewer words.');
  }

  function renderPlace(id) {
    var p = BY_ID[id]; if (!p) { pop(); return; }
    var c = catOf(p.cat), isSaved = !!saved[p.id];
    head.innerHTML = '<div class="hrow"><button class="circ" data-act="back" aria-label="Back">' + ic('back') + '</button><div class="htitle"></div>'
      + '<button class="circ" data-act="home" aria-label="Close">' + ic('x') + '</button></div>';
    var props = '<dt>' + ic('tagi') + 'Category</dt><dd><span class="tag" style="--c:' + colOf(c.key) + '">' + ic(c.icon) + esc(c.key) + '</span></dd>';
    var pa = p.k === 'gold' ? areaAt(p) : null;
    if (p.city && !(pa && norm(pa.name) === norm(p.city))) props += '<dt>' + ic('area') + 'Town</dt><dd>' + esc(p.city) + '</dd>';
    if (pa) props += '<dt>' + ic('compass') + 'Area</dt><dd><button class="alink" data-area="' + pa.id + '">' + esc(pa.name) + (pa.p ? '<span>, ' + esc(AREA_BY_ID[pa.p].name) + '</span>' : '') + '</button></dd>';
    else props += '<dt>' + ic('map') + 'Region</dt><dd>' + esc(p.r || (p.k === 'park' ? 'US National Park' : 'US National Monument')) + '</dd>';
    var air = p.k === 'gold' && pa ? nearestAirport(p) : null;
    if (air && air.d < 60) props += '<dt>' + ic('plane') + 'Airport</dt><dd><button class="alink" data-area="' + air.a.id + '">' + esc(air.a.code) + '<span> · ' + fmtMi(air.d) + '</span></button></dd>';
    if (me) props += '<dt>' + ic('ruler') + 'Distance</dt><dd>' + fmtMi(miles(me, p)) + ' away</dd>';
    var near = ALL.filter(function (q) { return q !== p && passes(q); })
      .map(function (q) { return { q: q, d: miles(p, q) }; }).sort(function (a, b) { return a.d - b.d; })
      .slice(0, 6).filter(function (o) { return o.d < 40; });
    body.innerHTML = '<div class="pd">' + iconBox(c, 'pico') + '<h1>' + esc(p.n) + '</h1>'
      + '<dl class="props">' + props + '</dl>'
      + (p.blurb ? '<p class="desc">' + esc(p.blurb) + '</p>' : '')
      + '<div class="actions"><a class="btn primary" href="' + esc(dirUrl(p)) + '" target="_blank" rel="noopener">' + ic('nav') + 'Directions</a>'
      + '<button class="btn sq' + (isSaved ? ' saved' : '') + '" data-act="save" aria-label="' + (isSaved ? 'Remove from Saved' : 'Save') + '">' + ic('heart') + '</button>'
      + '<button class="btn sq" data-act="share" aria-label="Share">' + ic('share') + '</button></div>'
      + '<div class="linkrows"><a class="linkrow" href="' + esc(webUrl(p)) + '" target="_blank" rel="noopener">' + ic('globe') + '<span>Look it up</span>' + ic('chev', 'chev') + '</a>'
      + '<a class="linkrow" href="' + esc(gmapsUrl(p)) + '" target="_blank" rel="noopener">' + ic('map') + '<span>Open in Google Maps</span>' + ic('chev', 'chev') + '</a></div>'
      + '</div>'
      + (near.length ? '<div class="sect">Nearby</div><div class="list">' + near.map(function (o) { return rowHtml(o.q, null, fmtMi(o.d)); }).join('') + '</div>' : '');
    body.scrollTop = 0;
  }

  function renderFilters() {
    head.innerHTML = '<div class="hrow"><button class="circ" data-act="back" aria-label="Back">' + ic('back') + '</button><div class="htitle"><h2>Filters</h2></div>'
      + (activeFilterCount() ? '<button class="txtbtn" data-act="reset">Reset</button>' : '') + '</div>';
    var counts = {}; ALL.forEach(function (p) { counts[p.cat] = (counts[p.cat] || 0) + 1; });
    var nSaved = Object.keys(saved).filter(function (k) { return BY_ID[k]; }).length;
    var h = '<div class="sect">Show</div>'
      + '<button class="opt' + (!savedOnly ? ' on' : '') + '" data-saved="0"><span class="chk rad">' + ic('check') + '</span><span class="lbl">Everything</span><span class="n">' + fmtN(ALL.length) + '</span></button>'
      + '<button class="opt' + (savedOnly ? ' on' : '') + '" data-saved="1"><span class="chk rad">' + ic('check') + '</span><span class="lbl">Saved only</span><span class="n">' + fmtN(nSaved) + '</span></button>';
    h += '<div class="sect">Categories</div>' + LIST_ORDER.map(function (c) {
      return '<button class="opt' + (catOn[c.key] ? ' on' : '') + '" data-cat="' + esc(c.key) + '"><span class="chk">' + ic('check') + '</span>' + iconBox(c)
        + '<span class="lbl">' + esc(c.key) + '</span><span class="n">' + fmtN(counts[c.key] || 0) + '</span></button>';
    }).join('');
    h += '<div class="sect">Region</div>'
      + '<button class="opt' + (!region ? ' on' : '') + '" data-region=""><span class="chk rad">' + ic('check') + '</span><span class="lbl">Everywhere</span></button>'
      + REGIONS.map(function (r) {
        return '<button class="opt' + (region === r.name ? ' on' : '') + '" data-region="' + esc(r.name) + '"><span class="chk rad">' + ic('check') + '</span><span class="lbl">' + esc(r.name) + '</span><span class="n">' + r.n + '</span></button>';
      }).join('');
    var y = body.scrollTop; body.innerHTML = h; body.scrollTop = y;
  }

  function renderMenu() {
    head.innerHTML = '<div class="hrow"><button class="circ" data-act="back" aria-label="Back">' + ic('back') + '</button><div class="htitle"></div></div>';
    var gold = ALL.filter(function (p) { return p.k === 'gold'; }).length;
    var sav = ALL.filter(function (p) { return saved[p.id]; }).sort(function (a, b) { return saved[b.id] - saved[a.id]; });
    var h = '<div class="page-head"><img src="icons/icon-192.png" alt=""><h1>CALIDEX</h1><p>' + fmtN(gold) + ' California places worth pulling over for, plus every National Park and Monument.</p></div>';
    h += '<div class="sect">Saved</div>' + (sav.length ? listHtml(sav, me) : '<p style="margin:0 16px;color:var(--muted)">Tap the heart on any place and it lands here.</p>');
    h += '<div class="sect">Appearance</div><div class="seg">'
      + [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']].map(function (o) { return '<button class="' + (themePref === o[0] ? 'on' : '') + '" data-tp="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>';
    h += '<div class="sect">Backup</div><div class="btnrow"><button class="btn" data-act="export">Export saved</button><button class="btn" data-act="import">Import</button></div>';
    h += '<p class="fine">Saved places live on this device. Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors, tiles by <a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a>.</p>';
    body.innerHTML = h;
  }

  function areaRow(a, meta, label) {
    return '<button class="row two" data-area="' + a.id + '"><span class="ico" style="--c:' + (a.k === 'fun' ? 'var(--blue)' : 'var(--muted)') + '">' + ic(areaIcon(a)) + '</span>'
      + '<span class="rtxt"><b>' + esc(label || (a.k === 'air' ? a.code + ' · ' + a.full.replace(/ (International )?Airport.*$/, '') : a.name)) + '</b><small>' + esc(a.d) + '</small></span>'
      + '<span class="rmeta">' + esc(meta == null ? '' : meta) + '</span></button>';
  }
  function renderAreas() {
    head.innerHTML = '<div class="hrow"><button class="circ" data-act="back" aria-label="Back">' + ic('back') + '</button><div class="htitle"><h2>Getting around</h2><p>Southern California, the short version</p></div></div>';
    var h = '<p class="intro">SoCal is huge, and LA alone is 88 cities. These are the parts worth knowing. Tap one to see it on the map and what’s there.</p>'
      + '<button class="opt' + (areasOn ? ' on' : '') + '" data-act="areastoggle"><span class="chk">' + ic('check') + '</span><span class="lbl">Show area names, airports and landmarks on the map</span></button>';
    var lone = [];
    AREAS.filter(function (a) { return a.t === 1; }).forEach(function (t1) {
      var kids = childrenOf(t1);
      if (!kids.length) { lone.push(t1); return; }
      h += '<div class="sect">' + esc(t1.name) + '</div><div class="list">' + areaRow(t1, null, 'All of ' + t1.name)
        + kids.map(function (a) { return areaRow(a); }).join('') + '</div>';
    });
    if (lone.length) h += '<div class="sect">Farther out</div><div class="list">' + lone.map(function (a) { return areaRow(a); }).join('') + '</div>';
    h += '<div class="sect">Airports</div><div class="list">' + ANCHORS.filter(function (a) { return a.k === 'air'; }).map(function (a) { return areaRow(a); }).join('') + '</div>';
    h += '<div class="sect">Landmarks to steer by</div><div class="list">' + ANCHORS.filter(function (a) { return a.k === 'fun'; }).map(function (a) { return areaRow(a); }).join('') + '</div>';
    var y = body.scrollTop; body.innerHTML = h; body.scrollTop = y;
  }
  function renderArea(id) {
    var a = AREA_BY_ID[id]; if (!a) { pop(); return; }
    head.innerHTML = '<div class="hrow"><button class="circ" data-act="back" aria-label="Back">' + ic('back') + '</button><div class="htitle"></div>'
      + '<button class="circ" data-act="home" aria-label="Close">' + ic('x') + '</button></div>';
    var props = '<dt>' + ic('tagi') + 'Kind</dt><dd><span class="tag"' + (a.k === 'fun' ? ' style="--c:var(--blue)"' : '') + '>' + ic(areaIcon(a)) + areaKind(a) + '</span></dd>';
    var parent = a.p ? AREA_BY_ID[a.p] : a.k ? areaAt(a) : null;
    if (parent) props += '<dt>' + ic('compass') + (a.k ? 'Area' : 'Part of') + '</dt><dd><button class="alink" data-area="' + parent.id + '">' + esc(parent.name) + '</button></dd>';
    if (a.k === 'air') props += '<dt>' + ic('globe') + 'Name</dt><dd>' + esc(a.full) + '</dd>';
    var air = a.k !== 'air' ? nearestAirport(a) : null;
    if (air && air.d < 70) props += '<dt>' + ic('plane') + 'Airport</dt><dd><button class="alink" data-area="' + air.a.id + '">' + esc(air.a.code) + '<span> · ' + fmtMi(air.d) + (a.k ? '' : ' from the middle') + '</span></button></dd>';
    if (me) props += '<dt>' + ic('ruler') + 'Distance</dt><dd>' + fmtMi(miles(me, a)) + ' away</dd>';
    var h = '<div class="pd"><span class="ico pico" style="--c:' + (a.k === 'fun' ? 'var(--blue)' : 'var(--muted)') + '">' + ic(areaIcon(a)) + '</span><h1>' + esc(a.k === 'air' ? a.code : a.name) + '</h1>'
      + '<dl class="props">' + props + '</dl><p class="desc">' + esc(a.d) + '</p>';
    if (a.k) {
      h += '<div class="actions"><a class="btn primary" href="' + esc('https://maps.apple.com/?daddr=' + encodeURIComponent(a.full + ', CA') + '&dirflg=d') + '" target="_blank" rel="noopener">' + ic('nav') + 'Directions</a></div>'
        + '<div class="linkrows"><a class="linkrow" href="' + esc('https://www.google.com/search?q=' + encodeURIComponent(a.full)) + '" target="_blank" rel="noopener">' + ic('globe') + '<span>Look it up</span>' + ic('chev', 'chev') + '</a></div>';
    }
    h += '</div>';
    var kids = childrenOf(a);
    if (kids.length) h += '<div class="sect">Neighborhoods</div><div class="list">' + kids.map(function (k) { return areaRow(k); }).join('') + '</div>';
    if (a.t === 1) {
      var inside = ANCHORS.filter(function (x) { var w = areaAt(x, true); return w && w.id === a.id; });
      if (inside.length) h += '<div class="sect">Airports and landmarks</div><div class="list">' + inside.map(function (x) { return areaRow(x); }).join('') + '</div>';
    }
    var near = placesNear(a);
    h += '<div class="sect">' + (near.length ? plural(near.length, 'CALIDEX place') + (a.k ? ' nearby' : ' here') : 'No CALIDEX places here yet') + '</div>';
    if (near.length) {
      h += '<div class="list">' + near.slice(0, listLimit).map(function (o) { return rowHtml(o.p, null, fmtMi(o.d)); }).join('') + '</div>';
      if (near.length > listLimit) h += '<button class="more" data-more>Show more</button>';
    }
    body.innerHTML = h;
  }

  function renderChips() {
    var allOn = CATS.every(function (c) { return catOn[c.key]; });
    var h = '<button class="chip glass all' + (allOn ? ' on' : '') + '" data-chip="">All</button>'
      + CHIP_ORDER.map(function (c) {
        return '<button class="chip glass' + (!allOn && catOn[c.key] ? ' on' : '') + '" data-chip="' + esc(c.key) + '" style="--c:' + colOf(c.key) + '">' + ic(c.icon) + esc(c.short) + '</button>';
      }).join('');
    var el = $('chips'), x = el.scrollLeft; el.innerHTML = h; el.scrollLeft = x;
  }

  /* ---------------- search bar ---------------- */
  function openSearch() {
    top.classList.add('open');
    qEl.focus();
    if (cur().v !== 'search') { stack = [{ v: 'explore' }, { v: 'search' }]; selectedId = null; refreshSel(); setHash(''); }
    listLimit = 60; render(); setSheet('full');
  }
  function closeSearch() {
    qEl.value = ''; query = ''; $('qClear').hidden = true; qEl.blur();
    top.classList.remove('open'); goHome();
  }
  function onQuery() {
    query = qEl.value.trim();
    $('qClear').hidden = !qEl.value;
    if (cur().v !== 'search') { stack = [{ v: 'explore' }, { v: 'search' }]; selectedId = null; refreshSel(); }
    listLimit = 60; render();
    if (sheetState !== 'full') setSheet('full');
  }
  var qT;
  $('qOpen').innerHTML = ic('search');
  $('qOpen').addEventListener('click', function () { if (top.classList.contains('open')) qEl.focus(); else openSearch(); });
  qEl.addEventListener('focus', function () { if (!top.classList.contains('open')) openSearch(); });
  qEl.addEventListener('input', function () { clearTimeout(qT); qT = setTimeout(onQuery, 90); });
  qEl.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { var r = searchList(query); if (r.items.length === 1) openPlace(r.items[0].id); else qEl.blur(); }
    if (e.key === 'Escape') closeSearch();
  });
  qEl.addEventListener('blur', function () { setTimeout(function () { if (cur().v !== 'search') top.classList.remove('open'); }, 0); });
  $('qClear').innerHTML = ic('x');
  $('qClear').addEventListener('mousedown', function (e) { e.preventDefault(); });
  $('qClear').addEventListener('click', function () { qEl.value = ''; onQuery(); qEl.focus(); });
  $('qCancel').addEventListener('mousedown', function (e) { e.preventDefault(); });
  $('qCancel').addEventListener('click', closeSearch);

  /* ---------------- actions ---------------- */
  function openPlace(id, opts) {
    var p = BY_ID[id]; if (!p) return;
    opts = opts || {};
    selectedId = id; refreshSel();
    if (cur().v === 'place') stack[stack.length - 1] = { v: 'place', id: id }; else stack.push({ v: 'place', id: id });
    var rec = load('cx-recent', []).filter(function (x) { return x !== id; }); rec.unshift(id); save('cx-recent', rec.slice(0, 6));
    setHash('p=' + id);
    qEl.blur();
    render();
    setSheet('half');
    if (opts.fly !== false) flyTo(p, opts.zoom);
    else {
      var pt = map.project([p.lng, p.lat]), visTop = window.innerHeight - visibleSheet();
      if (!isWide() && pt.y > visTop - 40) map.easeTo({ center: [p.lng, p.lat], padding: mapPad(), duration: 450 });
    }
  }

  function openArea(id, opts) {
    var a = AREA_BY_ID[id]; if (!a) return;
    opts = opts || {};
    selectedId = null; refreshSel();
    if (cur().v === 'area') stack[stack.length - 1] = { v: 'area', id: id }; else stack.push({ v: 'area', id: id });
    setHash('a=' + id);
    qEl.blur(); top.classList.remove('open');
    listLimit = 60; render(); body.scrollTop = 0;
    setSheet('half');
    if (opts.fly === false) return;
    if (a.k) { map.flyTo({ center: [a.lng, a.lat], zoom: a.k === 'air' ? 12 : 12.6, padding: mapPad(), duration: 900, essential: true }); return; }
    var dLat = a.r / 69, dLng = a.r / (69 * Math.cos(a.lat * Math.PI / 180));
    map.fitBounds([[a.lng - dLng, a.lat - dLat], [a.lng + dLng, a.lat + dLat]], { padding: mapPad(), duration: 900, maxZoom: 14 });
  }

  function toggleCatChip(key) {
    var allOn = CATS.every(function (c) { return catOn[c.key]; });
    if (!key) CATS.forEach(function (c) { catOn[c.key] = true; });
    else if (allOn) CATS.forEach(function (c) { catOn[c.key] = c.key === key; });
    else {
      catOn[key] = !catOn[key];
      if (!CATS.some(function (c) { return catOn[c.key]; })) CATS.forEach(function (c) { catOn[c.key] = true; });
    }
    refreshData(); render();
  }

  function surprise() {
    var pool = filtered();
    if (map) { var b = map.getBounds(), inV = pool.filter(function (p) { return b.contains([p.lng, p.lat]); }); if (inV.length > 3) pool = inV; }
    if (!pool.length) { toast('Nothing matches your filters'); return; }
    var p = pool[Math.floor(Math.random() * pool.length)];
    stack = [{ v: 'explore' }];
    openPlace(p.id, { zoom: 14 });
  }

  function doShare(p) {
    var url = location.origin + location.pathname + '#p=' + p.id, text = p.n + (p.d ? ' — ' + p.d : '');
    if (navigator.share) navigator.share({ title: p.n, text: text, url: url }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(text + '\n' + url).then(function () { toast('Link copied'); });
  }
  function doExport() {
    var data = JSON.stringify({ app: 'CALIDEX', exported: new Date().toISOString(), saved: saved }, null, 1);
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' })); a.download = 'calidex-saved.json';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function doImport() {
    var inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'application/json,.json';
    inp.onchange = function () {
      var f = inp.files[0]; if (!f) return;
      f.text().then(function (t) {
        var d = JSON.parse(t); if (!d || typeof d.saved !== 'object') throw new Error('bad');
        Object.assign(saved, d.saved); save('cx-saved', saved); refreshData(); render(); toast('Saved places restored');
      }).catch(function () { toast('That file isn’t a CALIDEX backup'); });
    };
    inp.click();
  }

  document.addEventListener('click', function (e) {
    var el;
    if ((el = e.target.closest('[data-id]'))) { openPlace(el.getAttribute('data-id')); return; }
    if ((el = e.target.closest('[data-area]'))) { openArea(el.getAttribute('data-area')); return; }
    if ((el = e.target.closest('[data-chip]'))) { toggleCatChip(el.getAttribute('data-chip')); return; }
    if ((el = e.target.closest('[data-more]'))) { listLimit += 100; render(); return; }
    if ((el = e.target.closest('[data-q]'))) { qEl.value = el.getAttribute('data-q'); onQuery(); return; }
    if ((el = e.target.closest('[data-saved]'))) { savedOnly = el.getAttribute('data-saved') === '1'; refreshData(); render(); return; }
    if ((el = e.target.closest('[data-cat]'))) {
      var k = el.getAttribute('data-cat'); catOn[k] = !catOn[k];
      if (!CATS.some(function (c) { return catOn[c.key]; })) catOn[k] = true;
      refreshData(); render(); return;
    }
    if ((el = e.target.closest('[data-region]'))) {
      region = el.getAttribute('data-region'); refreshData(); render();
      var pts = region ? ALL.filter(function (p) { return p.r === region; }) : [];
      if (pts.length) {
        var b = new maplibregl.LngLatBounds([pts[0].lng, pts[0].lat], [pts[0].lng, pts[0].lat]);
        pts.forEach(function (p) { b.extend([p.lng, p.lat]); });
        map.fitBounds(b, { padding: mapPad(), maxZoom: 13, duration: 900 });
      }
      return;
    }
    if ((el = e.target.closest('[data-tp]'))) {
      themePref = el.getAttribute('data-tp');
      try { localStorage.setItem('cx-theme', themePref); } catch (er) {}
      applyTheme(); render(); return;
    }
    if (!(el = e.target.closest('[data-act]'))) return;
    var act = el.getAttribute('data-act'), p = cur().id && BY_ID[cur().id];
    switch (act) {
      case 'back': pop(); break;
      case 'home': goHome(); break;
      case 'filters': push({ v: 'filters' }, 'full'); break;
      case 'menu': push({ v: 'menu' }, 'full'); break;
      case 'areas':
        push({ v: 'areas' }, 'half');
        map.fitBounds([[-118.52, 33.76], [-117.9, 34.2]], { padding: mapPad(), duration: 900 });
        break;
      case 'areastoggle': areasOn = !areasOn; save('cx-areas', areasOn); applyAreas(); render(); break;
      case 'reset': CATS.forEach(function (c) { catOn[c.key] = true; }); region = ''; savedOnly = false; refreshData(); render(); break;
      case 'save':
        if (saved[p.id]) { delete saved[p.id]; toast('Removed from Saved'); } else { saved[p.id] = Date.now(); toast('Saved'); }
        save('cx-saved', saved); refreshData(); render(); break;
      case 'share': doShare(p); break;
      case 'export': doExport(); break;
      case 'import': doImport(); break;
    }
  });

  $('locBtn').innerHTML = ic('locate');
  $('locBtn').addEventListener('click', function () {
    if (me) map.flyTo({ center: [me.lng, me.lat], zoom: Math.max(map.getZoom(), 13), padding: mapPad(), duration: 800 });
    else startLocate(true);
  });
  $('surpriseBtn').innerHTML = ic('shuffle');
  $('surpriseBtn').addEventListener('click', surprise);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.activeElement !== qEl && stack.length > 1) pop();
    if (e.key === '/' && document.activeElement !== qEl) { e.preventDefault(); openSearch(); }
  });
  window.addEventListener('resize', function () { setSheet(sheetState, true); });
  window.addEventListener('hashchange', function () {
    var m = /^#p=(.+)$/.exec(location.hash); if (m && BY_ID[m[1]] && m[1] !== selectedId) openPlace(m[1]);
    var ma = /^#a=(.+)$/.exec(location.hash); if (ma && AREA_BY_ID[ma[1]] && !(cur().v === 'area' && cur().id === ma[1])) openArea(ma[1]);
  });

  /* ---------------- boot ---------------- */
  renderChips();
  initMap();
  Promise.all([
    fetch('places.json').then(function (r) { return r.json(); }),
    fetch('national.json').then(function (r) { return r.json(); }).catch(function () { return []; })
  ]).then(function (res) {
    prep(res[0], res[1]);
    refreshData(); render(); setSheet('peek', true);
    var m = /^#p=(.+)$/.exec(location.hash);
    if (m && BY_ID[m[1]]) { var go = function () { openPlace(m[1], { zoom: 14 }); }; if (map.loaded()) go(); else map.once('load', go); }
    var ma = /^#a=(.+)$/.exec(location.hash);
    if (ma && AREA_BY_ID[ma[1]]) { var goA = function () { openArea(ma[1]); }; if (map.loaded()) goA(); else map.once('load', goA); }
    if (load('cx-loc', 0) && navigator.permissions && navigator.permissions.query) {
      navigator.permissions.query({ name: 'geolocation' }).then(function (s) { if (s.state === 'granted') startLocate(false); }).catch(function () {});
    }
  }).catch(function (e) {
    head.innerHTML = '<div class="htitle"><h2>Couldn’t load places</h2><p>' + esc(e && e.message) + '</p></div>';
  });

  // Offline support (skipped on localhost so local edits show up immediately).
  if ('serviceWorker' in navigator && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
})();
