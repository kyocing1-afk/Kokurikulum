document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Selektor Element ---
    const mainNav = document.getElementById('main-nav');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = mainNav.querySelectorAll('a');
    const audio = document.getElementById('background-audio');
    const audioToggle = document.getElementById('audio-toggle');
    const audioIcon = audioToggle.querySelector('i');
    
    // Semua elemen yang akan dianimasikan saat scroll
    const animatedElements = document.querySelectorAll('.fade-in, .slide-up, .zoom-in');
    
    // --- 2. Navigasi Mobile (Hamburger Toggle) ---
    hamburger.addEventListener('click', () => {
        mainNav.classList.toggle('nav-open');
        hamburger.classList.toggle('is-active');
    });

    // Tutup menu saat link diklik (Scroll-to-Section Halus & Mobile)
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            // Scroll Halus
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - (window.innerWidth > 768 ? 80 : 0), // Kompensasi header
                    behavior: 'smooth'
                });
            }

            // Tutup menu di mobile setelah klik
            if (window.innerWidth <= 768) {
                mainNav.classList.remove('nav-open');
                hamburger.classList.remove('is-active');
            }
        });
    });

    // --- 3. Audio Player (Play/Pause) ---
    let isPlaying = false;
    audio.volume = 0.2; // Volume lembut
    
    audioToggle.addEventListener('click', () => {
        if (isPlaying) {
            audio.pause();
            audioIcon.classList.remove('fa-volume-up');
            audioIcon.classList.add('fa-volume-mute');
        } else {
            audio.play().catch(error => {
                // Autoplay block: Tampilkan pesan jika browser memblokir autoplay
                console.log("Autoplay diblokir. Klik lagi untuk memutar.");
                alert("Browser memblokir autoplay. Klik ikon musik sekali lagi untuk memutar.");
            });
            audioIcon.classList.remove('fa-volume-mute');
            audioIcon.classList.add('fa-volume-up');
        }
        isPlaying = !isPlaying;
    });

    // --- 4. Animasi Scroll (Intersection Observer) ---

    // Konfigurasi Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2 // Elemen terlihat 20% sebelum animasi dipicu
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Hentikan observasi setelah animasi
            }
        });
    }, observerOptions);

    // Terapkan observer ke setiap elemen animasi
    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // --- 5. Efek Galeri (Zoom-in pada hover sudah di CSS, ini untuk logika tambahan jika ada) ---
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        // Contoh: Tambahkan efek visual saat mouse masuk/keluar
        item.addEventListener('mouseenter', () => {
            item.style.boxShadow = '0 0 25px rgba(255, 199, 44, 1), 0 5px 20px rgba(0, 0, 0, 0.3)';
            item.style.transitionDuration = '0.3s';
        });

        item.addEventListener('mouseleave', () => {
            item.style.boxShadow = '0 0 15px rgba(255, 199, 44, 0.7), 0 5px 20px rgba(0, 0, 0, 0.2)'; // Kembali ke gaya hover CSS
        });
    });
});