/* ============================================================
   Maps page: an interactive world map.
   Background: OpenFreeMap, "Liberty" style (free, no key needed), drawn with MapLibre.
   On top: present-day country shapes from data/countries.js. They are invisible
   until you point at a country, and will later be what you click on.
   ============================================================ */

(function () {
  // Country shapes are invisible until you point at one
  var hiddenStyle = {
    stroke: true,
    opacity: 0,        // no outline
    fill: true,
    fillOpacity: 0     // no fill (but still there to catch the pointer)
  };

  // How a country looks when you point at it (zoomed out)
  var hoverStyle = {
    color: "#0645ad",  // the site's link blue
    weight: 2,
    opacity: 1,
    fillColor: "#0645ad",
    fillOpacity: 0.12
  };

  // When zoomed right in, the simplified country shapes are too rough to draw
  // over the detailed map, so only the name label is shown.
  var OUTLINE_MAX_ZOOM = 8;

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

  // Country shapes
  var countries = L.geoJSON(window.COUNTRIES, {
    style: hiddenStyle,
    onEachFeature: function (feature, layer) {
      layer.bindTooltip(feature.properties.name, {
        sticky: true,               // the label follows the pointer
        direction: "top",
        offset: [0, -8],
        className: "country-name"
      });

      layer.on("mouseover", function () {
        if (map.getZoom() <= OUTLINE_MAX_ZOOM) {
          layer.setStyle(hoverStyle);
          layer.bringToFront();
        }
      });
      layer.on("mouseout", function () {
        countries.resetStyle(layer);
      });
    }
  }).addTo(map);

  // If you zoom in while a country is highlighted, remove the highlight
  map.on("zoomend", function () {
    if (map.getZoom() > OUTLINE_MAX_ZOOM) {
      countries.eachLayer(function (layer) { countries.resetStyle(layer); });
    }
  });

  // Start with Europe in view
  map.fitBounds([[36, -10], [64, 40]]);

  map.attributionControl.addAttribution(
    'Country outlines: <a href="https://www.naturalearthdata.com/">Natural Earth</a>'
  );
})();
