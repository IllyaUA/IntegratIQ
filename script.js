(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.mainnav');
  const theme = document.querySelector('#themeToggle');

  menu?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    menu?.setAttribute('aria-expanded', 'false');
  }));

  const saved = localStorage.getItem('integratiq-theme');
  if (saved === 'dark') document.documentElement.classList.add('dark');
  theme?.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('integratiq-theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
  });

  const links = [...document.querySelectorAll('.mainnav a')];
  const sections = [...document.querySelectorAll('main section[id], header[id]')];
  const markActive = () => {
    const y = scrollY + 120;
    let id = 'home';
    sections.forEach(s => { if (s.offsetTop <= y) id = s.id; });
    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
  };
  addEventListener('scroll', markActive, {passive:true});
  markActive();
})();
