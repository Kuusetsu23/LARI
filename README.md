# **LARI – Lokasi Aman & Rute Evakuasi Kota Palu**

Sistem informasi pemetaan evakuasi yang menampilkan **titik survei**, **lokasi shelter**, serta menghitung **rute evakuasi tercepat** dari posisi pengguna menuju titik aman terdekat.
Aplikasi dibangun menggunakan **Node.js (Express API)** + **Leaflet.js**.

---

## **Fitur Utama**

### **1. Visualisasi Peta Evakuasi**

* Menampilkan **titik survei** (save point)
* Menampilkan **shelter evakuasi**
* Popup berisi:

  * Nama lokasi/jalan
  * Foto lokasi (Google Drive)
  * Tombol **Arahkan ke titik ini**

### **2. Navigasi Rute Otomatis**

* Rute: **User → Titik Survei Terdekat → Shelter Terdekat**
* Alternatif manual: klik titik survei → Arahkan ke titik ini
* Tombol rute cepat:

  * **Cari Shelter Terdekat**
  * **Cari Save Point Terdekat**

### **3. Backend API Lengkap**

* Login admin (JWT)
* CRUD Shelters
* CRUD Titik Survei
* Endpoint publik untuk peta

---

## **Teknologi Utama**

### **Frontend**

* Leaflet.js
* Leaflet Routing Machine
* HTML5 + CSS
* Vanilla JavaScript
* Socket.IO

### **Backend**

* Node.js
* Express.js
* MySQL (mysql2)
* JSON Web Token (JWT)
* CORS

---

## **Struktur Folder**

```
LARI/
│── public/
│   ├── images/
│   │   ├── shelter-icon.png
│   │   ├── survey-point.png
│   │   ├── user-location.png
│   ├── admin-dashboard.html
│   ├── index.html
│   ├── login.html
│   ├── peta.html
│   ├── script.js
│   ├── style.css
│
│── server.js
│── package.json
│── package-lock.json
│── lari_db.sql
│── .gitignore
│── README.md
```

---

# **Instalasi & Setup**

## **1. Clone Repository**

```bash
git clone https://github.com/<username>/LARI.git
cd LARI
```

## **2. Install Dependencies**

```bash
npm install
```

## **3. Buat Database**

Masukkan perintah SQL berikut:

```sql
CREATE DATABASE lari_db;
```

Import file:

```
lari_db.sql
```

## **4. Jalankan Backend**

```bash
node server.js
```

Output berhasil:

```
Server API dan WebSocket berjalan di http://localhost:3000
```

## **5. Jalankan Frontend**

Cukup buka file berikut di browser:

```
public/peta.html
```

Atau gunakan Live Server:

```
http://127.0.0.1:5500/public/peta.html
```

---

# **Dokumentasi API**

## **Shelters (Publik)**

### Ambil semua shelter

```
GET /api/shelters/public
```

### Cari shelter terdekat

```
GET /api/find-nearest-shelter?lat=-0.88&lng=119.85
```

---

## **Titik Survei (Publik)**

### Ambil semua titik survei

```
GET /api/titik-survei
```

---

## **Login Admin**

```
POST /api/admin/login
Body:
{
  "username": "admin",
  "password": "password"
}
```

---

## **CRUD Shelters (JWT Protected)**

```
GET    /api/shelters
POST   /api/shelters
PUT    /api/shelters/:id
DELETE /api/shelters/:id
```

## **CRUD Titik Survei (JWT Protected)**

```
GET    /api/titik-survei/admin
POST   /api/titik-survei
PUT    /api/titik-survei/:id
DELETE /api/titik-survei/:id
```

---

# **Format Foto Google Drive**

File Google Drive harus menggunakan format:

```
https://drive.google.com/uc?export=view&id=FILE_ID
```

Jika URL asli masih seperti:

```
https://drive.google.com/open?id=FILE_ID
```

Aplikasi akan **otomatis mengonversi** ke format direct image.

---

# **Screenshot Aplikasi**

Tambahkan screenshot sesuai kebutuhan.

---

# **Lisensi**

Proyek ini dibuat untuk kebutuhan akademik dan penelitian internal.

---

# **Kontributor**

**Muh. Fiqhi**
Teknik Informatika – Universitas Tadulako

---

Jika kamu ingin, saya bisa tambahkan:

* Badge status build
* Preview GIF animasi rute
* Daftar perubahan (CHANGELOG)
* Roadmap fitur

Cukup bilang saja.
