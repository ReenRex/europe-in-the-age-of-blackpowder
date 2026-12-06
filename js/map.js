/* ============================================================
   Maps page: an interactive world map.
   Background: OpenFreeMap, "Liberty" style (free, no key needed), drawn with MapLibre.
   On top: present-day country shapes from data/countries.js. They are invisible
   until you point at a country. Click one to open the panel on the right,
   which lists that country's maps from data/maps.js, oldest first.
   Pointing at a map in the list outlines its area (from its "area" line,
   or a named area in data/areas.js); clicking it keeps the area shown.
   ============================================================ */

(function () {

  /* ---------- Look of the country shapes ---------- */

  var BLUE = "#0645ad";   // the site's link blue

  var hiddenStyle = { stroke: true, opacity: 0, fill: true, fillOpacity: 0 };
  var hoverStyle = { color: BLUE, weight: 2, opacity: 1, fillColor: BLUE, fillOpacity: 0.12 };
  var selectedStyle = { color: BLUE, weight: 2.5, opacity: 1, fillColor: BLUE, fillOpacity: 0.06 };

  // When zoomed right in, the simplified country shapes are too rough to draw
  // over the detailed map, so outlines are only drawn up to this zoom level.
  var OUTLINE_MAX_ZOOM = 8;


  /* ---------- The map ---------- */

  var map = L.map("map", {
    preferCanvas: true,      // draws the country shapes quickly
    minZoom: 2,
    maxZoom: 18,
    worldCopyJump: false,
    maxBounds: [[-85, -200], [85, 200]],  // stop people panning off into empty space
    maxBoundsViscosity: 1.0
  });

  // Background map. Its credit line (OpenFreeMap, OpenMapTiles, OpenStreetMap)
  // is added to the bottom corner automatically.
  L.maplibreGL({
    style: "https://tiles.openfreemap.org/styles/liberty"
  }).addTo(map);

  map.attributionControl.addAttribution(
    'Country outlines: <a href="https://www.naturalearthdata.com/">Natural Earth</a>'
  );


  /* ---------- The list of maps (data/maps.js) ---------- */

  var knownCodes = {};
  var codeByName = {};
  window.COUNTRIES.features.forEach(function (f) {
    knownCodes[f.properties.code] = true;
    codeByName[f.properties.name.toLowerCase()] = f.properties.code;
  });

  // Accepts a code ("CZE") or a country name ("Czechia"); returns the code, or null
  function toCode(value) {
    var text = String(value).trim();
    if (knownCodes[text.toUpperCase()]) return text.toUpperCase();
    return codeByName[text.toLowerCase()] || null;
  }

  // The first four-digit number in the year, used for sorting ("c. 1720" -> 1720)
  function sortYear(year) {
    var match = String(year).match(/\d{4}/);
    return match ? Number(match[0]) : null;
  }

  /* ---------- Areas: data/areas.js and the "area" line of each map ---------- */

  var namedAreas = {};
  Object.keys(window.AREAS || {}).forEach(function (name) {
    namedAreas[name.trim().toLowerCase()] = window.AREAS[name];
  });

  function isNum(x) { return typeof x === "number" && isFinite(x); }
  function isPoint(p) {
    return Array.isArray(p) && p.length === 2 && isNum(p[0]) && isNum(p[1]) &&
      Math.abs(p[0]) <= 90 && Math.abs(p[1]) <= 180;
  }

  // Turns an area into a list of shapes, each a list of [latitude, longitude] corners.
  // Returns null if the area can't be read.
  function readArea(area, allowName) {
    if (typeof area === "string") {
      if (!allowName) return null;
      var named = namedAreas[area.trim().toLowerCase()];
      return named === undefined ? null : readArea(named, false);
    }
    if (!Array.isArray(area)) return null;
    // A box: [south, west, north, east]
    if (area.length === 4 && area.every(isNum)) {
      var s = Math.min(area[0], area[2]), n = Math.max(area[0], area[2]);
      var w = Math.min(area[1], area[3]), e = Math.max(area[1], area[3]);
      if (Math.abs(s) > 90 || Math.abs(n) > 90 || Math.abs(w) > 180 || Math.abs(e) > 180) return null;
      return [[[s, w], [n, w], [n, e], [s, e]]];
    }
    // One shape: [[lat, lng], [lat, lng], ...]
    if (area.length >= 3 && area.every(isPoint)) return [area];
    // Several shapes: [ [[lat, lng], ...], [[lat, lng], ...] ]
    if (area.length && area.every(function (shape) {
      return Array.isArray(shape) && shape.length >= 3 && shape.every(isPoint);
    })) return area;
    return null;
  }


  /* ---------- The list of maps (data/maps.js) ---------- */

  var MAPS = [];
  (window.MAPS || []).forEach(function (m, i) {
    var problem = null;
    if (!m || typeof m !== "object") problem = "it isn't written as { ... }";
    else if (!m.title) problem = "it has no title";
    else if (!m.link || !/^https?:\/\//i.test(String(m.link).trim())) problem = "its link doesn't start with http:// or https://";
    else if (sortYear(m.year) === null) problem = "its year has no four-digit number";

    var codes = [];
    if (!problem) {
      var listed = Array.isArray(m.country) ? m.country : [m.country];
      listed.forEach(function (c) {
        var code = toCode(c);
        if (code) codes.push(code);
        else console.warn("data/maps.js: entry " + (i + 1) + " (" + m.title + "): unknown country " + JSON.stringify(c));
      });
      if (!codes.length) problem = "it has no recognised country";
    }

    if (problem) {
      console.warn("data/maps.js: entry " + (i + 1) + " is skipped because " + problem + ".", m);
      return;
    }

    var shapes = null;
    if (m.area !== undefined && m.area !== null && m.area !== "") {
      shapes = readArea(m.area, true);
      if (!shapes) {
        console.warn("data/maps.js: entry " + (i + 1) + " (" + m.title + "): its area " +
          (typeof m.area === "string" ? JSON.stringify(m.area) + " isn't in data/areas.js" : "couldn't be read") +
          ", so no area is shown for it.");
      }
    }

    MAPS.push({
      shapes: shapes,
      codes: codes,
      year: String(m.year).trim(),
      sortYear: sortYear(m.year),
      title: String(m.title),
      link: String(m.link).trim(),
      download: m.download && /^https?:\/\//i.test(String(m.download).trim()) ? String(m.download).trim() : "",
      scale: m.scale ? String(m.scale) : "",
      by: m.by ? String(m.by) : "",
      source: m.source ? String(m.source) : ""
    });
  });

  function mapsForCountry(code) {
    return MAPS
      .filter(function (m) { return m.codes.indexOf(code) !== -1; })
      .sort(function (a, b) { return a.sortYear - b.sortYear || a.title.localeCompare(b.title); });
  }

  function countLabel(n) { return n === 1 ? "1 map" : n + " maps"; }


  /* ---------- Country shapes: hover and click ---------- */

  var selectedLayer = null;

  function outlinesAllowed() { return map.getZoom() <= OUTLINE_MAX_ZOOM; }

  function restyle(layer) {
    if (layer === selectedLayer && outlinesAllowed()) layer.setStyle(selectedStyle);
    else layer.setStyle(hiddenStyle);
  }

  var countries = L.geoJSON(window.COUNTRIES, {
    style: hiddenStyle,
    onEachFeature: function (feature, layer) {
      // The label shows the name, plus how many maps there are if any
      var n = mapsForCountry(feature.properties.code).length;
      var label = feature.properties.name + (n ? " · " + countLabel(n) : "");
      layer.bindTooltip(label, {
        sticky: true,               // the label follows the pointer
        direction: "top",
        offset: [0, -8],
        className: "country-name"
      });

      layer.on("mouseover", function () {
        if (outlinesAllowed()) {
          layer.setStyle(hoverStyle);
          layer.bringToFront();
        }
      });
      layer.on("mouseout", function () { restyle(layer); });
      layer.on("click", function () { selectCountry(layer); });
    }
  }).addTo(map);

  map.on("zoomend", function () { countries.eachLayer(restyle); });

  // The bounds of a country's biggest piece (so France zooms to France, not its overseas territories)
  function mainBounds(feature) {
    var g = feature.geometry;
    var polygons = g.type === "Polygon" ? [g.coordinates] : g.coordinates;
    var best = null, bestSize = -1;
    polygons.forEach(function (poly) {
      var b = L.latLngBounds(poly[0].map(function (p) { return [p[1], p[0]]; }));
      var size = (b.getEast() - b.getWest()) * (b.getNorth() - b.getSouth());
      if (size > bestSize) { bestSize = size; best = b; }
    });
    return best;
  }


  /* ---------- Showing a map's area ---------- */

  var areaStyle = {
    color: "#a3271f",       // deep red outline
    weight: 2,
    opacity: 0.9,
    fillColor: "#a3271f",
    fillOpacity: 0.15,
    interactive: false      // doesn't get in the way of pointing at countries
  };

  var areaLayer = L.layerGroup().addTo(map);
  var hoveredMap = null;    // the map being pointed at in the list
  var pinnedMap = null;     // the map clicked in the list (its area stays shown)
  var pinnedItem = null;

  function drawAreas() {
    areaLayer.clearLayers();
    [pinnedMap, hoveredMap].forEach(function (m, i) {
      if (!m || !m.shapes || (i === 1 && m === pinnedMap)) return;
      m.shapes.forEach(function (shape) { L.polygon(shape, areaStyle).addTo(areaLayer); });
    });
  }

  function areaBounds(m) {
    var points = [];
    m.shapes.forEach(function (shape) { points = points.concat(shape); });
    return L.latLngBounds(points);
  }

  function togglePin(m, li) {
    if (pinnedItem) pinnedItem.classList.remove("active");
    if (pinnedMap === m) {
      pinnedMap = pinnedItem = null;
    } else {
      pinnedMap = m;
      pinnedItem = li;
      li.classList.add("active");
      map.fitBounds(areaBounds(m), { padding: [30, 30], maxZoom: 9 });
      // On phones the list is below the map: scroll up so the area can be seen
      if (isNarrow()) map.getContainer().scrollIntoView({ behavior: "smooth", block: "start" });
    }
    drawAreas();
  }

  function clearAreas() {
    hoveredMap = pinnedMap = pinnedItem = null;
    drawAreas();
  }


  /* ---------- The panel on the right ---------- */

  var panel = document.getElementById("map-panel");
  var panelTitle = document.getElementById("panel-title");
  var panelBody = document.getElementById("panel-body");

  function isNarrow() { return window.matchMedia("(max-width: 720px)").matches; }
  function canHover() { return window.matchMedia("(hover: hover)").matches; }

  // One map in the list: the title (a link), then date, scale, mapmaker and source
  function listItem(m) {
    var li = document.createElement("li");

    if (m.shapes) {
      li.classList.add("has-area");
      // Pointing at the map (or reaching its link with the Tab key) shows its area
      li.addEventListener("mouseenter", function () { hoveredMap = m; drawAreas(); });
      li.addEventListener("mouseleave", function () { if (hoveredMap === m) { hoveredMap = null; drawAreas(); } });
      li.addEventListener("focusin", function () { hoveredMap = m; drawAreas(); });
      li.addEventListener("focusout", function () { if (hoveredMap === m) { hoveredMap = null; drawAreas(); } });
      // Clicking anywhere except the title keeps the area shown and zooms to it
      li.addEventListener("click", function (e) {
        if (e.target.closest("a")) return;
        togglePin(m, li);
      });
    }

    var link = document.createElement("a");
    link.href = m.link;
    link.target = "_blank";     // opens in a new tab
    link.rel = "noopener";
    link.textContent = m.title;
    li.appendChild(link);

    var meta = document.createElement("span");
    meta.className = "map-meta";
    meta.textContent = [m.year, m.scale ? "Scale " + m.scale : "", m.by, m.source]
      .filter(Boolean).join(" · ");
    // Optional second link, where the sheets can be downloaded
    if (m.download) {
      meta.appendChild(document.createTextNode(" · "));
      var dl = document.createElement("a");
      dl.href = m.download;
      dl.target = "_blank";
      dl.rel = "noopener";
      dl.className = "map-download";
      dl.textContent = "Download sheets";
      meta.appendChild(dl);
    }
    li.appendChild(meta);

    return li;
  }

  function selectCountry(layer) {
    var props = layer.feature.properties;
    var previous = selectedLayer;
    selectedLayer = layer;
    if (previous && previous !== layer) restyle(previous);
    restyle(layer);

    var list = mapsForCountry(props.code);
    clearAreas();
    panelTitle.textContent = props.name;
    panelBody.textContent = "";

    var count = document.createElement("p");
    count.className = "panel-count";
    if (list.length) {
      count.textContent = countLabel(list.length) + ", oldest first.";
      if (list.some(function (m) { return m.shapes; })) {
        count.textContent += canHover()
          ? " Point at a map to see roughly the area it covers; click it to keep the area shown."
          : " Tap a map's details (not its title) to see roughly the area it covers.";
      }
      panelBody.appendChild(count);
      var ol = document.createElement("ol");
      ol.className = "map-list";
      list.forEach(function (m) { ol.appendChild(listItem(m)); });
      panelBody.appendChild(ol);
    } else {
      count.textContent = "No maps of " + props.name + " yet.";
      count.classList.add("panel-empty");
      panelBody.appendChild(count);
    }
    panel.scrollTop = 0;

    var wasHidden = panel.hidden;
    panel.hidden = false;
    if (wasHidden) map.invalidateSize({ pan: false });
    map.fitBounds(mainBounds(layer.feature), { padding: [20, 20], maxZoom: 6 });

    // On phones the list appears below the map: bring it into view
    if (isNarrow()) panel.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function closePanel() {
    var previous = selectedLayer;
    selectedLayer = null;
    if (previous) restyle(previous);
    clearAreas();
    panel.hidden = true;
    map.invalidateSize({ pan: false });
  }

  document.getElementById("panel-close").addEventListener("click", closePanel);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !panel.hidden) closePanel();
  });


  // Show the map's focus ring only to people using the keyboard
  document.addEventListener("keydown", function (e) {
    if (e.key === "Tab") document.body.classList.add("using-keyboard");
  });
  document.addEventListener("pointerdown", function () {
    document.body.classList.remove("using-keyboard");
  });


  /* ---------- Start with Europe in view ---------- */

  map.fitBounds([[36, -10], [64, 40]]);
})();
