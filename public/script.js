//------------------------------------------------------
// FUNGSI KONVERSI LINK GOOGLE DRIVE → DIRECT IMAGE
//------------------------------------------------------
function convertDriveUrl(url) {
    if (!url) return "";

    // Jika sudah direct, biarkan
    if (url.includes("uc?export=view")) return url;

    let fileId = null;

    // Format: https://drive.google.com/open?id=FILEID
    if (url.includes("open?id=")) {
        fileId = url.split("open?id=")[1];
    }

    // Format: https://drive.google.com/file/d/FILEID/view
    else if (url.includes("/file/d/")) {
        fileId = url.split("/file/d/")[1].split("/")[0];
    }

    if (!fileId) return url;

    return `https://drive.google.com/uc?export=view&id=${fileId}`;
}


//------------------------------------------------------
// SETUP MAP
//------------------------------------------------------
const map = L.map('map').setView([-0.898, 119.870], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap'
}).addTo(map);


//------------------------------------------------------
// GLOBAL VARIABEL
//------------------------------------------------------
let routingControl = null;
let titikSurvei = [];
let userMarker = null;
let userPosition = null;
let lastRoutingDestination = null;


//------------------------------------------------------
// CUSTOM ICONS
//------------------------------------------------------
const blueIcon = new L.Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/854/854878.png',
    iconSize: [32, 32],
    iconAnchor: [16, 32]
});

const greenIcon = new L.Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
    iconSize: [28, 28],
    iconAnchor: [14, 28]
});

const userIcon = new L.Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/149/149060.png',
    iconSize: [32, 32],
    iconAnchor: [16, 32]
});


//------------------------------------------------------
// 1. TAMPILKAN SHELTERS
//------------------------------------------------------
fetch("http://localhost:3000/api/shelters/public")
    .then(res => res.json())
    .then(shelters => {
        shelters.forEach(shelter => {
            L.marker([shelter.latitude, shelter.longitude], { icon: blueIcon })
                .addTo(map)
                .bindPopup(`
                    <b>${shelter.name}</b><br>
                    <img src="${convertDriveUrl(shelter.foto_url)}"
                         style="width:200px;border-radius:7px;margin:5px 0;"><br>
                    ${shelter.address}<br>
                    Kapasitas: ${shelter.capacity}
                `);
        });
    });


//------------------------------------------------------
// 2. TAMPILKAN TITIK SURVEI
//------------------------------------------------------
fetch("http://localhost:3000/api/titik-survei")
    .then(res => res.json())
    .then(data => {
        titikSurvei = data;

        data.forEach(point => {
            L.marker([point.latitude, point.longitude], { icon: greenIcon })
                .addTo(map)
                .bindPopup(`
                    <b>${point.nama_tempat}</b><br>
                    <img src="${convertDriveUrl(point.foto_url)}"
                         style="width:180px;border-radius:7px;margin:5px 0;"><br>
                    <button onclick="arahkanKe(${point.latitude}, ${point.longitude})"
                        style="
                            width:100%;
                            padding:9px;
                            background:#28a745;
                            color:white;
                            border:none;
                            border-radius:6px;
                            cursor:pointer;
                        ">
                        Arahkan ke titik ini
                    </button>
                `);
        });
    });


//------------------------------------------------------
// 3. USER CLICK MAP → POSISI SEKARANG
//------------------------------------------------------
map.on("click", function (e) {
    const { lat, lng } = e.latlng;

    if (userMarker) map.removeLayer(userMarker);

    userMarker = L.marker([lat, lng], { icon: userIcon })
        .addTo(map)
        .bindPopup("Posisi Anda")
        .openPopup();

    userPosition = [lat, lng];
    lastRoutingDestination = null;

    calculateRoute(lat, lng);
});


//------------------------------------------------------
// 4. TITIK SURVEI TERDEKAT
//------------------------------------------------------
function getNearestPoint(lat, lng, points) {
    let nearest = null;
    let minDist = Infinity;

    points.forEach(p => {
        const dist = distance(lat, lng, p.latitude, p.longitude);
        if (dist < minDist) {
            minDist = dist;
            nearest = p;
        }
    });

    return nearest;
}


// Rumus Haversine
function distance(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;

    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(lat1 * Math.PI / 180) *
        Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) ** 2;

    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}


//------------------------------------------------------
// 5. RUTE OTOMATIS: USER → TITIK SURVEI → SHELTER
//------------------------------------------------------
function calculateRoute(lat, lng) {
    const nearestSurvey = getNearestPoint(lat, lng, titikSurvei);

    fetch(`http://localhost:3000/api/find-nearest-shelter?lat=${lat}&lng=${lng}`)
        .then(res => res.json())
        .then(shelter => {
            if (!shelter || !nearestSurvey) return;

            const userPos = L.latLng(lat, lng);
            const surveyPos = L.latLng(nearestSurvey.latitude, nearestSurvey.longitude);
            const shelterPos = L.latLng(shelter.latitude, shelter.longitude);

            if (routingControl) map.removeControl(routingControl);

            routingControl = L.Routing.control({
                waypoints: [userPos, surveyPos, shelterPos],
                routeWhileDragging: false,
                draggableWaypoints: false,
                show: false
            }).addTo(map);
        });
}


//------------------------------------------------------
// 6. ARAHKAN KE TITIK (dari popup)
//------------------------------------------------------
function arahkanKe(destLat, destLng) {
    if (!userPosition) {
        alert("Klik peta untuk menentukan posisi Anda.");
        return;
    }

    lastRoutingDestination = [destLat, destLng];

    if (routingControl) map.removeControl(routingControl);

    routingControl = L.Routing.control({
        waypoints: [
            L.latLng(userPosition[0], userPosition[1]),
            L.latLng(destLat, destLng)
        ],
        lineOptions: { styles: [{ color: "red", weight: 4 }] },
        routeWhileDragging: false,
        draggableWaypoints: false
    }).addTo(map);
}


//------------------------------------------------------
// 7. BUTTON: CARI SHELTER TERDEKAT
//------------------------------------------------------
document.getElementById("find-shelter-btn").addEventListener("click", () => {
    let startLat, startLng;

    if (lastRoutingDestination) {
        [startLat, startLng] = lastRoutingDestination;
    }
    else if (userPosition) {
        [startLat, startLng] = userPosition;
    }
    else {
        alert("Klik peta dulu untuk menentukan posisi Anda.");
        return;
    }

    fetch(`http://localhost:3000/api/find-nearest-shelter?lat=${startLat}&lng=${startLng}`)
        .then(res => res.json())
        .then(shelter => {
            if (routingControl) map.removeControl(routingControl);

            routingControl = L.Routing.control({
                waypoints: [
                    L.latLng(startLat, startLng),
                    L.latLng(shelter.latitude, shelter.longitude)
                ],
                lineOptions: { styles: [{ color: "blue", weight: 4 }] },
                routeWhileDragging: false,
                draggableWaypoints: false
            }).addTo(map);
        });
});
