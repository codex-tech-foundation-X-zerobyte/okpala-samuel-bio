// Portfolio behaviour: mobile menu, light/dark toggle, soft scroll-reveal,
// back-to-top. Theme choice lives in memory only; the page otherwise
// follows the device setting (set before paint by the head script).
(function () {
  var root = document.documentElement;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- Mobile menu: opens and closes the navigation on small screens.
  var button = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');
  if (button && nav) {
    button.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('open');
      button.setAttribute('aria-expanded', isOpen);
    });

    // Close the menu after a link is tapped.
    nav.addEventListener('click', function (event) {
      if (event.target.tagName === 'A') {
        nav.classList.remove('open');
        button.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // --- Light/dark toggle: labelled pill, always visible, next to Menu.
  var toggle = document.getElementById('themeToggle');
  var label = toggle ? toggle.querySelector('.theme-label') : null;
  function paintToggle(theme) {
    if (!toggle) return;
    var dark = theme === 'dark';
    if (label) label.textContent = dark ? 'Light' : 'Dark';
    toggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    toggle.setAttribute('aria-pressed', dark ? 'true' : 'false');
  }
  if (toggle) {
    paintToggle(root.getAttribute('data-theme') || 'light');
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      paintToggle(next);
    });
  }

  // --- Soft fade-in on scroll. Never leaves a section hidden: if the
  // observer is unavailable, or motion is reduced, show everything.
  var items = document.querySelectorAll('.reveal');
  if (!items.length) return;
  if (reduced || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(function (el) { observer.observe(el); });

  // --- Back to top.
  var toTop = document.getElementById('toTop');
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    });
  }
})();
