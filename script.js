// ==========================================
// 1. PRELOADER (ANTI-MACET)
// Dieksekusi langsung tanpa menunggu elemen lain selesai dimuat
// ==========================================
setTimeout(() => {
    const preloader = document.getElementById('preloader');
    const bodyMain = document.getElementById('bodyMain');
    
    if (preloader && bodyMain) {
        preloader.classList.add('opacity-0'); // Efek memudar
        setTimeout(() => {
            preloader.style.display = 'none'; // Hapus dari layar
            bodyMain.classList.remove('overflow-hidden'); // Izinkan scroll
        }, 800);
    }
}, 1000); // Tampil maksimal 1 detik

// ==========================================
// FUNGSI LAINNYA
// ==========================================
document.addEventListener('DOMContentLoaded', () => {

    // 2. COUNTDOWN TIMER (WAKTU MUNDUR)
    const daysEl = document.getElementById("days");
    if (daysEl) { // Hanya jalankan timer jika ada elemen timer (mencegah error di halaman register)
        const targetDate = new Date("May 20, 2026 23:59:59").getTime();
        const updateTimer = setInterval(() => {
            const now = new Date().getTime();
            const distance = targetDate - now;

            if (distance < 0) {
                clearInterval(updateTimer);
                daysEl.innerText = "00";
                return;
            }

            const d = Math.floor(distance / (1000 * 60 * 60 * 24));
            const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const s = Math.floor((distance % (1000 * 60)) / 1000);

            daysEl.innerText = d < 10 ? "0" + d : d;
            document.getElementById("hours").innerText = h < 10 ? "0" + h : h;
            document.getElementById("minutes").innerText = m < 10 ? "0" + m : m;
            document.getElementById("seconds").innerText = s < 10 ? "0" + s : s;
        }, 1000);
    }

    // 3. HOVER SOUND EFFECT
    const hoverSound = document.getElementById('hoverSound');
    const interactables = document.querySelectorAll('.interactable');
    interactables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            if(hoverSound) {
                hoverSound.currentTime = 0;
                hoverSound.volume = 0.4;
                hoverSound.play().catch(e => { /* Abaikan jika browser memblokir autoplay audio */ });
            }
        });
    });

    // 4. AGENT / ROLE SHOWCASE (SLIDER INTERAKTIF)
    const roleData = {
        'duelist': { title: 'DUELIST', desc: 'Garda terdepan tim. Bertugas mencari pertarungan pertama dan membuka jalan memasuki area pertahanan lawan.' },
        'sentinel': { title: 'SENTINEL', desc: 'Pakar pertahanan. Mengunci area dan mengawasi flank untuk memastikan keamanan tim dari serangan balik musuh.' },
        'initiator': { title: 'INITIATOR', desc: 'Mengumpulkan informasi dan mengacaukan posisi musuh, membantu tim masuk ke dalam pertempuran dengan keuntungan.' },
        'controller': { title: 'CONTROLLER', desc: 'Memotong pandangan musuh dan memegang kendali atas alur pergerakan di medan tempur menggunakan smoke.' }
    };

    const agentBtns = document.querySelectorAll('.agent-btn');
    const roleTitle = document.getElementById('roleTitle');
    const roleDesc = document.getElementById('roleDesc');
    const roleDisplay = document.getElementById('roleDisplay');

    if (agentBtns.length > 0 && roleTitle) {
        agentBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                agentBtns.forEach(b => {
                    b.classList.remove('border-val-red', 'bg-val-red/10', 'text-white');
                    b.classList.add('border-gray-700', 'text-gray-400');
                });
                roleDisplay.style.opacity = '0';
                btn.classList.remove('border-gray-700', 'text-gray-400');
                btn.classList.add('border-val-red', 'bg-val-red/10', 'text-white');

                setTimeout(() => {
                    const role = btn.getAttribute('data-role');
                    roleTitle.innerText = roleData[role].title;
                    roleDesc.innerText = roleData[role].desc;
                    roleDisplay.style.opacity = '1';
                }, 300);
            });
        });
    }

    // 5. FAQ ACCORDION (TANYA JAWAB)
    const faqBoxes = document.querySelectorAll('.faq-box');
    faqBoxes.forEach(box => {
        const toggleBtn = box.querySelector('.faq-toggle');
        const content = box.querySelector('.faq-content');
        const icon = box.querySelector('.faq-icon');

        toggleBtn.addEventListener('click', () => {
            content.classList.toggle('hidden');
            icon.classList.toggle('rotate-180');
        });
    });

    // 6. CUSTOM AUDIO PLAYER (Media)
    const audio = document.getElementById('audioAnthem');
    const playBtn = document.getElementById('playBtn');
    const playIcon = document.getElementById('playIcon');
    const pauseIcon = document.getElementById('pauseIcon');
    const progressBar = document.getElementById('progressBar');
    const progressContainer = document.getElementById('progressContainer');
    const timeDisplay = document.getElementById('timeDisplay');

    if (audio && playBtn) {
        playBtn.addEventListener('click', () => {
            if (audio.paused) {
                audio.play();
                playIcon.classList.add('hidden'); pauseIcon.classList.remove('hidden');
            } else {
                audio.pause();
                playIcon.classList.remove('hidden'); pauseIcon.classList.add('hidden');
            }
        });

        audio.addEventListener('timeupdate', () => {
            if (!isNaN(audio.duration)) {
                const percent = (audio.currentTime / audio.duration) * 100;
                progressBar.style.width = percent + '%';
                let m = Math.floor(audio.currentTime / 60);
                let s = Math.floor(audio.currentTime % 60);
                timeDisplay.innerText = `${m}:${s < 10 ? '0'+s : s}`;
            }
        });

        progressContainer.addEventListener('click', (e) => {
            audio.currentTime = (e.offsetX / progressContainer.clientWidth) * audio.duration;
        });
        
        audio.addEventListener('ended', () => {
            playIcon.classList.remove('hidden'); pauseIcon.classList.add('hidden');
            progressBar.style.width = '0%'; timeDisplay.innerText = '0:00';
        });
    }
    
    // Navbar Mobile Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
    }

    // 7. FORM: LIVE PREVIEW NAMA TIM
    const inputNamaTim = document.getElementById('namaTim');
    const previewTim = document.getElementById('previewTim');
    if (inputNamaTim && previewTim) {
        inputNamaTim.addEventListener('input', (e) => {
            const teks = e.target.value.trim();
            if (teks.length > 0) {
                previewTim.innerText = teks.toUpperCase();
                previewTim.classList.remove('animate-pulse'); 
            } else {
                previewTim.innerText = "TIM";
                previewTim.classList.add('animate-pulse');
            }
        });
    }

    // 8. FORM: SWEETALERT SUBMISSION
    const formDaftar = document.getElementById("formDaftar");
    const btnSubmit = document.getElementById("btnSubmit");
    if (formDaftar) {
        formDaftar.addEventListener("submit", function(e) {
            e.preventDefault(); 
            const originalText = btnSubmit.innerText;
            btnSubmit.innerText = "MENYAMBUNGKAN KE SERVER...";
            
            setTimeout(() => {
                Swal.fire({
                    title: 'PROTOKOL BERHASIL!',
                    text: `Tim ${inputNamaTim.value.toUpperCase()} telah terdaftar di sistem. Siapkan agen terbaikmu!`,
                    icon: 'success',
                    color: '#ece8e1',
                    background: '#0f1923',
                    confirmButtonColor: '#ff4655',
                    confirmButtonText: 'TUTUP PENGUMUMAN'
                });
                
                this.reset(); 
                if (previewTim) {
                    previewTim.innerText = "TIM";
                    previewTim.classList.add('animate-pulse');
                }
                btnSubmit.innerText = originalText; 
            }, 600); 
        });
    }

    // ==========================================
    // 9. MOUSE TRAIL (JEJAK KURSOR TAKTIS)
    // ==========================================
    const trail = document.getElementById('mouseTrail');
    const glow = document.getElementById('mouseGlow');
    
    if (trail && glow) {
        document.addEventListener('mousemove', (e) => {
            const x = e.clientX;
            const y = e.clientY;
            trail.style.left = `${x}px`;
            trail.style.top = `${y}px`;
            glow.style.left = `${x}px`;
            glow.style.top = `${y}px`;
        });
    }

    // ==========================================
    // 10. MAP BAN SIMULATOR LOGIC
    // ==========================================
    const maps = document.querySelectorAll('.map-item');
    maps.forEach(map => {
        map.addEventListener('click', () => {
            const status = map.getAttribute('data-status');
            
            // Siklus klik: Neutral -> Ban -> Pick -> Neutral
            if (status === 'neutral') {
                map.setAttribute('data-status', 'ban');
            } else if (status === 'ban') {
                map.setAttribute('data-status', 'pick');
            } else {
                map.setAttribute('data-status', 'neutral');
            }
        });
    });
// ==========================================
    // 11. EASTER EGG (KODE RAHASIA: "RAZE" & "JETT")
    // ==========================================
    let pressedKeys = [];
    let isEasterEggPlaying = false; 
    let isJettFirstSound = true; // Variabel pengingat giliran

    const razeAudio = document.getElementById('razeAudio');
    const jettAudio1 = document.getElementById('jettAudio1');
    const jettAudio2 = document.getElementById('jettAudio2');

    window.addEventListener('keydown', (e) => {
        if (isEasterEggPlaying) return;
        if (e.key.length > 1) return;

        pressedKeys.push(e.key.toLowerCase());
        
        if (pressedKeys.length > 10) {
            pressedKeys.shift(); 
        }

        const typedWord = pressedKeys.join('');

        // --- 💥 EASTER EGG 1: RAZE ---
        if (typedWord.includes('raze')) {
            isEasterEggPlaying = true; 
            if(razeAudio) {
                razeAudio.currentTime = 0;
                razeAudio.play().catch(e => {});
            }
            document.body.classList.add('shake-active');
            setTimeout(() => document.body.classList.remove('shake-active'), 500);
            
            Swal.fire({
                title: 'FIRE IN THE HOLE!',
                imageUrl: 'https://media1.tenor.com/m/05jk5zZrYs8AAAAC/valorant-raze.gif',
                imageWidth: 400, imageHeight: 250,
                background: '#0f1923', color: '#ff4655',
                showConfirmButton: false, timer: 2500,
                backdrop: `rgba(255, 70, 85, 0.4)`
            }).then(() => { isEasterEggPlaying = false; });
            pressedKeys = []; 
        }

        // --- 🌪️ EASTER EGG 2: JETT (DUAL SOUND & DUAL GIF) ---
        else if (typedWord.includes('jett')) {
            isEasterEggPlaying = true; 
            
            // Siapkan variabel untuk menampung data yang akan berubah
            let currentSound;
            let currentGif;
            let imgW, imgH;

            if (isJettFirstSound) {
                // Pilihan 1: Suara "Watch This" + GIF Meme Joget
                currentSound = jettAudio1;
                currentGif = 'https://media1.tenor.com/m/LW7HGXDCRrwAAAAd/valorant-meme.gif';
                imgW = 350; imgH = 400; // Ukuran potret untuk meme
            } else {
                // Pilihan 2: Suara "Woohoo!" + GIF Dash/Angin
                currentSound = jettAudio2;
                currentGif = 'https://media.tenor.com/MceDv7hX2R4AAAAj/valorant-meme.gif';
                imgW = 400; imgH = 250; // Ukuran lanskap untuk animasi dash
            }

            // Putar suara yang terpilih
            if(currentSound) {
                currentSound.currentTime = 0;
                currentSound.play().catch(e => {});
            }

            // Animasi Layar Melesat
            document.body.classList.add('dash-active');
            setTimeout(() => document.body.classList.remove('dash-active'), 300);
            
            // Munculkan Popup dengan gambar yang terpilih
            Swal.fire({
                title: 'WATCH THIS!',
                imageUrl: currentGif, 
                imageWidth: imgW, 
                imageHeight: imgH, 
                imageAlt: 'Jett Easter Egg',
                background: '#0f1923', 
                color: '#00e5ff', 
                showConfirmButton: false, 
                timer: 3000,
                backdrop: `rgba(0, 229, 255, 0.3)` 
            }).then(() => {
                isEasterEggPlaying = false; 
            });

            // Ganti giliran untuk pemanggilan berikutnya
            isJettFirstSound = !isJettFirstSound;
            pressedKeys = []; 
        }
    });

});