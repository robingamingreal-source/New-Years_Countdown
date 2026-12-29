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
window.addEventListener('pagehide', () => rays.destroy(), { once: true });