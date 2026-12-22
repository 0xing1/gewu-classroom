// Reveal the exhibit once its own scripts have wired up the controls.
document.documentElement.classList.add('opening');
window.addEventListener('load', () => {
  document.documentElement.classList.remove('opening');
}, { once: true });
