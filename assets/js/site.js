// Header shrink on scroll + mobile menu toggle
(function () {
  var h = document.querySelector('.site-header');
  var b = document.querySelector('.menu-toggle');
  function onScroll() { h.classList.toggle('scrolled', window.scrollY > 10); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  b.addEventListener('click', function () {
    var open = h.classList.toggle('open');
    b.setAttribute('aria-expanded', open);
  });
})();
