(function () {
  const scrollStorageKey = 'gk_scroll_' + window.location.pathname;

  // Save scroll position before the page unloads
  window.addEventListener('beforeunload', function () {
    try {
      const scrollY = window.scrollY || window.pageYOffset || (document.documentElement && document.documentElement.scrollTop) || 0;
      sessionStorage.setItem(scrollStorageKey, scrollY);
    } catch (e) { }
  });

  // Check if current page load is a reload / refresh
  function isPageReload() {
    try {
      const navEntries = performance.getEntriesByType && performance.getEntriesByType('navigation');
      if (navEntries && navEntries.length > 0) {
        return navEntries[0].type === 'reload';
      }
      if (performance.navigation) {
        return performance.navigation.type === 1;
      }
    } catch (e) { }
    return false;
  }

  const isReload = isPageReload();
  let savedScrollY = 0;
  if (isReload) {
    try {
      const val = sessionStorage.getItem(scrollStorageKey);
      if (val !== null) {
        savedScrollY = parseInt(val, 10) || 0;
      }
    } catch (e) { }
  }

  $(function () {
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && typeof ScrollSmoother !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
      ScrollTrigger.normalizeScroll(false);

      // create the smooth scroller FIRST!
      let smoother = ScrollSmoother.create({
        smooth: 2,
        effects: true,
      });

      if (isReload && savedScrollY > 0 && smoother) {
        smoother.scrollTop(savedScrollY);
      }
    } else if (isReload && savedScrollY > 0) {
      window.scrollTo(0, savedScrollY);
    }
  });

  if (isReload && savedScrollY > 0) {
    $(window).on('load', function () {
      setTimeout(function () {
        if (typeof ScrollSmoother !== 'undefined') {
          const smoother = ScrollSmoother.get();
          if (smoother) {
            smoother.scrollTop(savedScrollY);
            return;
          }
        }
        window.scrollTo(0, savedScrollY);
      }, 50);
    });
  }
})();