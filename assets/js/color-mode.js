// The color toggle works independently of jQuery and external CDNs.
(function () {
  const preference = window.matchMedia('(prefers-color-scheme: dark)');
  const button = document.querySelector('#theme-toggle button');
  let saved;
  try { saved = localStorage.getItem('theme'); } catch (_) {}
  function apply(mode) {
    document.documentElement.setAttribute('data-theme', mode);
    const icon = document.getElementById('theme-icon');
    if (icon) { icon.classList.toggle('fa-sun', mode === 'light'); icon.classList.toggle('fa-moon', mode === 'dark'); }
    if (button) { button.setAttribute('aria-label', mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'); button.setAttribute('aria-pressed', String(mode === 'dark')); }
  }
  apply(saved === 'dark' || saved === 'light' ? saved : preference.matches ? 'dark' : 'light');
  if (button) button.addEventListener('click', function () {
    saved = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    apply(saved);
    try { localStorage.setItem('theme', saved); } catch (_) {}
  });
  const followSystem = function (event) { if (saved !== 'light' && saved !== 'dark') apply(event.matches ? 'dark' : 'light'); };
  if (preference.addEventListener) preference.addEventListener('change', followSystem);
  else if (preference.addListener) preference.addListener(followSystem);
})();
