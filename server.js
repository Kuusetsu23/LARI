// server.js (Versi Final Absolut & Lengkap - Tanpa Ringkasan)

const express = require('express');
const http = require('http');
const { Server } = require("socket.io");
const mysql = require('mysql2');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*", methods: ["GET", "POST", "PUT", "DELETE"] } });
const port = 3000;

// --- MIDDLEWARE PENTING ---
app.use(cors());
app.use(express.json());

const pool = mysql.createPool({ host: 'localhost', user: 'root', password: '', database: 'lari_db', waitForConnections: true, connectionLimit: 10, queueLimit: 0 });

io.on('connection', (socket) => { console.log('Sebuah klien terhubung via WebSocket'); });

function verifyToken(req, res, next) {
    const authHeader = req.headers['authorization'];    
    const token = authHeader && authHeader.split(' ')[1];
    if (token == null) return res.sendStatus(401);
    jwt.verify(token, 'kunci_rahasia_super_aman_123', (err, user) => { 
        if (err) return res.sendStatus(403); 
        req.user = user; 
        next(); 
    });
}

// === API PENGGUNA UMUM ===
app.get('/api/titik-survei', (req, res) => {
    pool.query("SELECT * FROM Titik_Survei", (err, results) => {
        if (err) { console.error(err); return res.status(500).json({ error: 'Gagal mengambil data titik survei' }); }
        res.json(results);
    });
});
app.get('/api/shelters/public', (req, res) => {
    pool.query("SELECT * FROM shelters", (err, results) => {
        if (err) { console.error(err); return res.status(500).json({ error: 'Gagal mengambil data shelters' }); }
        res.json(results);
    });
});
app.get('/api/find-nearest-shelter', (req, res) => {
    const lat = parseFloat(req.query.lat);
    const lng = parseFloat(req.query.lng);
    pool.query('SELECT * FROM shelters', (err, shelters) => {
        if (err) { return res.status(500).json({ error: 'Gagal mengambil data shelters' }); }
        let nearestShelter = null; let minDistance = Infinity;
        shelters.forEach(shelter => {
            const distance = getDistance(lat, lng, shelter.latitude, shelter.longitude);
            if (distance < minDistance) { minDistance = distance; nearestShelter = shelter; }
        });
        if (nearestShelter) { nearestShelter.distance_km = minDistance; }
        res.json(nearestShelter);
    });
});
app.get('/api/find-single-nearest-point', (req, res) => {
    const lat = parseFloat(req.query.lat);
    const lng = parseFloat(req.query.lng);
    pool.query('SELECT * FROM Titik_Survei', (err, points) => {
        if (err) { return res.status(500).json({ error: 'Gagal mengambil data Titik Survei' }); }
        let nearestPoint = null; let minDistance = Infinity;
        points.forEach(point => {
            const distance = getDistance(lat, lng, point.latitude, point.longitude);
            if (distance < minDistance) { minDistance = distance; nearestPoint = point; }
        });
        if (nearestPoint) { nearestPoint.distance_km = minDistance; }
        res.json(nearestPoint);
    });
});

// === API ADMIN ===
app.post('/api/admin/login', (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) { return res.status(400).json({ message: 'Username dan password diperlukan.' }); }
    pool.query('SELECT * FROM admins WHERE username = ?', [username], (err, results) => {
        if (err) { return res.status(500).json({ message: 'Server error' }); }
        if (results.length === 0) { return res.status(401).json({ message: 'Username atau password salah.' }); }
        const admin = results[0];
        bcrypt.compare(password, admin.password_hash, (err, isMatch) => {
            if (err) { return res.status(500).json({ message: 'Server error saat membandingkan password' }); }
            if (!isMatch) { return res.status(401).json({ message: 'Username atau password salah.' }); }
            const token = jwt.sign({ id: admin.admin_id, username: admin.username }, 'kunci_rahasia_super_aman_123', { expiresIn: '1h' });
            res.json({ message: 'Login berhasil!', token: token });
        });
    });
});

// CRUD Shelters
app.get('/api/shelters', verifyToken, (req, res) => {
    pool.query('SELECT * FROM shelters ORDER BY shelter_id DESC', (err, results) => {
        if (err) return res.status(500).json({ error: 'Gagal mengambil data shelters' });
        res.json(results);
    });
});
app.post('/api/shelters', verifyToken, (req, res) => {
    const { name, address, capacity, latitude, longitude } = req.body;
    pool.query('INSERT INTO shelters (name, address, capacity, latitude, longitude) VALUES (?, ?, ?, ?, ?)', [name, address, capacity, latitude, longitude], (err, result) => { 
        if (err) return res.status(500).json({ error: 'Gagal menyimpan shelter' }); 
        io.emit('data_updated');
        res.status(201).json({ message: 'Shelter berhasil ditambahkan' }); 
    });
});
app.put('/api/shelters/:id', verifyToken, (req, res) => {
    const { id } = req.params;
    const { name, address, capacity, latitude, longitude } = req.body;
    pool.query('UPDATE shelters SET name = ?, address = ?, capacity = ?, latitude = ?, longitude = ? WHERE shelter_id = ?', [name, address, capacity, latitude, longitude, id], (err, result) => {
        if (err) return res.status(500).json({ error: 'Gagal memperbarui shelter' });
        io.emit('data_updated');
        res.json({ message: 'Shelter berhasil diperbarui' });
    });
});
app.delete('/api/shelters/:id', verifyToken, (req, res) => {
    const { id } = req.params;
    pool.query('DELETE FROM shelters WHERE shelter_id = ?', [id], (err, result) => {
        if (err) return res.status(500).json({ error: 'Gagal menghapus shelter' });
        io.emit('data_updated');
        res.json({ message: 'Shelter berhasil dihapus' });
    });
});

// CRUD Titik Survei
app.get('/api/titik-survei/admin', verifyToken, (req, res) => {
    pool.query('SELECT * FROM Titik_Survei ORDER BY id DESC', (err, results) => {
        if (err) return res.status(500).json({ error: 'Gagal mengambil data titik survei' });
        res.json(results);
    });
});
app.post('/api/titik-survei', verifyToken, (req, res) => {
    const { nama_tempat, latitude, longitude } = req.body;
    pool.query('INSERT INTO Titik_Survei (nama_tempat, latitude, longitude) VALUES (?, ?, ?)', [nama_tempat, latitude, longitude], (err, result) => {
        if (err) return res.status(500).json({ error: 'Gagal menyimpan titik survei' });
        io.emit('data_updated');
        res.status(201).json({ message: 'Titik survei berhasil ditambahkan' });
    });
});
app.put('/api/titik-survei/:id', verifyToken, (req, res) => {
    const { id } = req.params;
    const { nama_tempat, latitude, longitude } = req.body;
    pool.query('UPDATE Titik_Survei SET nama_tempat = ?, latitude = ?, longitude = ? WHERE id = ?', [nama_tempat, latitude, longitude, id], (err, result) => {
        if (err) return res.status(500).json({ error: 'Gagal memperbarui titik survei' });
        io.emit('data_updated');
        res.json({ message: 'Titik survei berhasil diperbarui' });
    });
});
app.delete('/api/titik-survei/:id', verifyToken, (req, res) => {
    const { id } = req.params;
    pool.query('DELETE FROM Titik_Survei WHERE id = ?', [id], (err, result) => {
        if (err) return res.status(500).json({ error: 'Gagal menghapus titik survei' });
        io.emit('data_updated');
        res.json({ message: 'Titik survei berhasil dihapus' });
    });
});

// === FUNGSI HELPER & MENJALANKAN SERVER ===
function getDistance(lat1, lon1, lat2, lon2) { const R = 6371; const dLat = deg2rad(lat2 - lat1); const dLon = deg2rad(lon2 - lon1); const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2); const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)); const d = R * c; return d; }
function deg2rad(deg) { return deg * (Math.PI / 180); }

server.listen(port, () => {
  console.log(`Server API dan WebSocket berjalan di http://localhost:${port}`);
});