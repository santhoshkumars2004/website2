/* ============================
   VALENTINE'S DAY WEBSITE – JS
   ============================ */

// ── Elements ──
const pageQuestion = document.getElementById('pageQuestion');
const pageYes = document.getElementById('pageYes');
const btnNo = document.getElementById('btnNo');
const btnYes = document.getElementById('btnYes');
const hintText = document.getElementById('hintText');
const heartsBg = document.getElementById('heartsBg');
const burstContainer = document.getElementById('burstContainer');
const confettiCanvas = document.getElementById('confettiCanvas');
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const musicLabel = document.getElementById('musicLabel');

// ── State ──
let noAttempts = 0;
let isPlaying = false;

const noHints = [
    "Oops! The button ran away 😜",
    "You can't catch it! 😂",
    "Try the other button instead... 💖",
    "It really doesn't want to be clicked! 🏃‍♂️",
    "Nice try! But the answer is Yes 😘",
    "Stop teasing and say Yes! 🥺",
    "The button is too fast for you 💨",
    "Come on, you know you want to say Yes! 💕",
];

// ── Initialize ──
document.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();
    setupNoButton();
});

// ── Floating Hearts Background ──
function createFloatingHearts() {
    const hearts = ['💕', '💗', '💖', '❤️', '💘', '💝', '✨', '🌸', '💐', '🦋'];
    const count = window.innerWidth < 768 ? 15 : 25;

    for (let i = 0; i < count; i++) {
        const heart = document.createElement('span');
        heart.className = 'floating-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (0.8 + Math.random() * 1.5) + 'rem';
        heart.style.animationDuration = (8 + Math.random() * 12) + 's';
        heart.style.animationDelay = (Math.random() * 10) + 's';
        heart.style.filter = `blur(${Math.random() * 1.5}px)`;
        heartsBg.appendChild(heart);
    }
}

// ── No Button – Continuously Roaming ──
function setupNoButton() {
    if (!btnNo) return;

    // Starting position
    let posX = Math.random() * (window.innerWidth - 160);
    let posY = Math.random() * (window.innerHeight - 60);
    let targetX = posX;
    let targetY = posY;
    const speed = 1.5; // pixels per frame

    btnNo.style.left = posX + 'px';
    btnNo.style.top = posY + 'px';
    btnNo.style.transition = 'none';
    btnNo.style.pointerEvents = 'none'; // Can't be clicked at all

    function pickNewTarget() {
        const margin = 20;
        const btnW = btnNo.offsetWidth || 150;
        const btnH = btnNo.offsetHeight || 50;
        targetX = margin + Math.random() * (window.innerWidth - btnW - margin * 2);
        targetY = margin + Math.random() * (window.innerHeight - btnH - margin * 2);
    }

    function animate() {
        const dx = targetX - posX;
        const dy = targetY - posY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 5) {
            pickNewTarget();
        } else {
            posX += (dx / dist) * speed;
            posY += (dy / dist) * speed;
        }

        btnNo.style.left = posX + 'px';
        btnNo.style.top = posY + 'px';

        requestAnimationFrame(animate);
    }

    pickNewTarget();
    requestAnimationFrame(animate);

    // Show hint after a moment
    setTimeout(() => {
        hintText.textContent = "You can't catch the No button! 😜💨";
        hintText.classList.add('visible');
    }, 2000);
}

// ── Yes Button – Transition to Page 2 ──
function sayYes() {
    // Add tap feedback
    btnYes.style.transform = 'scale(0.95)';
    setTimeout(() => {
        btnYes.style.transform = 'scale(1.1)';
    }, 150);

    // Transition after short delay
    setTimeout(() => {
        pageQuestion.classList.remove('active');

        setTimeout(() => {
            pageYes.classList.add('active');
            launchCelebration();
        }, 400);
    }, 500);
}

// ── Celebration Effects ──
function launchCelebration() {
    burstHearts();
    startConfetti();
    createFloatingElements();
    revealLetterLines();
    createSparkles();
}

// Burst Hearts from center
function burstHearts() {
    const emojis = ['❤️', '💖', '💗', '💕', '💘', '💝', '🌹', '✨'];
    const count = 30;

    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const heart = document.createElement('span');
            heart.className = 'burst-heart';
            heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];

            const angle = (Math.PI * 2 / count) * i + Math.random() * 0.5;
            const distance = 200 + Math.random() * 400;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance - 200;
            const rot = Math.random() * 720 - 360;

            heart.style.left = '50%';
            heart.style.top = '35%';
            heart.style.setProperty('--tx', tx + 'px');
            heart.style.setProperty('--ty', ty + 'px');
            heart.style.setProperty('--rot', rot + 'deg');
            heart.style.fontSize = (1.5 + Math.random() * 1.5) + 'rem';

            burstContainer.appendChild(heart);

            setTimeout(() => heart.remove(), 2500);
        }, i * 50);
    }
}

// Confetti Animation
function startConfetti() {
    const ctx = confettiCanvas.getContext('2d');
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;

    const confettis = [];
    const colors = [
        '#ff4081', '#ff6b9d', '#e91e63', '#ff8fbf',
        '#ffd4c4', '#e8d5f5', '#c9a3e2', '#ff9cbb',
        '#ffc1e3', '#ffeb3b', '#ff5722'
    ];

    // Create confetti pieces
    for (let i = 0; i < 120; i++) {
        confettis.push({
            x: Math.random() * confettiCanvas.width,
            y: -20 - Math.random() * confettiCanvas.height,
            w: 6 + Math.random() * 6,
            h: 4 + Math.random() * 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            vx: (Math.random() - 0.5) * 3,
            vy: 2 + Math.random() * 4,
            rotation: Math.random() * 360,
            rotSpeed: (Math.random() - 0.5) * 10,
            opacity: 0.8 + Math.random() * 0.2
        });
    }

    let frame = 0;
    const maxFrames = 300; // ~5 seconds at 60fps

    function animate() {
        frame++;
        if (frame > maxFrames) {
            ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
            return;
        }

        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

        // Fade out near end
        const fadeStart = maxFrames - 60;
        const globalAlpha = frame > fadeStart ? (maxFrames - frame) / 60 : 1;

        confettis.forEach(c => {
            c.x += c.vx;
            c.y += c.vy;
            c.vy += 0.03; // gravity
            c.rotation += c.rotSpeed;
            c.vx *= 0.999;

            // Wobble
            c.x += Math.sin(frame * 0.05 + c.rotation) * 0.5;

            ctx.save();
            ctx.globalAlpha = c.opacity * globalAlpha;
            ctx.translate(c.x, c.y);
            ctx.rotate((c.rotation * Math.PI) / 180);
            ctx.fillStyle = c.color;
            ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
            ctx.restore();
        });

        requestAnimationFrame(animate);
    }

    animate();

    // Handle window resize
    const resizeHandler = () => {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resizeHandler);
}

// Floating romantic elements on page 2
function createFloatingElements() {
    const floatingContainer = document.getElementById('floatingElements');
    const elements = ['🌹', '💗', '✨', '🌸', '💐', '🦋', '🌷', '💫', '⭐', '🎀'];
    const count = window.innerWidth < 768 ? 12 : 20;

    for (let i = 0; i < count; i++) {
        const el = document.createElement('span');
        el.className = 'float-element';
        el.textContent = elements[Math.floor(Math.random() * elements.length)];
        el.style.left = Math.random() * 100 + '%';
        el.style.fontSize = (1 + Math.random() * 1.5) + 'rem';
        el.style.animationDuration = (10 + Math.random() * 15) + 's';
        el.style.animationDelay = (Math.random() * 8) + 's';
        floatingContainer.appendChild(el);
    }
}

// Reveal love letter lines one by one
function revealLetterLines() {
    const lines = document.querySelectorAll('.letter-line');
    lines.forEach((line, i) => {
        setTimeout(() => {
            line.classList.add('revealed');
        }, 2000 + i * 600);
    });
}

// Sparkles across the page
function createSparkles() {
    const interval = setInterval(() => {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = Math.random() * 100 + 'vw';
        sparkle.style.top = Math.random() * 100 + 'vh';
        sparkle.style.width = (4 + Math.random() * 6) + 'px';
        sparkle.style.height = sparkle.style.width;
        sparkle.style.background = `hsl(${330 + Math.random() * 60}, 100%, ${80 + Math.random() * 20}%)`;
        document.body.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), 1500);
    }, 200);

    // Stop after 10 seconds
    setTimeout(() => clearInterval(interval), 10000);
}

// ── Go To Journey Page ──
function goToJourney() {
    window.location.href = "quiz.html";
}

// ── Music Toggle ──
function toggleMusic() {
    if (isPlaying) {
        bgMusic.pause();
        musicLabel.textContent = 'Play Music';
        musicToggle.classList.remove('playing');
    } else {
        bgMusic.volume = 0.4;
        bgMusic.play().catch(() => {
            musicLabel.textContent = 'Unavailable';
        });
        musicLabel.textContent = 'Pause Music';
        musicToggle.classList.add('playing');
    }
    isPlaying = !isPlaying;
}


