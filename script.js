(() => {
  const header = document.getElementById('header');
  const hero = document.querySelector('.hero');

  // Header: clear over the opening photograph, away while reading, back on the way up.
  let last = scrollY;
  const onScroll = () => {
    const y = scrollY;
    const past = y > innerHeight * 0.6;
    header.classList.toggle('is-solid', past);
    if (Math.abs(y - last) > 6) {
      header.classList.toggle('is-away', past && y > last);
      last = y;
    }
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Browsers without scroll-driven animations: hand the opening its progress instead.
  if (!CSS.supports('animation-timeline', 'view()') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let queued = false;
    const step = () => {
      queued = false;
      const r = hero.getBoundingClientRect();
      const p = Math.min(0.9999, Math.max(0, -r.top / (r.height - innerHeight)));
      hero.style.setProperty('--p', p.toFixed(4));
    };
    const ask = () => { if (!queued) { queued = true; requestAnimationFrame(step); } };
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    step();
  }

  // Menu
  const menu = document.getElementById('menu');
  document.getElementById('menuOpen').addEventListener('click', () => menu.showModal());
  document.getElementById('menuClose').addEventListener('click', () => menu.close());
  menu.querySelectorAll('nav a').forEach((a) => a.addEventListener('click', () => menu.close()));

  // Local time in each city
  const cities = [...document.querySelectorAll('#cities li')].map((li) => ({
    out: li.querySelector('time'),
    fmt: new Intl.DateTimeFormat('en-GB', { timeZone: li.dataset.tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }),
  }));
  const tick = () => {
    const now = new Date();
    for (const c of cities) c.out.textContent = c.fmt.format(now);
    setTimeout(tick, 60000 - (now.getTime() % 60000) + 50);
  };
  tick();

  document.getElementById('year').textContent = new Date().getFullYear();
})();
