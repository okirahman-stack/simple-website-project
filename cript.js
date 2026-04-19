// Menambahkan event listener pada form
document.querySelector('form').addEventListener('submit', function(e) {
    // Ambil nilai nama
    const nama = document.querySelector('input[name="nama"]').value;
    
    // Tampilkan pesan sukses sederhana
    alert("Halo " + nama + ", data kamu berhasil dikirim ke sistem Unsub!");
});

// Efek sederhana saat input fokus
const inputs = document.querySelectorAll('input[type="text"], textarea');
inputs.forEach(input => {
    input.addEventListener('focus', () => {
        input.style.backgroundColor = '#f0f8ff';
    });
    input.addEventListener('blur', () => {
        input.style.backgroundColor = '#ffffff';
    });
});