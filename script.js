var mapa = L.map('map').setView([52.2297, 21.0122], 13);

//podklad osm
var osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap'
});

osm.addTo(mapa);