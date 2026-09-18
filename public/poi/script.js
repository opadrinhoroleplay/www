const CENTER_X = 117.3;
const CENTER_Y = 172.8;
const SCALE_X = 0.02072;
const SCALE_Y = 0.0205;

// Customize the Coordinate Reference System
CUSTOM_CRS = L.extend({}, L.CRS.Simple, {
    projection: L.Projection.LonLat,
    scale: zoom => 2 ** zoom,
    zoom: sc => Math.log(sc) / Math.LN2,
    distance: function (pos1, pos2) {
        var xDifference = pos2.lng - pos1.lng;
        var yDifference = pos2.lat - pos1.lat;
        return Math.sqrt(xDifference * xDifference + yDifference * yDifference);
    },
    transformation: new L.Transformation(SCALE_X, CENTER_X, -SCALE_Y, CENTER_Y),
    infinite: true,
});

// Tiles are hosted at github.com/VIRUXE/gtav-map-tiles and served over GitHub
// Pages, which fronts them with a Fastly edge cache.
var TILES = "https://viruxe.github.io/gtav-map-tiles";

// The tile grid always spans 0..256 in CRS units, so inverting the transform
// above gives the game coordinates the imagery actually covers. Without this the
// view drifts past the edge of the map into empty grey on tall screens.
var MAP_BOUNDS = L.latLngBounds(
    [(CENTER_Y - 256) / SCALE_Y, -CENTER_X / SCALE_X],
    [CENTER_Y / SCALE_Y, (256 - CENTER_X) / SCALE_X]
);

// Setup the different map layers
var SateliteStyle = L.tileLayer(TILES + "/satelite/{z}/{x}-{y}.webp", {
            minZoom: 0,
            maxZoom: 5,
            noWrap: true,
            continuousWorld: false,
            bounds: MAP_BOUNDS,
            id: "SateliteStyle map",
        }
    ),
    AtlasStyle = L.tileLayer(TILES + "/atlas/{z}/{x}-{y}.webp", {
            minZoom: 0,
            maxZoom: 5,
            noWrap: true,
            continuousWorld: false,
            bounds: MAP_BOUNDS,
            id: "styleAtlas map",
        }
    ),
    GridStyle = L.tileLayer(TILES + "/grid/{z}/{x}-{y}.webp", {
            minZoom: 0,
            maxZoom: 5,
            noWrap: true,
            continuousWorld: false,
            bounds: MAP_BOUNDS,
            id: "styleGrid map",
        }
    );

    // Setup the Leaflet map object
var map = L.map("map", {
    crs: CUSTOM_CRS,
    minZoom: 1,
    maxZoom: 5,
    Zoom: 5,
    maxNativeZoom: 5,
    preferCanvas: true,
    maxBounds: MAP_BOUNDS,
    layers: [SateliteStyle],
    center: [0, 0],
    zoom: 3,
});

L.control.layers({ Satelite: SateliteStyle, Atlas: AtlasStyle, Grid: GridStyle }).addTo(map);

var yx = L.latLng;

var xy = (x, y) => L.Util.isArray(x) ? yx(x[1], x[0]) : yx(y, x); // When doing xy(x, y);

// Fetch the required POI data
fetch("locations.json")
    .then(data => data.json())
    .then(nodes => {
        for (let index = 0; index < nodes.length; index++) {
            const poi = nodes[index];
            const xAxis = parseFloat(poi.coords[0]);
            const yAxis = parseFloat(poi.coords[1]);
            
            let label = poi.category ? `ID ${index} - ${poi.category} (${poi.description})` : `ID ${index} - ${poi.description}`;

            label += ` | Coords: ${poi.coords[0]}, ${poi.coords[1]}, ${poi.coords[2]}`;

            L.marker(xy(xAxis, yAxis)).addTo(map).bindPopup(label);
            console.log(label, xAxis, yAxis);
        }
    });

L.marker(xy(0,0)).addTo(map).bindPopup("CENTRO");

map.setView(xy(0, 0), 3);
