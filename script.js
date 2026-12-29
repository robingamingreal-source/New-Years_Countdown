const particleCanvas = document.getElementById('particle-rays');
const rays = new ParticleRays(particleCanvas, {
  color: '#ff3d3d',
  particleColor: '#ac2e00',
  angle: 0,
  spread: 2,
  particleCount: 16500,
  sparkle: 1,
  rippleStrength: 1,
  intro: true,
  intensity: 1.3,
  length: 1,
  originX: 0.5,
  rayCount: 14,
  particleSize: 1,
  speed: 1,
  hoverRadius: 0.16,
  rippleSpeed: 1,
  introDuration: 3,
  lightMode: false
});

function updateCountdown() {
    const now = new Date();

    const nextYear = now.getFullYear() + 1;
    const newYear = new Date(nextYear, 0, 1, 0, 0, 0);

    const difference = newYear - now;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}
updateCountdown();
setInterval(updateCountdown, 1000);
window.addEventListener('pagehide', () => rays.destroy(), { once: true });