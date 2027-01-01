// JavaScript untuk interaksi form dan validasi
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('dataForm');
    
    // Validasi form sebelum submit
    form.addEventListener('submit', function(e) {
        const nama = document.getElementById('nama').value.trim();
        const email = document.getElementById('email').value.trim();
        
        if (!nama || !email) {
            e.preventDefault();
            showMessage('Harap isi semua field!', 'error');
            return false;
        }
        
        // Validasi email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            e.preventDefault();
            showMessage('Format email tidak valid!', 'error');
            return false;
        }
        
        console.log('Form submitted successfully');
    });
    
    // Fungsi untuk menampilkan pesan
    function showMessage(message, type) {
        const existingMessage = document.querySelector('.message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.textContent = message;
        
        const formSection = document.getElementById('form-section');
        formSection.insertBefore(messageDiv, formSection.firstChild);
        
        // Auto hide setelah 5 detik
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }
    
    // Animasi smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    console.log('JavaScript loaded successfully');
});
