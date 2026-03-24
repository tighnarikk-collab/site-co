/* ============================================
   THE LAST WISH — app.js
   ============================================ */

const video = document.getElementById('mainVideo');
const soundOverlay = document.getElementById('soundOverlay');

// ── AUTO-PLAY MUTED ao carregar a página ──
window.addEventListener('load', () => {
  video.muted = true;
  video.autoplay = true;

  video.play().catch((err) => {
    // Alguns navegadores bloqueiam autoplay — overlay já está visível, tudo certo
    console.warn('Autoplay bloqueado pelo navegador:', err);
  });
});

// ── ATIVAR SOM ao clicar no overlay ──
soundOverlay.addEventListener('click', () => {
  video.muted = false;
  video.play();
  soundOverlay.classList.add('hidden');
});
