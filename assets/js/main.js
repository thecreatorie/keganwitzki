/* Kegan Witzki — site interactions (no dependencies) */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---------- Header state + mobile booking bar ---------- */
  const header = $('.site-header');
  const mobileBook = $('.mobile-book');
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 30);
    const nearBooking = $('#book').getBoundingClientRect().top < window.innerHeight * 0.8;
    mobileBook.classList.toggle('show', y > window.innerHeight * 0.7 && !nearBooking);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Full-screen menu ---------- */
  const toggle = $('.menu-toggle');
  const menu = $('#site-menu');
  menu.inert = true;
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('open', open);
    menu.setAttribute('aria-hidden', String(!open));
    menu.inert = !open;
    document.body.classList.toggle('menu-open', open);
    header.classList.toggle('scrolled', open || window.scrollY > 30);
    if (open) setTimeout(() => $('.menu-link', menu).focus(), 150);
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); toggle.focus(); }
  });
  // Keep focus inside the open menu (toggle button + links)
  document.addEventListener('keydown', e => {
    if (e.key !== 'Tab' || !menu.classList.contains('open')) return;
    const items = [toggle, ...$$('a', menu)];
    const i = items.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); items[items.length - 1].focus(); }
    else if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0].focus(); }
  });
  window.addEventListener('resize', () => { if (window.innerWidth > 1400 && menu.classList.contains('open')) setMenu(false); });

  /* ---------- Reveal on scroll ---------- */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    $$('.reveal').forEach(el => io.observe(el));
  } else {
    $$('.reveal').forEach(el => el.classList.add('in'));
  }

  /* ---------- Lite YouTube embeds ---------- */
  $$('button.lite-yt').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
      f.title = btn.getAttribute('aria-label').replace(/^Play /, '');
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      btn.replaceChildren(f);
      btn.removeAttribute('aria-label');
      btn.style.cursor = 'default';
    }, { once: true });
  });

  /* ---------- Credit tabs (ARIA tabs pattern) ---------- */
  const tabs = $$('[role="tab"]');
  const selectTab = (tab) => {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      $('#' + t.getAttribute('aria-controls')).hidden = !on;
    });
    tab.focus();
    tab.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => selectTab(t));
    t.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') selectTab(tabs[(i + 1) % tabs.length]);
      if (e.key === 'ArrowLeft') selectTab(tabs[(i - 1 + tabs.length) % tabs.length]);
    });
  });

  /* ---------- Gallery filter + lightbox ---------- */
  const shots = $$('.shot');
  $$('.filter').forEach(btn => btn.addEventListener('click', () => {
    $$('.filter').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    const f = btn.dataset.filter;
    shots.forEach(s => { s.hidden = f !== 'all' && s.dataset.cat !== f; });
  }));

  const lb = $('.lightbox');
  const lbImg = $('img', lb);
  const lbCap = $('figcaption', lb);
  let current = 0;
  const visible = () => shots.filter(s => !s.hidden);
  const show = (i) => {
    const list = visible();
    current = (i + list.length) % list.length;
    const img = $('img', list[current]);
    lbImg.src = img.src; lbImg.alt = img.alt;
    lbCap.textContent = img.alt;
  };
  shots.forEach(s => {
    const open = () => { if (typeof lb.showModal !== 'function') return; show(visible().indexOf(s)); lb.showModal(); };
    s.addEventListener('click', open);
    s.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
  $('.lb-close').addEventListener('click', () => lb.close());
  $('.lb-prev').addEventListener('click', () => show(current - 1));
  $('.lb-next').addEventListener('click', () => show(current + 1));
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
  // Swipe on phones
  let sx = null;
  lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
    sx = null;
  });

  /* ---------- Booking form → pre-filled email ---------- */
  const form = $('#booking-form');
  const status = $('.form-status', form);
  form.addEventListener('submit', e => {
    e.preventDefault();
    const bad = $$('[required]', form).find(el => !el.value.trim() || (el.type === 'email' && !el.checkValidity()));
    if (bad) {
      status.textContent = 'Please fill in: ' + bad.labels[0].textContent.replace(' *', '');
      bad.focus();
      return;
    }
    const d = Object.fromEntries(new FormData(form));
    const subject = `Booking inquiry: ${d.type}${d.date ? ' on ' + d.date : ''}`;
    const body = [
      `Name: ${d.name}`, `Email: ${d.email}`, `Booking: ${d.type}`,
      `Date: ${d.date || 'TBD'}`, `Venue / city: ${d.venue || 'TBD'}`, '', d.message
    ].join('\n');
    try { window.location.href = `mailto:kegan.witzki@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; } catch (err) { /* some viewers block mailto */ }
    status.textContent = "Your email app should open with this filled in. If it doesn't, email kegan.witzki@gmail.com directly.";
  });

  /* ---------- Footer year ---------- */
  $('#year').textContent = new Date().getFullYear();
})();
