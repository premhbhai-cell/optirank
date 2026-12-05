/* OptiRank – simple responsive slider (3 cards desktop / 2 tablet / 1 mobile) */
(function () {
  function perView() {
    var w = window.innerWidth;
    return w <= 575 ? 1 : (w <= 991 ? 2 : 3);
  }
  function init(root) {
    var track = root.querySelector('.or-track');
    var slides = root.querySelectorAll('.or-slide');
    var dotsBox = root.querySelector('.or-dots');
    var prev = root.querySelector('.or-prev');
    var next = root.querySelector('.or-next');
    var idx = 0, timer = null, startX = null, dx = 0;

    function max() { return Math.max(0, slides.length - perView()); }
    function build() {
      dotsBox.innerHTML = '';
      for (var i = 0; i <= max(); i++) {
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Go to slide ' + (i + 1));
        (function (n) { b.addEventListener('click', function () { go(n, true); }); })(i);
        dotsBox.appendChild(b);
      }
    }
    function go(i, user) {
      var m = max();
      idx = i > m ? 0 : (i < 0 ? m : i);
      track.style.transform = 'translateX(-' + (idx * 100 / perView()) + '%)';
      var d = dotsBox.children;
      for (var k = 0; k < d.length; k++) d[k].classList.toggle('on', k === idx);
      if (prev) prev.disabled = false; if (next) next.disabled = false;
      if (user) restart();
    }
    function restart() { stop(); timer = setInterval(function () { go(idx + 1); }, 4500); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }

    if (prev) prev.addEventListener('click', function () { go(idx - 1, true); });
    if (next) next.addEventListener('click', function () { go(idx + 1, true); });

    root.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; dx = 0; stop(); }, { passive: true });
    root.addEventListener('touchmove', function (e) { if (startX !== null) dx = e.touches[0].clientX - startX; }, { passive: true });
    root.addEventListener('touchend', function () {
      if (Math.abs(dx) > 45) go(dx < 0 ? idx + 1 : idx - 1);
      startX = null; dx = 0; restart();
    });
    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', restart);

    /* social share toggle (tap on touch devices) */
    root.querySelectorAll('.or-share-btn').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var box = btn.parentNode, open = box.classList.contains('open');
        root.querySelectorAll('.or-share.open').forEach(function (x) { x.classList.remove('open'); });
        if (!open) box.classList.add('open');
      });
    });
    document.addEventListener('click', function () {
      root.querySelectorAll('.or-share.open').forEach(function (x) { x.classList.remove('open'); });
    });

    var last = perView();
    window.addEventListener('resize', function () {
      if (perView() !== last) { last = perView(); build(); go(0); }
    });
    build(); go(0); restart();
  }
  function ready() { document.querySelectorAll('[data-or-slider]').forEach(init); }
  if (document.readyState !== 'loading') ready(); else document.addEventListener('DOMContentLoaded', ready);
})();
