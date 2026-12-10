(() => {
  const root = document.documentElement;
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.mainnav');
  const theme = document.querySelector('#themeToggle');
  const header = document.querySelector('.topbar');
  const links = [...(nav?.querySelectorAll('a') ?? [])];

  function closeMenu() {
    nav?.classList.remove('open');
    menu?.setAttribute('aria-expanded', 'false');
  }
  menu?.addEventListener('click', () => {
    const open = nav?.classList.toggle('open') ?? false;
    menu.setAttribute('aria-expanded', String(open));
  });
  links.forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav?.classList.contains('open')) {
      closeMenu();
      menu?.focus();
    }
  });
  document.addEventListener('click', event => {
    if (nav?.classList.contains('open') && !nav.contains(event.target) && !menu?.contains(event.target)) closeMenu();
  });
  window.matchMedia('(min-width: 781px)').addEventListener('change', closeMenu);

  // Theme storage must not interrupt navigation if storage is unavailable.
  try { root.classList.toggle('dark', localStorage.getItem('integratiq-theme') === 'dark'); } catch (_) {}
  function updateThemeButton() {
    const dark = root.classList.contains('dark');
    theme?.setAttribute('aria-pressed', String(dark));
  }
  updateThemeButton();
  theme?.addEventListener('click', () => {
    const dark = root.classList.toggle('dark');
    try { localStorage.setItem('integratiq-theme', dark ? 'dark' : 'light'); } catch (_) {}
    updateThemeButton();
  });

  function activate(link) {
    links.forEach(item => {
      const active = item === link;
      item.classList.toggle('active', active);
      if (active) item.setAttribute('aria-current', document.body.id === 'home' ? 'location' : 'page');
      else item.removeAttribute('aria-current');
    });
  }

  // Detail pages keep their page indicator, irrespective of their scroll position.
  // Native anchors and the browser's own scroll restoration handle all navigation.
  if (document.body.id !== 'home') {
    activate(links.find(link => link.classList.contains('active')));
    return;
  }

  const sections = ['about', 'services', 'projects', 'publications', 'contact']
    .map(id => document.getElementById(id)).filter(Boolean);
  const homeLink = links.find(link => link.getAttribute('href') === '#home');
  const linkFor = id => id === 'projects'
    ? links.find(link => link.getAttribute('href') === 'projects.html')
    : links.find(link => link.getAttribute('href') === '#' + id);
  let pending = false;
  function markActive() {
    pending = false;
    let current = homeLink;
    const threshold = (header?.getBoundingClientRect().height ?? 0) + 32;
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= threshold) current = linkFor(section.id) ?? current;
    }
    const scrolling = document.scrollingElement;
    if (scrolling && scrolling.scrollHeight > scrolling.clientHeight &&
        scrolling.scrollHeight - scrolling.clientHeight - scrolling.scrollTop <= 2) {
      current = linkFor('contact') ?? current;
    }
    activate(current);
  }
  function scheduleActive() {
    if (!pending) { pending = true; requestAnimationFrame(markActive); }
  }
  addEventListener('scroll', scheduleActive, { passive: true });
  addEventListener('resize', scheduleActive, { passive: true });
  addEventListener('hashchange', scheduleActive);
  addEventListener('pageshow', scheduleActive);
  markActive();
})();
