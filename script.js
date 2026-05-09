// Sequence Texts
const bootTextLines = [
    "> SYSTEM INITIALIZATION...",
    "> INITIALIZING MODULES...",
    "> ESTABLISHING NEURAL LINK...",
    "> ANALYZING SUBJECT...",
    "> SUBJECT DETECTED.",
    "> MATCH FOUND. LOADING INTERFACE..."
];

// Elements
const bootScreen = document.getElementById('boot-screen');
const bootTextContainer = document.getElementById('boot-text');
const mainContent = document.getElementById('main-content');
const body = document.body;

// 1. Boot Sequence Logic
async function runBootSequence() {
    for (let line of bootTextLines) {
        const p = document.createElement('p');
        bootTextContainer.appendChild(p);
        
        for (let i = 0; i < line.length; i++) {
            p.innerHTML += line.charAt(i);
            await new Promise(r => setTimeout(r, 15 + Math.random() * 25)); // Realistic typing
        }
        await new Promise(r => setTimeout(r, 350)); // Delay between lines
    }
    
    // Show Uiverse Cyberpunk Button after typing
    const startBtn = document.getElementById('start-btn');
    startBtn.style.display = 'block';
    
    startBtn.addEventListener('click', () => {
        bootScreen.classList.add('hidden');
        setTimeout(() => {
            bootScreen.style.display = 'none';
            mainContent.classList.remove('hidden');
            initScrollObserver();
        }, 1500); // Wait for fade out transition
    });
}

window.addEventListener('load', () => {
    setTimeout(runBootSequence, 600);
});

// 2. Mouse Glow Tracking
const mouseGlow = document.getElementById('mouse-glow');
document.addEventListener('mousemove', (e) => {
    mouseGlow.style.left = `${e.clientX}px`;
    mouseGlow.style.top = `${e.clientY}px`;
});

// 3. Cinematic Canvas Particles
const canvas = document.querySelector('#particle-canvas canvas') || document.createElement('canvas');
if (!document.querySelector('#particle-canvas canvas')) {
    document.getElementById('particle-canvas').appendChild(canvas);
}
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.size = Math.random() * 1.5 + 0.5;
        this.baseAlpha = Math.random() * 0.5 + 0.1;
    }
    
    update() {
        this.x += this.vx;
        this.y += this.vy;
        
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }
    
    draw(colorRgb) {
        ctx.fillStyle = `rgba(${colorRgb}, ${this.baseAlpha})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

for (let i = 0; i < 70; i++) particles.push(new Particle());

let currentParticleColor = '0, 255, 204'; // Starts Cyan

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw(currentParticleColor);
    });
    requestAnimationFrame(animateParticles);
}
animateParticles();

// 4. Typewriter Effect
async function typewriteElement(el, text) {
    if (el.classList.contains('typed')) return;
    el.classList.add('typed');
    el.innerHTML = '';
    
    // Human text types slightly slower and smoother
    let isHumanizing = el.classList.contains('humanizing-text');
    let baseDelay = isHumanizing ? 50 : 25; 
    
    for (let i = 0; i < text.length; i++) {
        el.innerHTML += text.charAt(i);
        let delay = baseDelay + (Math.random() * 20);
        
        // Pause at punctuation marks
        if (text.charAt(i) === '.' || text.charAt(i) === ',' || text.charAt(i) === ':') {
            delay += 350; 
        }
        await new Promise(r => setTimeout(r, delay));
    }
}

// 5. Scroll Intersection Observer for Story Progression
function initScrollObserver() {
    const sections = document.querySelectorAll('.panel');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const section = entry.target;
                
                // Trigger Typewriter Animation
                const typer = section.querySelector('.typewriter');
                if (typer) {
                    setTimeout(() => {
                        typewriteElement(typer, typer.getAttribute('data-text'));
                    }, 400); // Small cinematic delay before typing
                }
                
                // State Machine for Atmospheric Changes
                if (section.id === 'section-4') {
                    // Transition phase (Warming up)
                    body.className = 'phase-transition';
                    currentParticleColor = '255, 170, 0'; // Warm orange
                } else if (section.id === 'section-5') {
                    // Fully Human phase
                    body.className = 'phase-human';
                    currentParticleColor = '255, 209, 163'; // Soft peach/white
                    
                    const finalFades = section.querySelectorAll('.fade-in-text');
                    finalFades.forEach(el => {
                        setTimeout(() => el.classList.add('visible'), 1200);
                    });
                } else {
                    // AI Phase (Cold)
                    body.className = 'phase-ai';
                    currentParticleColor = '0, 255, 204'; // Cyan
                }
            }
        });
    }, { threshold: 0.55 }); // Triggers when section is 55% visible

    sections.forEach(sec => observer.observe(sec));
}

// 6. 3D Hover Card Logic
const cardContainer = document.getElementById('subject-card');
const cardInner = cardContainer?.querySelector('.card-inner');
const cardGlare = cardContainer?.querySelector('.card-glare');

if (cardContainer && cardInner) {
    cardContainer.addEventListener('mousemove', (e) => {
        const rect = cardContainer.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -15; // Max 15deg
        const rotateY = ((x - centerX) / centerX) * 15;
        
        cardInner.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        
        if (cardGlare) {
            cardGlare.style.opacity = '1';
            cardGlare.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.4), transparent 60%)`;
        }
    });


    cardContainer.addEventListener('mouseleave', () => {
        cardInner.style.transform = `rotateX(0deg) rotateY(0deg)`;
        cardInner.style.transition = `transform 0.5s ease`;
        if (cardGlare) {
            cardGlare.style.opacity = '0';
        }
        
        setTimeout(() => {
            cardInner.style.transition = `transform 0.1s ease`;
        }, 500);
    });
}

// 7. Expanding Accordion Gallery Logic
const galleryPanels = document.querySelectorAll('.gallery-panel');
galleryPanels.forEach(panel => {
    panel.addEventListener('mouseenter', () => {
        removeActiveClasses();
        panel.classList.add('active');
    });
    panel.addEventListener('click', () => {
        removeActiveClasses();
        panel.classList.add('active');
    });
});

function removeActiveClasses() {
    galleryPanels.forEach(panel => {
        panel.classList.remove('active');
    });
}

// 8. Music Player Logic
const music = document.getElementById('bg-music');
const musicCard = document.getElementById('music-player-card');
const playPauseBtn = document.getElementById('play-pause-btn');
const progressFill = document.getElementById('progress-fill');
const progressHandle = document.getElementById('progress-handle');
const currentTimeEl = document.getElementById('current-time');
const durationTimeEl = document.getElementById('duration-time');

function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
}

function updateMusicUI() {
    if (music.paused) {
        musicCard.classList.remove('playing');
        musicCard.classList.add('paused');
    } else {
        musicCard.classList.remove('paused');
        musicCard.classList.add('playing');
    }
}

function initMusic() {
    // Show music player card when system starts
    musicCard.classList.add('visible');
    
    // Initial UI state
    updateMusicUI();

    playPauseBtn.addEventListener('click', () => {
        if (music.paused) {
            music.play();
        } else {
            music.pause();
        }
        updateMusicUI();
    });

    music.addEventListener('timeupdate', () => {
        const progress = (music.currentTime / music.duration) * 100;
        progressFill.style.width = `${progress}%`;
        progressHandle.style.left = `${progress}%`;
        currentTimeEl.textContent = formatTime(music.currentTime);
    });

    music.addEventListener('loadedmetadata', () => {
        durationTimeEl.textContent = formatTime(music.duration);
    });
}

// Update start button listener to include music
const startBtn = document.getElementById('start-btn');
if (startBtn) {
    startBtn.addEventListener('click', () => {
        // ... existing logic is already in the original listener above, 
        // but I will add another listener or modify the existing one.
        // Since I'm appending, I'll just rely on adding a new listener for music.
        music.play().then(() => {
            initMusic();
        }).catch(err => {
            console.log("Autoplay blocked, showing card for manual play");
            initMusic();
        });
    });
}
