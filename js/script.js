// Simple beep sound function using Web Audio API
function playBeep() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.setValueAtTime(800, audioContext.currentTime); // Frequency in Hz
        oscillator.frequency.setValueAtTime(1000, audioContext.currentTime + 0.1); // Slide up

        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
    } catch (e) {
        console.log('Web Audio API not supported');
    }
}
    const confettiCanvas = document.createElement('canvas');
    confettiCanvas.style.position = 'fixed';
    confettiCanvas.style.top = '0';
    confettiCanvas.style.left = '0';
    confettiCanvas.style.width = '100%';
    confettiCanvas.style.height = '100%';
    confettiCanvas.style.pointerEvents = 'none';
    confettiCanvas.style.zIndex = '9999';
    document.body.appendChild(confettiCanvas);
    const ctx = confettiCanvas.getContext('2d');

    let width = window.innerWidth;
    let height = window.innerHeight;
    confettiCanvas.width = width;
    confettiCanvas.height = height;

    const colors = ['#FFC857', '#FF6B6B', '#6BCB77', '#4D96FF', '#FF9F4A', '#E63946', '#F1FA8C'];
    const particleCount = 120;
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height - height,
            size: Math.random() * 8 + 3,
            color: colors[Math.floor(Math.random() * colors.length)],
            speedY: Math.random() * 8 + 5,
            speedX: (Math.random() - 0.5) * 2,
            rotation: Math.random() * 360,
            spin: (Math.random() - 0.5) * 8
        });
    }

    let animationFrame;
    const startTime = performance.now();

    function draw(now) {
        const elapsed = now - startTime;
        if (elapsed > 2800) {
            cancelAnimationFrame(animationFrame);
            confettiCanvas.remove();
            return;
        }

        ctx.clearRect(0, 0, width, height);

        for (let p of particles) {
            p.y += p.speedY * 0.7;
            p.x += p.speedX;
            p.rotation += p.spin;

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation * Math.PI / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            ctx.restore();
        }

        animationFrame = requestAnimationFrame(draw);
    }

    animationFrame = requestAnimationFrame(draw);

    setTimeout(() => {
        cancelAnimationFrame(animationFrame);
        if (confettiCanvas && confettiCanvas.remove) confettiCanvas.remove();
    }, 2800);
}

window.addEventListener('DOMContentLoaded', () => {
    // Handle "OPEN WISH" button on page4 - play sound and navigate
    const openWishBtn = document.querySelector('.btn-clickme');
    if (openWishBtn) {
        openWishBtn.addEventListener('click', (e) => {
            e.preventDefault();
            playBeep(); // Play sound when opening wish
            // Navigate to page5 after a short delay
            setTimeout(() => {
                window.location.href = 'page5.html';
            }, 500);
        });
    }

    // Handle confetti button on page5
    const confettiBtn = document.getElementById('confettiBtn');
    if (confettiBtn) {
        confettiBtn.addEventListener('click', () => {
            playBeep(); // Play sound when confetti launches
            triggerConfetti();
        });
    }
});

console.log('???? Happy Birthday Nisha! - Multi-page site ready ????');
