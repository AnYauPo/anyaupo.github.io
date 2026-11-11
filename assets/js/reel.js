const reel = document.querySelector('#reel');
const start = document.querySelector('.reel-start');

function playReel() {
  if (!reel.getAttribute('src')) reel.src = reel.dataset.src;
  reel.controls = true;
  start.hidden = true;
  reel.play().catch(() => {
    // Keep the native controls and a keyboard-accessible retry if play fails.
    start.hidden = false;
  });
}

start.addEventListener('click', playReel);
document.querySelector('[data-watch-reel]').addEventListener('click', playReel);
reel.addEventListener('click', () => {
  if (!reel.getAttribute('src')) playReel();
});
reel.controls = false;
start.hidden = false;

const hero = document.querySelector('.hero-loop');
const toggle = document.querySelector('.hero-toggle');
const motion = matchMedia('(prefers-reduced-motion: reduce)');

function playHero() {
  hero.play().then(() => {
    if (!motion.matches) {
      toggle.textContent = 'Pause background';
      toggle.hidden = false;
    }
  }).catch(() => {
    // The static poster remains when the browser blocks background playback.
    toggle.hidden = true;
  });
}

function updateMotion() {
  if (motion.matches) {
    hero.pause();
    hero.removeAttribute('src');
    hero.load();
    toggle.hidden = true;
  } else {
    hero.src = hero.dataset.src;
    playHero();
  }
}

toggle.addEventListener('click', () => {
  if (hero.paused) playHero();
  else {
    hero.pause();
    toggle.textContent = 'Play background';
  }
});
motion.addEventListener('change', updateMotion);
updateMotion();
