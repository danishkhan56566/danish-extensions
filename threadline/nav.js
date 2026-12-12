// Small-screen menu for the header links. On wide screens the links show inline and the button is hidden.
(function () {
  document.documentElement.classList.add('js');
  var btn = document.querySelector('.menu-btn');
  var panel = document.getElementById('nav-links');
  if (!btn || !panel) return;
  function set(open) {
    btn.setAttribute('aria-expanded', String(open));
    panel.classList.toggle('open', open);
  }
  btn.addEventListener('click', function () {
    set(btn.getAttribute('aria-expanded') !== 'true');
  });
  panel.addEventListener('click', function (e) {
    if (e.target.closest('a')) set(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
      set(false);
      btn.focus();
    }
  });
  document.addEventListener('click', function (e) {
    if (!btn.contains(e.target) && !panel.contains(e.target)) set(false);
  });
})();
