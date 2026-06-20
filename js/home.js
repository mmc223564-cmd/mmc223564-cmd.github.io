(() => {
  const menuButton = document.querySelector('.menu-button');
  const nav = document.querySelector('#site-nav');
  menuButton?.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  });
  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
  }));

  const input = document.querySelector('#note-search');
  const entries = [...document.querySelectorAll('[data-search]')];
  const empty = document.querySelector('.empty-state');
  const applySearch = () => {
    const query = input.value.trim().toLocaleLowerCase();
    let matches = 0;
    entries.forEach((entry) => {
      const visible = !query || entry.dataset.search.toLocaleLowerCase().includes(query);
      entry.hidden = !visible;
      if (visible) matches += 1;
    });
    empty.hidden = matches !== 0;
  };
  input?.addEventListener('input', applySearch);
  document.addEventListener('keydown', (event) => {
    if (event.key === '/' && document.activeElement !== input) {
      event.preventDefault();
      input?.focus();
    }
  });
})();
