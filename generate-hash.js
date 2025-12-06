// generate-hash.js
const bcrypt = require('bcryptjs');

const plainPassword = 'admin123';
const saltRounds = 10;

bcrypt.hash(plainPassword, saltRounds, (err, hash) => {
    if (err) {
        console.error("Gagal membuat hash:", err);
        return;
    }

    console.log("Password Asli:", plainPassword);
    console.log("\n--- HASH BARU (Salin semua teks di bawah ini) ---");
    console.log(hash);
    console.log("-------------------------------------------------");
});