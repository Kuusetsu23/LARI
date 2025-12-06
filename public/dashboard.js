// dashboard.js (Versi Final Absolut & Lengkap dengan Semua Fungsi Tombol)

const token = localStorage.getItem('admin-token');
if (!token) {
    window.location.href = 'login.html';
}

document.addEventListener('DOMContentLoaded', () => {
    // --- Inisialisasi Elemen HTML ---
    const shelterTableBody = document.getElementById('shelter-table-body');
    const surveyTableBody = document.getElementById('survey-table-body');
    const modal = document.getElementById('data-modal');
    const modalTitle = document.getElementById('modal-title');
    const dataForm = document.getElementById('data-form');
    const addShelterBtn = document.getElementById('add-shelter-btn');
    const addPointBtn = document.getElementById('add-point-btn');
    const closeBtn = document.querySelector('.close-btn');
    const logoutBtn = document.getElementById('logout-btn');
    let editingId = null;
    let editingType = null;

    // --- Definisi Fungsi ---

    function openModal(type, data = null) {
        dataForm.reset();
        editingType = type;

        // Sembunyikan semua form group terlebih dahulu
        document.querySelectorAll('.form-group').forEach(el => el.style.display = 'none');

        if (type === 'shelter') {
            document.getElementById('group-name').style.display = 'block';
            document.getElementById('group-address').style.display = 'block';
            document.getElementById('group-capacity').style.display = 'block';
            document.getElementById('group-latitude').style.display = 'block';
            document.getElementById('group-longitude').style.display = 'block';

            if (data) { // Mode Edit
                modalTitle.textContent = 'Edit Shelter';
                editingId = data.shelter_id;
                document.getElementById('name').value = data.name;
                document.getElementById('address').value = data.address;
                document.getElementById('capacity').value = data.capacity;
                document.getElementById('latitude').value = data.latitude;
                document.getElementById('longitude').value = data.longitude;
            } else { // Mode Tambah
                modalTitle.textContent = 'Tambah Shelter Baru';
                editingId = null;
            }
        } else if (type === 'point') {
            document.getElementById('group-placename').style.display = 'block';
            document.getElementById('group-latitude').style.display = 'block';
            document.getElementById('group-longitude').style.display = 'block';
            
            if (data) { // Mode Edit
                modalTitle.textContent = 'Edit Titik Survei';
                editingId = data.id;
                document.getElementById('placename').value = data.nama_tempat;
                document.getElementById('latitude').value = data.latitude;
                document.getElementById('longitude').value = data.longitude;
            } else { // Mode Tambah
                modalTitle.textContent = 'Tambah Titik Baru';
                editingId = null;
            }
        }
        modal.style.display = 'block';
    }

    function closeModal() {
        modal.style.display = 'none';
    }

    function handleFormSubmit(event) {
        event.preventDefault();
        let url = '';
        let body = {};
        
        if (editingType === 'shelter') {
            url = editingId ? `http://localhost:3000/api/shelters/${editingId}` : 'http://localhost:3000/api/shelters';
            body = {
                name: document.getElementById('name').value,
                address: document.getElementById('address').value,
                capacity: document.getElementById('capacity').value,
                latitude: document.getElementById('latitude').value,
                longitude: document.getElementById('longitude').value,
            };
        } else if (editingType === 'point') {
            url = editingId ? `http://localhost:3000/api/titik-survei/${editingId}` : 'http://localhost:3000/api/titik-survei';
            body = {
                nama_tempat: document.getElementById('placename').value,
                latitude: document.getElementById('latitude').value,
                longitude: document.getElementById('longitude').value,
            };
        }

        fetch(url, {
            method: editingId ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
            body: JSON.stringify(body)
        })
        .then(response => response.json())
        .then(data => {
            alert(data.message);
            closeModal();
            loadShelters();
            loadSurveyPoints();
        })
        .catch(error => console.error('Error:', error));
    }

    function deleteData(type, id, name) {
        if (confirm(`Apakah Anda yakin ingin menghapus "${name}"?`)) {
            const url = type === 'shelter' ? `http://localhost:3000/api/shelters/${id}` : `http://localhost:3000/api/titik-survei/${id}`;
            fetch(url, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            })
            .then(response => response.json())
            .then(data => {
                alert(data.message);
                loadShelters();
                loadSurveyPoints();
            })
            .catch(error => console.error('Error:', error));
        }
    }

    function loadShelters() {
        fetch('http://localhost:3000/api/shelters', { headers: { 'Authorization': `Bearer ${token}` } })
        .then(response => response.json())
        .then(shelters => {
            shelterTableBody.innerHTML = '';
            shelters.forEach(shelter => {
                const row = document.createElement('tr');
                row.innerHTML = `<td>${shelter.name}</td><td>${shelter.address}</td><td>${shelter.capacity}</td><td><button class="action-btn btn-edit">Edit</button><button class="action-btn btn-delete">Hapus</button></td>`;
                row.querySelector('.btn-edit').addEventListener('click', () => openModal('shelter', shelter));
                row.querySelector('.btn-delete').addEventListener('click', () => deleteData('shelter', shelter.shelter_id, shelter.name));
                shelterTableBody.appendChild(row);
            });
        }).catch(handleFetchError);
    }

    function loadSurveyPoints() {
        fetch('http://localhost:3000/api/titik-survei/admin', { headers: { 'Authorization': `Bearer ${token}` } })
        .then(response => response.json())
        .then(points => {
            surveyTableBody.innerHTML = '';
            points.forEach(point => {
                const row = document.createElement('tr');
                row.innerHTML = `<td>${point.nama_tempat}</td><td>${point.latitude}</td><td>${point.longitude}</td><td><button class="action-btn btn-edit">Edit</button><button class="action-btn btn-delete">Hapus</button></td>`;
                row.querySelector('.btn-edit').addEventListener('click', () => openModal('point', point));
                row.querySelector('.btn-delete').addEventListener('click', () => deleteData('point', point.id, point.nama_tempat));
                surveyTableBody.appendChild(row);
            });
        }).catch(handleFetchError);
    }

    function handleFetchError(error) {
        console.error('Error:', error);
        alert('Sesi Anda mungkin telah berakhir. Silakan login kembali.');
        localStorage.removeItem('admin-token');
        window.location.href = 'login.html';
    }

    // --- Event Listeners ---
    logoutBtn.addEventListener('click', () => { localStorage.removeItem('admin-token'); alert('Anda telah logout.'); window.location.href = 'login.html'; });
    addShelterBtn.addEventListener('click', () => openModal('shelter'));
    addPointBtn.addEventListener('click', () => openModal('point'));
    closeBtn.addEventListener('click', closeModal);
    window.addEventListener('click', (event) => { if (event.target == modal) closeModal(); });
    dataForm.addEventListener('submit', handleFormSubmit);

    // --- Memuat Data Awal ---
    loadShelters();
    loadSurveyPoints();
});