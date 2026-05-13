(function () {
  const KEY = 'tf3d.mode';
  const stored = localStorage.getItem(KEY) || '';
  if (stored === 'light') document.body.dataset.mode = 'light';

  function syncIcons() {
    const isLight = document.body.dataset.mode === 'light';
    document.querySelectorAll('#themeToggle, .icon-btn[title="Theme"]').forEach(b => {
      b.textContent = isLight ? '☾' : '☀';
    });
  }

  function toggle() {
    const isLight = document.body.dataset.mode === 'light';
    document.body.dataset.mode = isLight ? '' : 'light';
    localStorage.setItem(KEY, isLight ? '' : 'light');
    syncIcons();
  }

  function bind() {
    document.querySelectorAll('#themeToggle, .icon-btn[title="Theme"]').forEach(b => {
      b.addEventListener('click', toggle);
    });
    syncIcons();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }
})();