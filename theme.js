// Theme switch: Dark (default), Light or System. The choice is remembered.
(function () {
  const root = document.documentElement;
  const box = document.querySelector('.theme');
  const toggle = box.querySelector('.theme-toggle');
  const menu = box.querySelector('.theme-menu');
  const options = [...menu.querySelectorAll('button')];
  const systemLight = matchMedia('(prefers-color-scheme: light)');
  const themeColor = document.querySelector('meta[name="theme-color"]');

  let choice = 'dark';
  try { choice = localStorage.getItem('theme') || 'dark'; } catch (e) {}

  function apply() {
    const light = choice === 'light' || (choice === 'system' && systemLight.matches);
    root.dataset.theme = light ? 'light' : 'dark';
    themeColor.content = light ? '#f4f5f3' : '#131413';
    options.forEach((o) => o.setAttribute('aria-pressed', o.dataset.choice === choice));
  }

  function open(state) {
    menu.hidden = !state;
    toggle.setAttribute('aria-expanded', state);
  }

  toggle.addEventListener('click', () => open(menu.hidden));

  options.forEach((o) => o.addEventListener('click', () => {
    choice = o.dataset.choice;
    try { localStorage.setItem('theme', choice); } catch (e) {}
    apply();
    open(false);
    toggle.focus();
  }));

  document.addEventListener('click', (e) => { if (!box.contains(e.target)) open(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) { open(false); toggle.focus(); }
  });
  systemLight.addEventListener('change', apply);

  apply();
  box.hidden = false; // without JavaScript the page simply stays dark
})();
