/* ========================================================
   script.js — Proposal Page Logic
======================================================== */

// ── State ────────────────────────────────────────────────
let noClickCount = 0;

const noMessages = [
    "Come on… are you sure? 🥺",
    "Please reconsider…",
    "My heart is breaking 💔",
    "But I love you so much!",
    "One more try?",
    "Pretty please? 🌹",
    "You know you want to say yes…",
    "I'll wait forever ♾️",
    "The button keeps running because it's scared of goodbye 😢",
    "Okay okay… it won't stop though 😅",
];

// ── Stars ────────────────────────────────────────────────
(function createStars() {
    const container = document.getElementById('stars');
    const count = 140;
    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        const size = Math.random() * 2.5 + 0.5;
        const maxOp = (Math.random() * 0.5 + 0.3).toFixed(2);
        const dur = (Math.random() * 3 + 2).toFixed(1) + 's';
        const delay = (Math.random() * 5).toFixed(2) + 's';
        star.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            --dur: ${dur};
            --max-op: ${maxOp};
            animation-delay: ${delay};
        `;
        container.appendChild(star);
    }
})();

// ── Petal Canvas ─────────────────────────────────────────
(function initPetals() {
    const canvas = document.getElementById('petalCanvas');
    const ctx = canvas.getContext('2d');
    let petals = [];

    function resize() {
        canvas.width  = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const PETAL_EMOJI = ['🌸', '🌺', '🌹', '✿'];

    function spawnPetal() {
        return {
            x: Math.random() * canvas.width,
            y: -30,
            size: Math.random() * 16 + 10,
            speedY: Math.random() * 1.2 + 0.4,
            speedX: (Math.random() - 0.5) * 0.8,
            rotation: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.04,
            opacity: Math.random() * 0.4 + 0.25,
            emoji: PETAL_EMOJI[Math.floor(Math.random() * PETAL_EMOJI.length)],
        };
    }

    for (let i = 0; i < 18; i++) {
        const p = spawnPetal();
        p.y = Math.random() * window.innerHeight;
        petals.push(p);
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        petals.forEach(p => {
            ctx.save();
            ctx.globalAlpha = p.opacity;
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);
            ctx.font = `${p.size}px serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(p.emoji, 0, 0);
            ctx.restore();

            p.y  += p.speedY;
            p.x  += p.speedX + Math.sin(p.y * 0.02) * 0.3;
            p.rotation += p.rotSpeed;

            if (p.y > canvas.height + 40) {
                Object.assign(p, spawnPetal());
            }
        });

        requestAnimationFrame(draw);
    }

    draw();

    // Add more petals periodically
    setInterval(() => {
        if (petals.length < 28) petals.push(spawnPetal());
    }, 1400);
})();

// ── No Button Logic ───────────────────────────────────────
function moveButton() {
    const btn = document.getElementById('noBtn');
    const counter = document.getElementById('noCounter');

    // Increment counter
    noClickCount++;

    // Update counter text
    if (noClickCount <= noMessages.length) {
        counter.textContent = noMessages[noClickCount - 1];
    }

    // Calculate safe bounds (avoid going off-screen)
    const margin = 80;
    const maxX = window.innerWidth  - btn.offsetWidth  - margin;
    const maxY = window.innerHeight - btn.offsetHeight - margin;

    const x = Math.max(margin, Math.random() * maxX);
    const y = Math.max(margin, Math.random() * maxY);

    btn.style.position = 'fixed';
    btn.style.left     = `${x}px`;
    btn.style.top      = `${y}px`;
    btn.style.zIndex   = '50';

    // Make yes button grow slightly
    const yesBtn = document.getElementById('yesBtn');
    const scale  = Math.min(1 + noClickCount * 0.06, 1.5);
    yesBtn.style.transform = `scale(${scale})`;
}

// ── Accept Proposal ───────────────────────────────────────
function acceptProposal() {
    // Launch the yes screen
    const yesScreen = document.getElementById('yesScreen');
    yesScreen.classList.remove('hidden');

    // Burst hearts
    launchHeartsBurst();
}

function launchHeartsBurst() {
    const container = document.getElementById('heartsBurst');
    const heartEmojis = ['❤️', '💕', '💖', '💗', '💓', '💞', '🌹', '💍'];
    const count = 60;

    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const el = document.createElement('div');
            el.className = 'burst-heart';

            const emoji = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            const size  = (Math.random() * 28 + 14).toFixed(0) + 'px';
            const dur   = (Math.random() * 1.8 + 1.2).toFixed(2) + 's';
            const x     = (Math.random() * window.innerWidth).toFixed(0);
            const startY= (Math.random() * window.innerHeight).toFixed(0);
            const flyY  = '-' + (Math.random() * 500 + 200).toFixed(0) + 'px';
            const flyX  = ((Math.random() - 0.5) * 300).toFixed(0) + 'px';
            const rot   = ((Math.random() - 0.5) * 60).toFixed(0) + 'deg';
            const rot2  = ((Math.random() - 0.5) * 60).toFixed(0) + 'deg';

            el.style.cssText = `
                left: ${x}px;
                top: ${startY}px;
                --size: ${size};
                --dur: ${dur};
                --y: ${flyY};
                --x: ${flyX};
                --rot: ${rot};
                --rot2: ${rot2};
                animation-delay: ${(Math.random() * 0.8).toFixed(2)}s;
            `;
            el.textContent = emoji;
            container.appendChild(el);

            // Clean up after animation
            setTimeout(() => el.remove(), parseFloat(dur) * 1000 + 1000);
        }, i * 60);
    }

    // Re-launch bursts every 3s
    setInterval(launchHeartsBurst, 3500);
}
