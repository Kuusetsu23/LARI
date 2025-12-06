// login.js

const loginForm = document.getElementById('login-form');
const errorMessage = document.getElementById('error-message');

loginForm.addEventListener('submit', (event) => {
    // Mencegah form mengirim data dengan cara default (reload halaman)
    event.preventDefault();

    const username = event.target.username.value;
    const password = event.target.password.value;

    // Mengirim data ke API backend
    fetch('http://localhost:3000/api/admin/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username: username, password: password })
    })
    .then(response => response.json())
    .then(data => {
        if (data.token) {
            // Jika login berhasil dan kita mendapatkan token
            errorMessage.textContent = '';
            alert('Login berhasil!');
            
            // Simpan token di browser untuk digunakan nanti
            localStorage.setItem('admin-token', data.token);

            // Arahkan ke halaman dasbor admin (yang akan kita buat selanjutnya)
            window.location.href = 'admin-dashboard.html';

        } else {
            // Jika login gagal (pesan error dari server)
            errorMessage.textContent = data.message || 'Login gagal. Coba lagi.';
        }
    })
    .catch(error => {
        console.error('Error saat login:', error);
        errorMessage.textContent = 'Terjadi kesalahan. Tidak dapat terhubung ke server.';
    });
});