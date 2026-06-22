/* ========================================================
   success.js — She Said Yes! Page Logic
======================================================== */

// ── Stars ────────────────────────────────────────────────
(function createStars() {
    const container = document.getElementById('stars');
    for (let i = 0; i < 150; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        const size   = Math.random() * 2.5 + 0.5;
        const maxOp  = (Math.random() * 0.5 + 0.3).toFixed(2);
        const dur    = (Math.random() * 3 + 2).toFixed(1) + 's';
        const delay  = (Math.random() * 5).toFixed(2) + 's';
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
    const ctx    = canvas.getContext('2d');
    let petals   = [];

    function resize() {
        canvas.width  = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const EMOJIS = ['🌸', '🌺', '🌹', '✿', '💖'];

    function spawnPetal() {
        return {
            x: Math.random() * canvas.width,
            y: -30,
            size: Math.random() * 18 + 10,
            speedY: Math.random() * 1.2 + 0.4,
            speedX: (Math.random() - 0.5) * 0.8,
            rotation: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.04,
            opacity: Math.random() * 0.4 + 0.25,
            emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
        };
    }

    for (let i = 0; i < 22; i++) {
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
            ctx.font         = `${p.size}px serif`;
            ctx.textAlign    = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(p.emoji, 0, 0);
            ctx.restore();

            p.y  += p.speedY;
            p.x  += p.speedX + Math.sin(p.y * 0.02) * 0.3;
            p.rotation += p.rotSpeed;

            if (p.y > canvas.height + 40) Object.assign(p, spawnPetal());
        });
        requestAnimationFrame(draw);
    }
    draw();

    setInterval(() => {
        if (petals.length < 32) petals.push(spawnPetal());
    }, 1200);
})();

// ── Heart Burst ───────────────────────────────────────────
function launchHeartsBurst() {
    const container  = document.getElementById('heartsBurst');
    const heartEmojis = ['❤️', '💕', '💖', '💗', '💓', '💞', '🌹', '💍', '✨'];
    const count = 50;

    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const el    = document.createElement('div');
            el.className = 'burst-heart';

            const emoji  = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            const size   = (Math.random() * 28 + 14).toFixed(0) + 'px';
            const dur    = (Math.random() * 1.8 + 1.2).toFixed(2) + 's';
            const x      = (Math.random() * window.innerWidth).toFixed(0);
            const startY = (Math.random() * window.innerHeight).toFixed(0);
            const flyY   = '-' + (Math.random() * 500 + 200).toFixed(0) + 'px';
            const flyX   = ((Math.random() - 0.5) * 300).toFixed(0) + 'px';
            const rot    = ((Math.random() - 0.5) * 60).toFixed(0) + 'deg';
            const rot2   = ((Math.random() - 0.5) * 60).toFixed(0) + 'deg';

            el.style.cssText = `
                left: ${x}px;
                top: ${startY}px;
                --size: ${size};
                --dur: ${dur};
                --y: ${flyY};
                --x: ${flyX};
                --rot: ${rot};
                --rot2: ${rot2};
                animation-delay: ${(Math.random() * 0.6).toFixed(2)}s;
            `;
            el.textContent = emoji;
            container.appendChild(el);

            setTimeout(() => el.remove(), (parseFloat(dur) + 1) * 1000);
        }, i * 55);
    }
}

// Launch immediately and then repeat
launchHeartsBurst();
setInterval(launchHeartsBurst, 4000);

// ── Scroll-reveal for letter paragraphs ──────────────────
(function initReveal() {
    const items = [
        document.getElementById('para1'),
        document.getElementById('para2'),
        document.querySelector('.sign-off'),
    ];

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    // Stagger initial reveal on load
    items.forEach((el, i) => {
        if (!el) return;
        setTimeout(() => {
            el.classList.add('visible');
        }, 900 + i * 350);
        observer.observe(el);
    });
})();
