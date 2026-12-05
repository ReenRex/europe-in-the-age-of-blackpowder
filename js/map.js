/* ============================================================
   Maps page: an interactive world map with present-day borders.
   Uses Leaflet (lib/leaflet) and the country shapes in data/countries.js.
   ============================================================ */

(function () {
  // Colours for the countries (the sea colour is set in style.css)
  var normalStyle = {
    color: "#6b6b6b",     // border line
    weight: 0.8,
    fillColor: "#ffffff", // land
    fillOpacity: 1
  };

  var hoverStyle = {
    color: "#111111",
    weight: 1.6,
    fillColor: "#ece6d6"  // pale parchment when you point at a country
  };

  // Create the map. No background tiles are needed: the countries are drawn directly.
  var map = L.map("map", {
    preferCanvas: true,      // draws the borders quickly
    minZoom: 2,
    maxZoom: 7,
    worldCopyJump: false,
    maxBounds: [[-85, -200], [85, 200]],  // stop people panning off into empty space
    maxBoundsViscosity: 1.0,
    zoomSnap: 0.5
  });

  var countries = L.geoJSON(window.COUNTRIES, {
    style: normalStyle,
    onEachFeature: function (feature, layer) {
      layer.bindTooltip(feature.properties.name, {
        sticky: true,               // the label follows the pointer
        direction: "top",
        offset: [0, -8],
        className: "country-name"
      });

      layer.on("mouseover", function () {
        layer.setStyle(hoverStyle);
        layer.bringToFront();
      });
      layer.on("mouseout", function () {
        countries.resetStyle(layer);
      });
    }
  }).addTo(map);

  // Start with Europe in view
  map.fitBounds([[36, -10], [64, 40]]);

  map.attributionControl.addAttribution(
    'Borders: <a href="https://www.naturalearthdata.com/">Natural Earth</a>'
  );
})();
