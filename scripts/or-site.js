/* Shared interactions: sticky back-to-top and touch-friendly card motion. */
(function () {
  function ready() {
    var up = document.createElement('button');
    up.type = 'button';
    up.className = 'or-up';
    up.setAttribute('aria-label', 'Back to top');
    up.setAttribute('title', 'Back to top');
    up.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6.5 10.5 12 5l5.5 5.5"/></svg>';
    document.body.appendChild(up);

    var ticking = false;
    function updateUp() {
      up.classList.toggle('is-visible', window.scrollY > 320);
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateUp);
      }
    }, { passive: true });
    up.addEventListener('click', function () {
      var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
    updateUp();

    var cardSelector = '.or-pk-card,.or-fcard,.serv-style1 .item,.process .item,.or-tech-card,.or-stat,.or-feat-card,.or-step,.or-path-card,.gk-cert-card,.gk-3d-card,.team-mp';
    var clearTimer;
    document.addEventListener('pointerdown', function (event) {
      if (event.pointerType !== 'touch') return;
      var card = event.target.closest(cardSelector);
      if (!card) return;
      document.querySelectorAll('.or-touch').forEach(function (el) { el.classList.remove('or-touch'); });
      card.classList.add('or-touch');
      window.clearTimeout(clearTimer);
      clearTimer = window.setTimeout(function () { card.classList.remove('or-touch'); }, 900);
    }, { passive: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
})();
