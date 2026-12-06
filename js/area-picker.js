/* ============================================================
   Area picker (area-picker.html): draw the area an old map covers
   and get the line to paste into data/maps.js or data/areas.js.
   ============================================================ */

(function () {
  var RED = "#a3271f";
  var areaStyle = { color: RED, weight: 2, opacity: 0.9, fillColor: RED, fillOpacity: 0.15 };
  var draftStyle = { color: RED, weight: 2, dashArray: "6 5", fillColor: RED, fillOpacity: 0.08, interactive: false };
  var cornerStyle = { radius: 4, color: RED, weight: 2, fillColor: "#ffffff", fillOpacity: 1, interactive: false };

  var map = L.map("picker-map", {
    minZoom: 2,
    maxZoom: 18,
    maxBounds: [[-85, -200], [85, 200]],
    maxBoundsViscosity: 1.0
  });
  L.maplibreGL({ style: "https://tiles.openfreemap.org/styles/liberty" }).addTo(map);
  map.fitBounds([[36, -10], [64, 40]]);

  var statusEl = document.getElementById("picker-status");
  var btnBox = document.getElementById("draw-box");
  var btnShape = document.getElementById("draw-shape");
  var btnUndo = document.getElementById("undo-corner");
  var btnFinish = document.getElementById("finish-shape");
  var btnClear = document.getElementById("clear");
  var nameInput = document.getElementById("area-name");

  var mode = null;          // null, "box" or "shape"
  var corners = [];         // corners clicked so far while drawing
  var result = null;        // the finished area: { box: [s, w, n, e] } or { shape: [[lat, lng], ...] }
  var draftLayer = L.layerGroup().addTo(map);
  var resultLayer = L.layerGroup().addTo(map);

  function round(x) { return Math.round(x * 100) / 100; }
  function pt(latlng) { var w = latlng.wrap(); return [round(w.lat), round(w.lng)]; }
  function setStatus(html) { statusEl.innerHTML = html; }

  function setMode(newMode) {
    mode = newMode;
    corners = [];
    draftLayer.clearLayers();
    btnBox.classList.toggle("on", mode === "box");
    btnShape.classList.toggle("on", mode === "shape");
    btnUndo.disabled = true;
    btnFinish.disabled = true;
    map.getContainer().style.cursor = mode ? "crosshair" : "";
    if (mode === "shape") map.doubleClickZoom.disable(); else map.doubleClickZoom.enable();
  }

  /* ---------- Drawing ---------- */

  btnBox.addEventListener("click", function () {
    setMode(mode === "box" ? null : "box");
    if (mode) setStatus("Click one corner of the box on the map, then the opposite corner. You can still drag to move the map.");
    else setStatus("Drawing cancelled.");
  });

  btnShape.addEventListener("click", function () {
    setMode(mode === "shape" ? null : "shape");
    if (mode) setStatus("Click each corner of the area in turn. When you're done, click the first corner again, double-click, or press <strong>Finish shape</strong>.");
    else setStatus("Drawing cancelled.");
  });

  btnUndo.addEventListener("click", function () {
    corners.pop();
    drawDraft(null);
  });

  btnFinish.addEventListener("click", finishShape);

  btnClear.addEventListener("click", function () {
    setMode(null);
    result = null;
    resultLayer.clearLayers();
    updateOutput();
    setStatus("Cleared. Choose <strong>Draw a box</strong> or <strong>Draw a shape</strong> to start again.");
  });

  function drawDraft(pointer) {
    draftLayer.clearLayers();
    var pts = corners.slice();
    if (pointer) pts.push(pointer);
    if (mode === "box" && pts.length === 2) {
      L.rectangle(L.latLngBounds(pts), draftStyle).addTo(draftLayer);
    } else if (mode === "shape" && pts.length >= 2) {
      (pts.length >= 3 ? L.polygon(pts, draftStyle) : L.polyline(pts, draftStyle)).addTo(draftLayer);
    }
    corners.forEach(function (c) { L.circleMarker(c, cornerStyle).addTo(draftLayer); });
    btnUndo.disabled = !(mode === "shape" && corners.length);
    btnFinish.disabled = !(mode === "shape" && corners.length >= 3);
  }

  map.on("mousemove", function (e) {
    if (mode && corners.length) drawDraft(e.latlng);
  });

  map.on("click", function (e) {
    if (!mode) return;
    if (mode === "box") {
      corners.push(e.latlng);
      if (corners.length === 2) {
        var b = L.latLngBounds(corners);
        var s = b.getSouth(), w = b.getWest(), n = b.getNorth(), ea = b.getEast();
        finish({ box: [round(s), round(w), round(n), round(ea)] });
      } else {
        drawDraft(null);
        setStatus("Now click the opposite corner.");
      }
      return;
    }
    // Shape: clicking near the first corner closes it
    if (corners.length >= 3) {
      var first = map.latLngToContainerPoint(corners[0]);
      if (first.distanceTo(e.containerPoint) < 12) { finishShape(); return; }
    }
    corners.push(e.latlng);
    drawDraft(null);
  });

  map.on("dblclick", function () {
    if (mode === "shape") finishShape();
  });

  function finishShape() {
    // A double-click also adds its two clicks as corners; drop exact repeats
    var pts = [];
    corners.forEach(function (c) {
      var p = pt(c);
      var last = pts[pts.length - 1];
      if (!last || last[0] !== p[0] || last[1] !== p[1]) pts.push(p);
    });
    if (pts.length < 3) {
      setStatus("A shape needs at least three corners.");
      return;
    }
    finish({ shape: pts });
  }

  function finish(area) {
    setMode(null);
    result = area;
    showResult();
    updateOutput();
    setStatus("Done. Copy the line below. To change it, draw again.");
  }

  function shapesOf(area) {
    if (area.box) {
      var a = area.box;
      return [[[a[0], a[1]], [a[2], a[1]], [a[2], a[3]], [a[0], a[3]]]];
    }
    return [area.shape];
  }

  function showResult() {
    resultLayer.clearLayers();
    if (!result) return;
    shapesOf(result).forEach(function (s) { L.polygon(s, areaStyle).addTo(resultLayer); });
  }

  /* ---------- The lines to copy ---------- */

  function areaText(area) {
    if (area.box) return "[" + area.box.join(", ") + "]";
    return "[" + area.shape.map(function (p) { return "[" + p[0] + ", " + p[1] + "]"; }).join(", ") + "]";
  }

  function updateOutput() {
    var name = nameInput.value.trim();
    var text = result ? areaText(result) : "";
    document.getElementById("output-plain").hidden = !!name;
    document.getElementById("output-named").hidden = !name;
    document.getElementById("out-map-line").value = text ? "area: " + text + "," : "";
    document.getElementById("out-area-line").value = text ? "  " + JSON.stringify(name) + ": " + text + "," : "";
    document.getElementById("out-name-line").value = name ? "area: " + JSON.stringify(name) + "," : "";
  }

  nameInput.addEventListener("input", updateOutput);

  Array.prototype.forEach.call(document.querySelectorAll("button.copy"), function (btn) {
    btn.addEventListener("click", function () {
      var box = document.getElementById(btn.getAttribute("data-target"));
      if (!box.value) return;
      function done() {
        btn.textContent = "Copied";
        setTimeout(function () { btn.textContent = "Copy"; }, 1500);
      }
      box.select();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(box.value).then(done, function () {
          try { if (document.execCommand("copy")) done(); } catch (e) { /* the text stays selected */ }
        });
      } else {
        try { if (document.execCommand("copy")) done(); } catch (e) { /* the text stays selected */ }
      }
    });
  });

  /* ---------- Check an area ---------- */

  var namedAreas = {};
  Object.keys(window.AREAS || {}).forEach(function (n) { namedAreas[n.trim().toLowerCase()] = window.AREAS[n]; });

  function isPoint(p) {
    return Array.isArray(p) && p.length === 2 && typeof p[0] === "number" && typeof p[1] === "number" &&
      Math.abs(p[0]) <= 90 && Math.abs(p[1]) <= 180;
  }

  // Same rules as the Maps page: a box [s, w, n, e], one shape, or several shapes
  function readArea(a) {
    if (!Array.isArray(a)) return null;
    if (a.length === 4 && a.every(function (x) { return typeof x === "number"; })) {
      var s = Math.min(a[0], a[2]), n = Math.max(a[0], a[2]), w = Math.min(a[1], a[3]), e = Math.max(a[1], a[3]);
      if (Math.abs(s) > 90 || Math.abs(n) > 90 || Math.abs(w) > 180 || Math.abs(e) > 180) return null;
      return [[[s, w], [n, w], [n, e], [s, e]]];
    }
    if (a.length >= 3 && a.every(isPoint)) return [a];
    if (a.length && a.every(function (sh) { return Array.isArray(sh) && sh.length >= 3 && sh.every(isPoint); })) return a;
    return null;
  }

  document.getElementById("check-show").addEventListener("click", function () {
    var out = document.getElementById("check-status");
    var text = document.getElementById("check-input").value.trim()
      .replace(/^area\s*:/i, "")                     // area: ...
      .replace(/^"[^"]*"\s*:/, "")                   // "Name": ...  (a line from data/areas.js)
      .replace(/[,;\s]+$/, "")                       // trailing comma
      .trim();
    var shapes = null, label = "";
    if (/^\[/.test(text)) {
      try { shapes = readArea(JSON.parse(text)); } catch (e) { shapes = null; }
      label = "That area";
    } else if (text) {
      var name = text.replace(/^["']|["']$/g, "");
      var named = namedAreas[name.toLowerCase()];
      shapes = named === undefined ? null : readArea(named);
      label = "“" + name + "”";
      if (named === undefined) {
        out.textContent = "There's no area called “" + name + "” in data/areas.js. Named areas: " +
          (Object.keys(window.AREAS || {}).join(", ") || "none yet") + ".";
        return;
      }
    }
    if (!shapes) {
      out.textContent = text ? "That couldn't be read as an area. Check the brackets, commas and numbers."
                             : "Paste an area line first.";
      return;
    }
    result = null;
    updateOutput();
    resultLayer.clearLayers();
    shapes.forEach(function (s) { L.polygon(s, areaStyle).addTo(resultLayer); });
    var points = [];
    shapes.forEach(function (s) { points = points.concat(s); });
    map.fitBounds(L.latLngBounds(points), { padding: [30, 30], maxZoom: 9 });
    out.textContent = label + " is shown on the map above.";
    document.getElementById("picker-map").scrollIntoView({ behavior: "smooth", block: "center" });
  });
})();
