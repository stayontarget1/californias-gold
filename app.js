/* CALIDEX — app */
(function () {
  'use strict';

  /* ---------------- icons ---------------- */
  var P = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    back: '<path d="m15 18-6-6 6-6"/>',
    locate: '<path d="M3 11 21 3l-8 18-2-8-8-2z"/>',
    shuffle: '<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
    sliders: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
    nav: '<path d="M3 11 21 3l-8 18-2-8-8-2z"/>',
    heart: '<path d="M12 20.5s-7.5-4.6-9.6-9.3C.9 7.6 3.3 4 6.9 4c2.1 0 3.6 1.1 5.1 3 1.5-1.9 3-3 5.1-3 3.6 0 6 3.6 4.5 7.2-2.1 4.7-9.6 9.3-9.6 9.3z"/>',
    share: '<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    badge: '<circle cx="12" cy="9" r="6"/><path d="M8.6 13.9 7 22l5-3 5 3-1.6-8.1"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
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

  /* ---------------- categories ---------------- */
  var CATS = [
    { key: 'Landmarks & Architecture', short: 'Landmarks', color: '#e9a920', icon: 'landmark' },
    { key: 'Restaurants', short: 'Restaurants', color: '#ff7a3d', icon: 'food' },
    { key: 'Michelin', short: 'Michelin', color: '#f0384f', icon: 'star' },
    { key: 'Bars & Lounges', short: 'Bars', color: '#a970ff', icon: 'glass' },
    { key: 'Sweets & Soda Fountains', short: 'Sweets', color: '#f465a8', icon: 'sweet' },
    { key: 'Shops', short: 'Shops', color: '#3d97ff', icon: 'bag' },
    { key: 'Motels & Neon', short: 'Motels & Neon', color: '#14c2dc', icon: 'bed' },
    { key: 'Parks & Playgrounds', short: 'Parks', color: '#3fbf63', icon: 'tree' },
    { key: 'National Parks', short: 'National Parks', color: '#0f9e8a', icon: 'mountain' },
    { key: 'National Monuments', short: 'Monuments', color: '#8d8a84', icon: 'monument' }
  ];
  var CAT = {}; CATS.forEach(function (c) { CAT[c.key] = c; });
  function catOf(key) { return CAT[key] || { key: key, short: key, color: '#999', icon: 'pin' }; }

  /* ---------------- storage ---------------- */
  function load(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var visited = load('cx-visited', {});   // id -> timestamp
  var saved = load('cx-saved', {});       // id -> timestamp
  var themePref = load('cx-themepref', null) || (function () { try { return localStorage.getItem('cx-theme') || 'auto'; } catch (e) { return 'auto'; } })();

  /* ---------------- state ---------------- */
  var ALL = [], BY_ID = {}, REGIONS = [];
  var catOn = {}; CATS.forEach(function (c) { catOn[c.key] = true; });
  var region = '';            // '' = all
  var show = 'all';           // all | saved | visited | unvisited
  var query = '';
  var me = null;              // {lng, lat}
  var watchId = null;
  var selectedId = null;
  var stack = [{ v: 'explore' }];
  var listLimit = 60;
  var map, styleReady = false;

  var $ = function (id) { return document.getElementById(id); };
  var sheet = $('sheet'), head = $('sheetHead'), body = $('sheetBody'), top = $('top'), fabs = $('fabs');
  var isWide = function () { return matchMedia('(min-width:900px)').matches; };

  /* ---------------- helpers ---------------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, "'"); }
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
  function dirUrl(p) { return p.u.replace('?q=', '?daddr=') + '&dirflg=d'; }
  function gmapsUrl(p) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p.n + ' ' + (p.city || '') + (p.k === 'gold' ? ' CA' : '')); }
  function webUrl(p) { return 'https://www.google.com/search?q=' + encodeURIComponent(p.n + ' ' + (p.city || '')); }
  var toastT;
  function toast(msg) { var t = $('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('show'); }, 1800); }

  /* ---------------- theme ---------------- */
  var mqDark = matchMedia('(prefers-color-scheme: dark)');
  function effTheme() { return themePref === 'dark' || (themePref === 'auto' && mqDark.matches) ? 'dark' : 'light'; }
  function applyTheme() {
    var t = effTheme();
    document.documentElement.setAttribute('data-theme', t);
    if (map && map.__theme !== t) { map.__theme = t; styleReady = false; map.setStyle(STYLE[t], { diff: false }); }
  }
  mqDark.addEventListener && mqDark.addEventListener('change', function () { if (themePref === 'auto') applyTheme(); });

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
      p.s = norm(p.n + ' ' + p.d + ' ' + (p.r || '') + ' ' + p.cat);
      p.sn = norm(p.n);
    });
    var rc = {};
    gold.forEach(function (p) { if (p.r) rc[p.r] = (rc[p.r] || 0) + 1; });
    REGIONS = Object.keys(rc).sort().map(function (r) { return { name: r, n: rc[r] }; });
    $('q').placeholder = 'Search ' + fmtN(ALL.length) + ' places';
  }

  function passes(p) {
    if (!catOn[p.cat]) return false;
    if (region && p.k === 'gold' && p.r !== region) return false;
    if (region && p.k !== 'gold') return false;
    if (show === 'saved' && !saved[p.id]) return false;
    if (show === 'visited' && !visited[p.id]) return false;
    if (show === 'unvisited' && visited[p.id]) return false;
    return true;
  }
  function filtered() { return ALL.filter(passes); }
  function activeFilterCount() {
    var off = CATS.filter(function (c) { return !catOn[c.key]; }).length;
    return (off ? 1 : 0) + (region ? 1 : 0) + (show !== 'all' ? 1 : 0);
  }

  function geojson(list) {
    return {
      type: 'FeatureCollection',
      features: list.map(function (p) {
        return {
          type: 'Feature',
          geometry: { type: 'Point', coordinates: [p.lng, p.lat] },
          properties: { id: p.id, n: p.n, col: catOf(p.cat).color, v: visited[p.id] ? 1 : 0 }
        };
      })
    };
  }

  /* ---------------- map ---------------- */
  var STYLE = {
    dark: 'https://tiles.openfreemap.org/styles/dark',
    light: 'https://tiles.openfreemap.org/styles/positron'
  };
  var CA_BOUNDS = [[-124.45, 32.5], [-114.1, 42.05]];

  function setPaint(id, prop, val) { try { if (map.getLayer(id)) map.setPaintProperty(id, prop, val); } catch (e) {} }
  function tintBasemap(t) {
    if (t === 'dark') {
      setPaint('background', 'background-color', '#0d1015');
      setPaint('water', 'fill-color', '#0b1824');
      setPaint('landuse_park', 'fill-color', '#121a16');
      setPaint('landcover_wood', 'fill-color', '#111814');
      setPaint('landuse_residential', 'fill-color', '#12151b');
      setPaint('building', 'fill-color', '#151922');
      setPaint('building', 'fill-outline-color', '#1c212b');
      setPaint('boundary_state', 'line-color', '#3a3f48');
      setPaint('ne2_shaded', 'raster-opacity', 0.35);
      setPaint('highway_path', 'line-color', '#222833');
      setPaint('highway_minor', 'line-color', '#1e232c');
      setPaint('highway_major_casing', 'line-color', '#1b1f27');
      setPaint('highway_major_inner', 'line-color', '#2a303b');
      setPaint('highway_major_subtle', 'line-color', '#252b35');
      setPaint('highway_motorway_casing', 'line-color', '#1f242d');
      setPaint('highway_motorway_inner', 'line-color', '#363e4b');
      setPaint('highway_motorway_subtle', 'line-color', '#2c333e');
    } else {
      setPaint('water', 'fill-color', '#b9d3e1');
      setPaint('background', 'background-color', '#f3f2ee');
    }
    ['road_oneway', 'road_oneway_opposite'].forEach(function (id) { try { if (map.getLayer(id)) map.setLayoutProperty(id, 'visibility', 'none'); } catch (e) {} });
  }

  function addLayers() {
    var t = effTheme(), dark = t === 'dark';
    tintBasemap(t);
    map.addSource('places', { type: 'geojson', data: geojson(filtered()), cluster: true, clusterMaxZoom: 11, clusterRadius: 32, promoteId: 'id' });
    map.addSource('me', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
    map.addSource('sel', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });

    map.addLayer({
      id: 'clusters', type: 'circle', source: 'places', filter: ['has', 'point_count'],
      paint: {
        'circle-color': dark ? '#1a1f28' : '#ffffff',
        'circle-radius': ['step', ['get', 'point_count'], 14, 10, 17, 50, 21, 150, 26],
        'circle-stroke-width': 2,
        'circle-stroke-color': dark ? 'rgba(245,192,74,.75)' : 'rgba(196,138,18,.85)',
        'circle-opacity': 0.96
      }
    });
    map.addLayer({
      id: 'cluster-count', type: 'symbol', source: 'places', filter: ['has', 'point_count'],
      layout: { 'text-field': ['get', 'point_count_abbreviated'], 'text-font': ['Noto Sans Bold'], 'text-size': 12.5, 'text-allow-overlap': true },
      paint: { 'text-color': dark ? '#f5c04a' : '#6b4a06' }
    });
    map.addLayer({
      id: 'sel-halo', type: 'circle', source: 'sel',
      paint: { 'circle-radius': 18, 'circle-color': ['get', 'col'], 'circle-opacity': 0.22, 'circle-stroke-width': 0 }
    });
    map.addLayer({
      id: 'dots', type: 'circle', source: 'places', filter: ['!', ['has', 'point_count']],
      paint: {
        'circle-color': ['get', 'col'],
        'circle-radius': ['interpolate', ['linear'], ['zoom'], 5, 4.5, 10, 6, 14, 8, 17, 10],
        'circle-stroke-width': ['case', ['==', ['get', 'v'], 1], 2.6, 1.6],
        'circle-stroke-color': ['case', ['==', ['get', 'v'], 1], dark ? '#f5c04a' : '#c48a12', dark ? '#0d1015' : '#ffffff']
      }
    });
    map.addLayer({
      id: 'sel-dot', type: 'circle', source: 'sel',
      paint: { 'circle-radius': 10, 'circle-color': ['get', 'col'], 'circle-stroke-width': 3, 'circle-stroke-color': '#ffffff' }
    });
    map.addLayer({
      id: 'labels', type: 'symbol', source: 'places', minzoom: 12.5, filter: ['!', ['has', 'point_count']],
      layout: {
        'text-field': ['get', 'n'], 'text-font': ['Noto Sans Regular'], 'text-size': 12, 'text-offset': [0, 1.15],
        'text-anchor': 'top', 'text-max-width': 9, 'text-optional': true, 'text-padding': 4
      },
      paint: { 'text-color': dark ? '#e9e5dc' : '#2a2d33', 'text-halo-color': dark ? 'rgba(13,16,21,.9)' : 'rgba(255,255,255,.95)', 'text-halo-width': 1.4 }
    });
    map.addLayer({ id: 'me-halo', type: 'circle', source: 'me', paint: { 'circle-radius': 16, 'circle-color': '#2f80ed', 'circle-opacity': 0.18 } });
    map.addLayer({ id: 'me-dot', type: 'circle', source: 'me', paint: { 'circle-radius': 7, 'circle-color': '#2f80ed', 'circle-stroke-width': 3, 'circle-stroke-color': '#ffffff' } });
    styleReady = true;
    refreshMe(); refreshSel();
  }

  function refreshData() {
    if (!styleReady) return;
    var s = map.getSource('places'); if (s) s.setData(geojson(filtered()));
  }
  function refreshMe() {
    if (!styleReady) return;
    var s = map.getSource('me'); if (!s) return;
    s.setData({ type: 'FeatureCollection', features: me ? [{ type: 'Feature', geometry: { type: 'Point', coordinates: [me.lng, me.lat] }, properties: {} }] : [] });
  }
  function refreshSel() {
    if (!styleReady) return;
    var s = map.getSource('sel'); if (!s) return;
    var p = selectedId && BY_ID[selectedId];
    s.setData({ type: 'FeatureCollection', features: p ? [{ type: 'Feature', geometry: { type: 'Point', coordinates: [p.lng, p.lat] }, properties: { col: catOf(p.cat).color } }] : [] });
  }

  // pulse the selected halo
  (function pulse() {
    if (styleReady && selectedId && map.getLayer('sel-halo')) {
      var t = (performance.now() % 1600) / 1600;
      map.setPaintProperty('sel-halo', 'circle-radius', 12 + t * 16);
      map.setPaintProperty('sel-halo', 'circle-opacity', 0.35 * (1 - t));
    }
    requestAnimationFrame(pulse);
  })();

  function initMap() {
    var t = effTheme();
    var last = load('cx-view', null);
    map = new maplibregl.Map({
      container: 'map', style: STYLE[t],
      bounds: last ? undefined : CA_BOUNDS,
      center: last ? last.c : undefined, zoom: last ? last.z : undefined,
      fitBoundsOptions: { padding: { top: 140, bottom: 140, left: 20, right: 20 } },
      attributionControl: false, dragRotate: false, pitchWithRotate: false, touchPitch: false,
      maxZoom: 18.5, minZoom: 2
    });
    map.__theme = t;
    map.touchZoomRotate.disableRotation();
    map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right');
    map.on('style.load', function () { styleReady = false; addLayers(); });
    map.on('load', function () {
      var at = document.querySelector('.maplibregl-ctrl-attrib'); if (at) at.classList.remove('maplibregl-compact-show');
      var b = $('boot'); b.classList.add('gone'); setTimeout(function () { b.remove(); }, 400); });
    map.on('moveend', function () {
      var c = map.getCenter(); save('cx-view', { c: [+c.lng.toFixed(5), +c.lat.toFixed(5)], z: +map.getZoom().toFixed(2) });
      var v = stack[stack.length - 1].v;
      if (v === 'explore') renderSoon();
    });
    map.on('click', onMapClick);
    map.on('mousemove', function (e) {
      var f = map.queryRenderedFeatures(e.point, { layers: styleReady ? ['dots', 'clusters'] : [] });
      map.getCanvas().style.cursor = f.length ? 'pointer' : '';
    });
    // If the network is down, still drop the boot screen.
    setTimeout(function () { var b = $('boot'); if (b) { b.classList.add('gone'); setTimeout(function () { b.remove(); }, 400); } }, 6000);
  }

  function onMapClick(e) {
    if (!styleReady) return;
    var r = matchMedia('(pointer:coarse)').matches ? 16 : 8;
    var box = [[e.point.x - r, e.point.y - r], [e.point.x + r, e.point.y + r]];
    var feats = map.queryRenderedFeatures(box, { layers: ['dots', 'clusters'] });
    if (!feats.length) {
      if (stack[stack.length - 1].v === 'place') { goHome(); }
      else if (sheetState === 'full' || sheetState === 'half') setSheet('peek');
      return;
    }
    var best = null, bd = Infinity;
    feats.forEach(function (f) {
      var pt = map.project(f.geometry.coordinates), dx = pt.x - e.point.x, dy = pt.y - e.point.y, d = dx * dx + dy * dy;
      if (d < bd) { bd = d; best = f; }
    });
    if (best.properties.cluster_id != null) {
      var src = map.getSource('places');
      Promise.resolve(src.getClusterExpansionZoom(best.properties.cluster_id)).then(function (z) {
        map.easeTo({ center: best.geometry.coordinates, zoom: Math.min(z + 0.3, 16), duration: 450, padding: mapPad() });
      });
    } else {
      openPlace(best.properties.id, { fly: false });
    }
  }

  function mapPad() {
    if (isWide()) return { top: 40, bottom: 40, left: 420, right: 40 };
    var topH = top.getBoundingClientRect().bottom;
    return { top: topH + 10, bottom: visibleSheet() + 10, left: 20, right: 20 };
  }
  function flyTo(p, zoom) {
    map.flyTo({ center: [p.lng, p.lat], zoom: Math.max(map.getZoom(), zoom || 14), padding: mapPad(), duration: 900, essential: true });
  }

  /* ---------------- location ---------------- */
  function startLocate(fly) {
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
        render();
      }
    }, function (err) {
      if (fly) toast(err && err.code === 1 ? 'Location permission is off' : 'Couldn’t find your location');
    }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 });
  }

  /* ---------------- sheet ---------------- */
  var sheetState = 'peek';
  var H = 0, detents = {};
  function measure() {
    var vh = window.innerHeight;
    var topB = top.getBoundingClientRect().bottom;
    H = vh - topB - 4;
    sheet.style.height = isWide() ? '' : H + 'px';
    var safeB = Math.max(0, (parseFloat(getComputedStyle(body).paddingBottom) || 16) - 16);
    var peekH = Math.max(90, Math.min(22 + head.offsetHeight + 6 + safeB, 180));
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
    if (noAnim) { sheet.offsetHeight; sheet.classList.remove('dragging'); }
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

  // touch dragging
  (function () {
    var st = null;
    function curY() { var m = /translateY\(([-\d.]+)px\)/.exec(sheet.style.transform); return m ? parseFloat(m[1]) : detents[sheetState]; }
    sheet.addEventListener('touchstart', function (e) {
      if (isWide() || e.touches.length > 1) return;
      var t = e.touches[0];
      st = { y: t.clientY, t: Date.now(), y0: curY(), inBody: body.contains(e.target), sTop: body.scrollTop, decided: false, drag: false, last: t.clientY, lastT: Date.now(), v: 0 };
    }, { passive: true });
    sheet.addEventListener('touchmove', function (e) {
      if (!st) return;
      var t = e.touches[0], dy = t.clientY - st.y;
      if (!st.decided) {
        if (Math.abs(dy) < 6) return;
        st.decided = true;
        st.drag = !(st.inBody && sheetState === 'full' && (st.sTop > 0 || dy < 0));
        if (st.drag) sheet.classList.add('dragging');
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
    // mouse: click the grabber to cycle
    sheet.querySelector('.grab').addEventListener('click', function () {
      setSheet(sheetState === 'peek' ? 'half' : sheetState === 'half' ? 'full' : 'peek');
    });
    head.addEventListener('click', function (e) {
      if (!isWide() && sheetState === 'peek' && !e.target.closest('button,a,input')) setSheet('half');
    });
  })();

  /* ---------------- views ---------------- */
  function cur() { return stack[stack.length - 1]; }
  function push(v, state) { stack.push(v); listLimit = 60; render(); setSheet(state || (sheetState === 'peek' ? 'half' : sheetState)); }
  function pop() {
    if (stack.length > 1) stack.pop();
    var v = cur();
    if (v.v !== 'place') { selectedId = null; refreshSel(); setHash(''); }
    else { selectedId = v.id; refreshSel(); }
    listLimit = 60; render(); setSheet(v.v === 'explore' ? 'half' : sheetState);
  }
  function goHome() {
    stack = [{ v: 'explore' }]; selectedId = null; refreshSel(); setHash('');
    render(); setSheet('peek');
  }
  function setHash(h) { try { history.replaceState(null, '', h ? '#' + h : location.pathname + location.search); } catch (e) {} }

  var rT;
  function renderSoon() { clearTimeout(rT); rT = setTimeout(render, 120); }

  function render() {
    var v = cur();
    if (v.v === 'explore') renderExplore();
    else if (v.v === 'search') renderSearch();
    else if (v.v === 'place') renderPlace(v.id);
    else if (v.v === 'filters') renderFilters();
    else if (v.v === 'dex') renderDex();
    else if (v.v === 'list') renderList(v);
    renderChips(); renderDexBtn();
    if (!isWide()) { measure(); sheet.style.transform = 'translateY(' + detents[sheetState] + 'px)'; placeFabs(); }
  }

  function refPoint() {
    if (me) return { pt: me, label: 'from you' };
    var c = map ? map.getCenter() : { lng: -118.25, lat: 34.05 };
    return { pt: { lng: c.lng, lat: c.lat }, label: '' };
  }

  function rowHtml(p, ref) {
    var c = catOf(p.cat);
    var sub = p.k === 'gold' ? [p.city || p.r, c.short].filter(Boolean).join(' · ') : c.short;
    var d = ref ? fmtMi(miles(ref, p)) : '';
    return '<button class="row" data-id="' + p.id + '">'
      + '<span class="ico" style="--c:' + c.color + '">' + ic(c.icon) + (visited[p.id] ? '<span class="tick">' + ic('check') + '</span>' : '') + '</span>'
      + '<span class="rtxt"><b>' + esc(p.n) + '</b><small>' + esc(sub) + '</small></span>'
      + '<span class="rmeta">' + (saved[p.id] ? ic('heart', 'heart') : '') + esc(d) + '</span>'
      + '</button>';
  }
  function listHtml(items, ref, total) {
    if (!items.length) return '';
    var h = '<div class="list">' + items.slice(0, listLimit).map(function (p) { return rowHtml(p, ref); }).join('') + '</div>';
    if ((total || items.length) > listLimit) h += '<button class="more" data-more>Show more</button>';
    return h;
  }

  function filterPill() {
    var n = activeFilterCount();
    return '<button class="pill" data-act="filters">' + ic('sliders') + 'Filters' + (n ? '<span class="badge">' + n + '</span>' : '') + '</button>';
  }

  function renderExplore() {
    var list = filtered();
    var inView = list;
    if (map) {
      var b = map.getBounds();
      inView = list.filter(function (p) { return b.contains([p.lng, p.lat]); });
    }
    var ref = refPoint();
    inView.forEach(function (p) { p._d = miles(ref.pt, p); });
    inView.sort(function (a, b) { return a._d - b._d; });
    var title = region || (me && inView.length && inView[0]._d < 30 ? 'Near you' : 'In this area');
    var sub = inView.length ? fmtN(inView.length) + (inView.length === 1 ? ' place' : ' places') + (me ? ' · closest first' : ' on the map') : 'Nothing here yet';
    head.innerHTML = '<div class="hrow"><div class="htitle"><h2>' + esc(title) + '</h2><p>' + sub + '</p></div>' + filterPill() + '</div>';
    if (!inView.length) {
      body.innerHTML = '<div class="empty"><b>No places in view</b>' + (activeFilterCount() ? 'Try clearing some filters, or zoom out.' : 'Zoom out or move the map to find more.') + '</div>'
        + (activeFilterCount() ? '<div style="text-align:center"><button class="more" data-act="reset">Clear filters</button></div>' : '');
      return;
    }
    body.innerHTML = listHtml(inView, me ? me : null);
  }

  function searchList(q) {
    var toks = norm(q).trim().split(/\s+/).filter(Boolean);
    if (!toks.length) return [];
    var nq = norm(q).trim(), out = [];
    ALL.forEach(function (p) {
      for (var i = 0; i < toks.length; i++) if (p.s.indexOf(toks[i]) < 0) return;
      var sc = 0;
      if (p.sn === nq) sc = 1000;
      else if (p.sn.indexOf(nq) === 0) sc = 500;
      else if ((' ' + p.sn).indexOf(' ' + nq) >= 0) sc = 300;
      else if (p.sn.indexOf(nq) >= 0) sc = 200;
      else if (toks.every(function (t) { return p.sn.indexOf(t) >= 0; })) sc = 120;
      else if (norm(p.city).indexOf(nq) >= 0) sc = 60;
      out.push({ p: p, sc: sc });
    });
    var ref = refPoint().pt;
    out.forEach(function (o) { o.d = miles(ref, o.p); });
    out.sort(function (a, b) { return b.sc - a.sc || a.d - b.d; });
    return out.map(function (o) { return o.p; });
  }

  function renderSearch() {
    var res = searchList(query);
    head.innerHTML = '<div class="hrow"><div class="htitle"><h2>' + (query ? 'Results' : 'Search') + '</h2><p>'
      + (query ? fmtN(res.length) + ' match' + (res.length === 1 ? '' : 'es') + ' for “' + esc(query) + '”' : 'Names, towns, eras, anything') + '</p></div>'
      + '<button class="circ" data-act="cancelSearch" aria-label="Close">' + ic('x') + '</button></div>';
    if (!query) {
      var recent = load('cx-recent', []).map(function (id) { return BY_ID[id]; }).filter(Boolean);
      var ideas = ['Neon', 'Googie', 'Route 66', '1920s', 'Diner', 'Art Deco', 'Mid-century', 'Lighthouse', 'Ghost town', 'Tiki', 'Donut'];
      body.innerHTML = (recent.length ? '<div class="sect">Recently viewed</div>' + listHtml(recent, me) : '')
        + '<div class="sect">Try</div><div class="chips" style="flex-wrap:wrap;margin:0;padding:4px 8px">'
        + ideas.map(function (s) { return '<button class="chip glass" data-q="' + esc(s) + '">' + esc(s) + '</button>'; }).join('') + '</div>';
      return;
    }
    body.innerHTML = res.length ? listHtml(res, me) : '<div class="empty"><b>No matches</b>Try a town, a decade, or a kind of place.</div>';
  }

  function renderPlace(id) {
    var p = BY_ID[id]; if (!p) { pop(); return; }
    var c = catOf(p.cat);
    var dist = me ? fmtMi(miles(me, p)) + ' away' : '';
    var sub = p.k === 'gold' ? [p.city, p.r].filter(Boolean) : [c.key === 'National Parks' ? 'US National Park' : 'US National Monument'];
    if (dist) sub.push(dist);
    head.innerHTML = '<div class="hrow"><button class="circ" data-act="back" aria-label="Back">' + ic('back') + '</button><div class="htitle"></div>'
      + '<button class="circ" data-act="home" aria-label="Close">' + ic('x') + '</button></div>';
    var isSaved = !!saved[p.id], isVis = !!visited[p.id];
    var near = ALL.filter(function (q) { return q !== p && passes(q); })
      .map(function (q) { return { q: q, d: miles(p, q) }; })
      .sort(function (a, b) { return a.d - b.d; }).slice(0, 6).filter(function (o) { return o.d < 40; });
    body.innerHTML = '<div class="pd">'
      + '<span class="catpill" style="--c:' + c.color + '">' + ic(c.icon) + esc(c.key) + '</span>'
      + '<h1>' + esc(p.n) + '</h1>'
      + '<div class="sub">' + esc(sub.join(' · ')) + '</div>'
      + (p.blurb ? '<p class="desc">' + esc(p.blurb) + '</p>' : '')
      + '<div class="actions" style="grid-template-columns:1fr auto auto">'
      + '<a class="btn primary" href="' + esc(dirUrl(p)) + '" target="_blank" rel="noopener">' + ic('nav') + 'Directions</a>'
      + '<button class="btn sq' + (isSaved ? ' saved' : '') + '" data-act="save" aria-label="' + (isSaved ? 'Unsave' : 'Save') + '">' + ic('heart') + '</button>'
      + '<button class="btn sq" data-act="share" aria-label="Share">' + ic('share') + '</button>'
      + '</div>'
      + '<button class="found-bar' + (isVis ? ' on' : '') + '" data-act="visit"><span class="box">' + ic('check') + '</span><span>' + (isVis ? 'Visited' : 'Mark as visited')
      + '</span><small>' + (isVis ? new Date(visited[p.id]).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : 'Add it to your Dex') + '</small></button>'
      + '<div class="links"><a href="' + esc(webUrl(p)) + '" target="_blank" rel="noopener">' + ic('globe') + 'Look it up</a>'
      + '<a href="' + esc(gmapsUrl(p)) + '" target="_blank" rel="noopener">' + ic('ext') + 'Google Maps</a></div>'
      + '</div>'
      + (near.length ? '<div class="sect">Nearby</div><div class="list">' + near.map(function (o) {
        var r = rowHtml(o.q, null); return r.replace('<span class="rmeta">', '<span class="rmeta">' + fmtMi(o.d));
      }).join('') + '</div>' : '');
    body.scrollTop = 0;
  }

  function renderFilters() {
    head.innerHTML = '<div class="hrow"><button class="circ" data-act="back" aria-label="Back">' + ic('back') + '</button><div class="htitle"><h2>Filters</h2></div>'
      + (activeFilterCount() ? '<button class="txtbtn" data-act="reset">Reset</button>' : '') + '</div>';
    var counts = {}; ALL.forEach(function (p) { counts[p.cat] = (counts[p.cat] || 0) + 1; });
    var nSaved = Object.keys(saved).filter(function (k) { return BY_ID[k]; }).length;
    var nVis = Object.keys(visited).filter(function (k) { return BY_ID[k]; }).length;
    var shows = [['all', 'Everything', ALL.length], ['saved', 'Saved', nSaved], ['visited', 'Visited', nVis], ['unvisited', 'Not visited yet', ALL.length - nVis]];
    var h = '<div class="sect">Show</div>' + shows.map(function (s) {
      return '<button class="opt' + (show === s[0] ? ' on' : '') + '" data-show="' + s[0] + '"><span class="chk rad">' + ic('check') + '</span><span class="lbl">' + s[1] + '</span><span class="n">' + fmtN(s[2]) + '</span></button>';
    }).join('');
    h += '<div class="sect">Categories</div>' + CATS.map(function (c) {
      return '<button class="opt' + (catOn[c.key] ? ' on' : '') + '" data-cat="' + esc(c.key) + '"><span class="chk">' + ic('check') + '</span>'
        + '<span class="ico" style="--c:' + c.color + ';width:30px;height:30px;border-radius:9px">' + ic(c.icon) + '</span>'
        + '<span class="lbl">' + esc(c.key) + '</span><span class="n">' + fmtN(counts[c.key] || 0) + '</span></button>';
    }).join('');
    h += '<div class="sect">Region</div>'
      + '<button class="opt' + (!region ? ' on' : '') + '" data-region=""><span class="chk rad">' + ic('check') + '</span><span class="lbl">All of California + national</span></button>'
      + REGIONS.map(function (r) {
        return '<button class="opt' + (region === r.name ? ' on' : '') + '" data-region="' + esc(r.name) + '"><span class="chk rad">' + ic('check') + '</span><span class="lbl">' + esc(r.name) + '</span><span class="n">' + r.n + '</span></button>';
      }).join('');
    var y = body.scrollTop; body.innerHTML = h; body.scrollTop = y;
  }

  function ringSvg(frac) {
    var r = 42, C = 2 * Math.PI * r;
    return '<svg viewBox="0 0 96 96"><circle cx="48" cy="48" r="' + r + '" fill="none" stroke="var(--hover)" stroke-width="9"/>'
      + '<circle cx="48" cy="48" r="' + r + '" fill="none" stroke="var(--accent)" stroke-width="9" stroke-linecap="round" stroke-dasharray="' + (C * frac).toFixed(1) + ' ' + C.toFixed(1) + '"/></svg>';
  }
  function renderDex() {
    head.innerHTML = '<div class="hrow"><button class="circ" data-act="back" aria-label="Back">' + ic('back') + '</button><div class="htitle"><h2>Your CALIDEX</h2><p>Saved on this device</p></div></div>';
    var vis = ALL.filter(function (p) { return visited[p.id]; }), sav = ALL.filter(function (p) { return saved[p.id]; });
    var frac = ALL.length ? vis.length / ALL.length : 0;
    var pct = frac > 0 && frac < 0.01 ? '<1%' : Math.round(frac * 100) + '%';
    var h = '<div class="dexhero"><div class="ring">' + ringSvg(Math.max(frac, vis.length ? 0.012 : 0)) + '<div class="pct">' + pct + '</div></div>'
      + '<div><h3>' + fmtN(vis.length) + '<span style="color:var(--faint);font-size:18px"> / ' + fmtN(ALL.length) + '</span></h3><p>places visited</p></div></div>';
    h += '<div class="tiles"><button class="tile" data-act="listSaved">' + ic('heart') + '<b>' + sav.length + '</b><span>Saved</span></button>'
      + '<button class="tile" data-act="listVisited">' + ic('check') + '<b>' + vis.length + '</b><span>Visited</span></button></div>';
    h += '<div class="sect">By category</div>' + CATS.map(function (c) {
      var tot = 0, got = 0; ALL.forEach(function (p) { if (p.cat === c.key) { tot++; if (visited[p.id]) got++; } });
      return '<div class="catrow"><span class="ico" style="--c:' + c.color + ';width:34px;height:34px;border-radius:10px">' + ic(c.icon) + '</span>'
        + '<span class="rtxt"><b>' + esc(c.key) + '</b><span class="bar" style="--c:' + c.color + '"><i style="width:' + (tot ? (got / tot * 100) : 0).toFixed(1) + '%"></i></span></span>'
        + '<span class="cnt">' + got + ' / ' + tot + '</span></div>';
    }).join('');
    h += '<div class="sect">Appearance</div><div class="seg">'
      + [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']].map(function (o) { return '<button class="' + (themePref === o[0] ? 'on' : '') + '" data-tp="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>';
    h += '<div class="sect">Backup</div><div style="display:flex;gap:8px;padding:0 8px"><button class="pill" data-act="export">Export</button><button class="pill" data-act="import">Import</button></div>';
    h += '<p class="fine">' + fmtN(ALL.filter(function (p) { return p.k === 'gold'; }).length) + ' California places plus every US National Park and Monument. '
      + 'Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors, tiles by <a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a>.</p>';
    body.innerHTML = h;
  }

  function renderList(v) {
    var ids = v.which === 'saved' ? saved : visited;
    var items = ALL.filter(function (p) { return ids[p.id]; }).sort(function (a, b) { return ids[b.id] - ids[a.id]; });
    head.innerHTML = '<div class="hrow"><button class="circ" data-act="back" aria-label="Back">' + ic('back') + '</button><div class="htitle"><h2>' + (v.which === 'saved' ? 'Saved' : 'Visited') + '</h2><p>' + items.length + ' place' + (items.length === 1 ? '' : 's') + '</p></div></div>';
    body.innerHTML = items.length ? listHtml(items, me) : '<div class="empty"><b>Nothing yet</b>' + (v.which === 'saved' ? 'Tap the heart on any place to save it here.' : 'Open a place and tap “Mark as visited”.') + '</div>';
  }

  /* chips */
  function renderChips() {
    var allOn = CATS.every(function (c) { return catOn[c.key]; });
    var h = '<button class="chip glass all' + (allOn ? ' on' : '') + '" data-chip="">All</button>';
    h += CATS.map(function (c) {
      var on = !allOn && catOn[c.key];
      return '<button class="chip glass' + (on ? ' on' : '') + '" data-chip="' + esc(c.key) + '" style="--c:' + c.color + '"><span class="dot">' + ic(c.icon) + '</span>' + esc(c.short) + '</button>';
    }).join('');
    var el = $('chips'), x = el.scrollLeft; el.innerHTML = h; el.scrollLeft = x;
  }
  function renderDexBtn() {
    var n = Object.keys(visited).filter(function (k) { return BY_ID[k]; }).length;
    $('dexBtn').innerHTML = ic('badge') + fmtN(n);
  }

  /* ---------------- actions ---------------- */
  function openPlace(id, opts) {
    var p = BY_ID[id]; if (!p) return;
    opts = opts || {};
    selectedId = id; refreshSel();
    var v = cur();
    if (v.v === 'place') stack[stack.length - 1] = { v: 'place', id: id };
    else stack.push({ v: 'place', id: id });
    var rec = load('cx-recent', []).filter(function (x) { return x !== id; }); rec.unshift(id); save('cx-recent', rec.slice(0, 8));
    setHash('p=' + id);
    $('q').blur();
    render();
    setSheet('half');
    if (opts.fly !== false) flyTo(p, opts.zoom);
    else {
      // make sure the dot isn't hidden under the sheet
      var pt = map.project([p.lng, p.lat]), visTop = window.innerHeight - visibleSheet();
      if (!isWide() && pt.y > visTop - 40) map.easeTo({ center: [p.lng, p.lat], padding: mapPad(), duration: 450 });
    }
  }

  function toggleCatChip(key) {
    var allOn = CATS.every(function (c) { return catOn[c.key]; });
    if (!key) { CATS.forEach(function (c) { catOn[c.key] = true; }); }
    else if (allOn) { CATS.forEach(function (c) { catOn[c.key] = c.key === key; }); }
    else {
      catOn[key] = !catOn[key];
      if (!CATS.some(function (c) { return catOn[c.key]; })) CATS.forEach(function (c) { catOn[c.key] = true; });
    }
    refreshData(); render();
  }

  function surprise() {
    var pool = filtered();
    if (map) {
      var b = map.getBounds(), inV = pool.filter(function (p) { return b.contains([p.lng, p.lat]); });
      if (inV.length > 3) pool = inV;
    }
    var unv = pool.filter(function (p) { return !visited[p.id]; });
    if (unv.length) pool = unv;
    if (!pool.length) { toast('Nothing matches your filters'); return; }
    var p = pool[Math.floor(Math.random() * pool.length)];
    stack = [{ v: 'explore' }];
    openPlace(p.id, { zoom: 14 });
  }

  function doShare(p) {
    var url = location.origin + location.pathname + '#p=' + p.id;
    var text = p.n + (p.d ? ' — ' + p.d : '');
    if (navigator.share) { navigator.share({ title: p.n, text: text, url: url }).catch(function () {}); }
    else if (navigator.clipboard) { navigator.clipboard.writeText(text + '\n' + url).then(function () { toast('Link copied'); }); }
  }

  function doExport() {
    var data = JSON.stringify({ app: 'CALIDEX', exported: new Date().toISOString(), visited: visited, saved: saved }, null, 1);
    var blob = new Blob([data], { type: 'application/json' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'calidex-backup.json';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function doImport() {
    var inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'application/json,.json';
    inp.onchange = function () {
      var f = inp.files[0]; if (!f) return;
      f.text().then(function (t) {
        var d = JSON.parse(t);
        if (!d || (d.visited == null && d.saved == null)) throw new Error('bad');
        Object.assign(visited, d.visited || {}); Object.assign(saved, d.saved || {});
        save('cx-visited', visited); save('cx-saved', saved); refreshData(); render(); toast('Backup restored');
      }).catch(function () { toast('That file isn’t a CALIDEX backup'); });
    };
    inp.click();
  }

  document.addEventListener('click', function (e) {
    var el;
    if ((el = e.target.closest('[data-id]'))) { openPlace(el.getAttribute('data-id')); return; }
    if ((el = e.target.closest('[data-chip]'))) { toggleCatChip(el.getAttribute('data-chip')); return; }
    if ((el = e.target.closest('[data-more]'))) { listLimit += 100; render(); return; }
    if ((el = e.target.closest('[data-q]'))) { var qi = $('q'); qi.value = el.getAttribute('data-q'); onQuery(); return; }
    if ((el = e.target.closest('[data-show]'))) { show = el.getAttribute('data-show'); refreshData(); render(); return; }
    if ((el = e.target.closest('[data-cat]'))) {
      var k = el.getAttribute('data-cat'); catOn[k] = !catOn[k];
      if (!CATS.some(function (c) { return catOn[c.key]; })) catOn[k] = true;
      refreshData(); render(); return;
    }
    if ((el = e.target.closest('[data-region]'))) {
      region = el.getAttribute('data-region'); refreshData(); render();
      if (region) {
        var pts = ALL.filter(function (p) { return p.r === region; });
        if (pts.length) {
          var b = new maplibregl.LngLatBounds([pts[0].lng, pts[0].lat], [pts[0].lng, pts[0].lat]);
          pts.forEach(function (p) { b.extend([p.lng, p.lat]); });
          map.fitBounds(b, { padding: mapPad(), maxZoom: 13, duration: 900 });
        }
      }
      return;
    }
    if ((el = e.target.closest('[data-tp]'))) {
      themePref = el.getAttribute('data-tp'); save('cx-themepref', themePref);
      try { localStorage.setItem('cx-theme', themePref); } catch (er) {}
      applyTheme(); render(); return;
    }
    if (!(el = e.target.closest('[data-act]'))) return;
    var act = el.getAttribute('data-act'), v = cur(), p = v.id && BY_ID[v.id];
    switch (act) {
      case 'back': pop(); break;
      case 'home': goHome(); break;
      case 'filters': push({ v: 'filters' }, 'full'); break;
      case 'reset': CATS.forEach(function (c) { catOn[c.key] = true; }); region = ''; show = 'all'; refreshData(); render(); break;
      case 'cancelSearch': $('q').value = ''; query = ''; $('qClear').hidden = true; $('q').blur(); goHome(); break;
      case 'save':
        if (saved[p.id]) { delete saved[p.id]; toast('Removed from Saved'); } else { saved[p.id] = Date.now(); toast('Saved'); }
        save('cx-saved', saved); refreshData(); render(); break;
      case 'visit':
        if (visited[p.id]) delete visited[p.id]; else { visited[p.id] = Date.now(); toast('Added to your Dex · ' + Object.keys(visited).length + ' visited'); }
        save('cx-visited', visited); refreshData(); render(); break;
      case 'share': doShare(p); break;
      case 'listSaved': push({ v: 'list', which: 'saved' }); break;
      case 'listVisited': push({ v: 'list', which: 'visited' }); break;
      case 'export': doExport(); break;
      case 'import': doImport(); break;
    }
  });

  /* search box */
  var qEl = $('q'), qT;
  function onQuery() {
    query = qEl.value.trim();
    $('qClear').hidden = !qEl.value;
    if (cur().v !== 'search') { stack = [{ v: 'explore' }, { v: 'search' }]; selectedId = null; refreshSel(); }
    listLimit = 60; render();
    if (sheetState !== 'full') setSheet('full');
  }
  qEl.addEventListener('focus', function () { if (cur().v !== 'search') onQuery(); });
  qEl.addEventListener('input', function () { clearTimeout(qT); qT = setTimeout(onQuery, 90); });
  qEl.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { var r = searchList(query); if (r.length === 1) openPlace(r[0].id); else qEl.blur(); }
    if (e.key === 'Escape') { qEl.blur(); }
  });
  $('qClear').innerHTML = ic('x');
  $('qClear').addEventListener('click', function () { qEl.value = ''; onQuery(); qEl.focus(); });
  $('dexBtn').addEventListener('click', function () { stack = [{ v: 'explore' }]; selectedId = null; refreshSel(); push({ v: 'dex' }, 'full'); });
  $('locBtn').innerHTML = ic('locate');
  $('locBtn').addEventListener('click', function () {
    if (me) map.flyTo({ center: [me.lng, me.lat], zoom: Math.max(map.getZoom(), 13), padding: mapPad(), duration: 800 });
    else startLocate(true);
  });
  $('surpriseBtn').innerHTML = ic('shuffle');
  $('surpriseBtn').addEventListener('click', surprise);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.activeElement !== qEl) { if (stack.length > 1) pop(); }
    if (e.key === '/' && document.activeElement !== qEl) { e.preventDefault(); qEl.focus(); }
  });
  window.addEventListener('resize', function () { setSheet(sheetState, true); });
  window.addEventListener('hashchange', function () {
    var m = /^#p=(.+)$/.exec(location.hash); if (m && BY_ID[m[1]] && m[1] !== selectedId) openPlace(m[1]);
  });

  /* ---------------- boot ---------------- */
  renderChips();
  initMap();
  Promise.all([
    fetch('places.json').then(function (r) { return r.json(); }),
    fetch('national.json').then(function (r) { return r.json(); }).catch(function () { return []; })
  ]).then(function (res) {
    prep(res[0], res[1]);
    refreshData();
    render();
    setSheet('peek', true);
    var m = /^#p=(.+)$/.exec(location.hash);
    if (m && BY_ID[m[1]]) { var go = function () { openPlace(m[1], { zoom: 14 }); }; map.loaded() ? go() : map.once('load', go); }
    // Resume location silently if it was allowed before.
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
