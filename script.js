(function () {
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('nav');
  if (!btn || !nav) return;
  const set = (open) => {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  document.addEventListener('click', (e) => { if (!e.target.closest('.site-header')) set(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { set(false); btn.focus(); } });
  window.matchMedia('(min-width: 821px)').addEventListener('change', () => set(false));
})();

/* About page photo carousel: advances every 2 seconds; pauses on hover or focus; buttons, dots, and arrow keys work */
(function () {
  const c = document.querySelector('.carousel');
  if (!c) return;
  const track = c.querySelector('.track');
  const slides = [...track.children];
  const dotsEl = c.querySelector('.dots');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0, timer = null;
  const dots = slides.map((_, n) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', 'Show photo ' + (n + 1));
    b.addEventListener('click', () => go(n));
    dotsEl.appendChild(b);
    return b;
  });
  function go(n) {
    i = (n + slides.length) % slides.length;
    track.style.transform = 'translateX(' + (-i * 100) + '%)';
    dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
    slides.forEach((s, k) => s.setAttribute('aria-hidden', String(k !== i)));
  }
  function stop() { clearInterval(timer); timer = null; }
  function play() { stop(); if (!reduce) timer = setInterval(() => go(i + 1), 2000); }
  c.addEventListener('mouseenter', stop);
  c.addEventListener('mouseleave', play);
  c.addEventListener('focusin', stop);
  c.addEventListener('focusout', (e) => { if (!c.contains(e.relatedTarget)) play(); });
  c.querySelector('.prev').addEventListener('click', () => go(i - 1));
  c.querySelector('.next').addEventListener('click', () => go(i + 1));
  c.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') go(i + 1);
    if (e.key === 'ArrowLeft') go(i - 1);
  });
  go(0);
  play();
})();

/* Placeholder links (href="#") do nothing until a real link is added */
document.addEventListener('click', (e) => {
  if (e.target.closest('a[href="#"]')) e.preventDefault();
});

/* Experience page: the green dot follows the job you are reading */
(function () {
  const tl = document.querySelector('.tl');
  if (!tl) return;
  const dot = tl.querySelector('.tl-dot');
  const jobs = [...tl.querySelectorAll('.job')];
  let queued = false;
  function update() {
    queued = false;
    let a = 0;
    jobs.forEach((j, k) => { if (j.getBoundingClientRect().top <= window.innerHeight * 0.4) a = k; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) a = jobs.length - 1;
    dot.style.transform = 'translateY(' + (jobs[a].offsetTop + 8) + 'px)';
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  window.addEventListener('hashchange', queue);
  update();
})();
(function () {
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('nav');
  if (!btn || !nav) return;
  const set = (open) => {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  document.addEventListener('click', (e) => { if (!e.target.closest('.site-header')) set(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { set(false); btn.focus(); } });
  window.matchMedia('(min-width: 821px)').addEventListener('change', () => set(false));
})();

/* About page photo carousel: advances every 2 seconds; pauses on hover or focus; buttons, dots, and arrow keys work */
(function () {
  const c = document.querySelector('.carousel');
  if (!c) return;
  const track = c.querySelector('.track');
  const slides = [...track.children];
  const dotsEl = c.querySelector('.dots');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0, timer = null;
  const dots = slides.map((_, n) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', 'Show photo ' + (n + 1));
    b.addEventListener('click', () => go(n));
    dotsEl.appendChild(b);
    return b;
  });
  function go(n) {
    i = (n + slides.length) % slides.length;
    track.style.transform = 'translateX(' + (-i * 100) + '%)';
    dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
    slides.forEach((s, k) => s.setAttribute('aria-hidden', String(k !== i)));
  }
  function stop() { clearInterval(timer); timer = null; }
  function play() { stop(); if (!reduce) timer = setInterval(() => go(i + 1), 2000); }
  c.addEventListener('mouseenter', stop);
  c.addEventListener('mouseleave', play);
  c.addEventListener('focusin', stop);
  c.addEventListener('focusout', (e) => { if (!c.contains(e.relatedTarget)) play(); });
  c.querySelector('.prev').addEventListener('click', () => go(i - 1));
  c.querySelector('.next').addEventListener('click', () => go(i + 1));
  c.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') go(i + 1);
    if (e.key === 'ArrowLeft') go(i - 1);
  });
  go(0);
  play();
})();

/* Placeholder links (href="#") do nothing until a real link is added */
document.addEventListener('click', (e) => {
  if (e.target.closest('a[href="#"]')) e.preventDefault();
});

/* Experience page: the green dot follows the job you are reading */
(function () {
  const tl = document.querySelector('.tl');
  if (!tl) return;
  const dot = tl.querySelector('.tl-dot');
  const jobs = [...tl.querySelectorAll('.job')];
  let queued = false;
  function update() {
    queued = false;
    let a = 0;
    jobs.forEach((j, k) => { if (j.getBoundingClientRect().top <= window.innerHeight * 0.4) a = k; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) a = jobs.length - 1;
    dot.style.transform = 'translateY(' + (jobs[a].offsetTop + 8) + 'px)';
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  window.addEventListener('hashchange', queue);
  update();
})();
(function () {
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('nav');
  if (!btn || !nav) return;
  const set = (open) => {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  document.addEventListener('click', (e) => { if (!e.target.closest('.site-header')) set(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { set(false); btn.focus(); } });
  window.matchMedia('(min-width: 821px)').addEventListener('change', () => set(false));
})();

/* About page photo carousel: advances every 2 seconds; pauses on hover or focus; buttons, dots, and arrow keys work */
(function () {
  const c = document.querySelector('.carousel');
  if (!c) return;
  const track = c.querySelector('.track');
  const slides = [...track.children];
  const dotsEl = c.querySelector('.dots');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0, timer = null;
  const dots = slides.map((_, n) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', 'Show photo ' + (n + 1));
    b.addEventListener('click', () => go(n));
    dotsEl.appendChild(b);
    return b;
  });
  function go(n) {
    i = (n + slides.length) % slides.length;
    track.style.transform = 'translateX(' + (-i * 100) + '%)';
    dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
    slides.forEach((s, k) => s.setAttribute('aria-hidden', String(k !== i)));
  }
  function stop() { clearInterval(timer); timer = null; }
  function play() { stop(); if (!reduce) timer = setInterval(() => go(i + 1), 2000); }
  c.addEventListener('mouseenter', stop);
  c.addEventListener('mouseleave', play);
  c.addEventListener('focusin', stop);
  c.addEventListener('focusout', (e) => { if (!c.contains(e.relatedTarget)) play(); });
  c.querySelector('.prev').addEventListener('click', () => go(i - 1));
  c.querySelector('.next').addEventListener('click', () => go(i + 1));
  c.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') go(i + 1);
    if (e.key === 'ArrowLeft') go(i - 1);
  });
  go(0);
  play();
})();

/* Placeholder links (href="#") do nothing until a real link is added */
document.addEventListener('click', (e) => {
  if (e.target.closest('a[href="#"]')) e.preventDefault();
});

/* Experience page: the green dot follows the job you are reading */
(function () {
  const tl = document.querySelector('.tl');
  if (!tl) return;
  const dot = tl.querySelector('.tl-dot');
  const jobs = [...tl.querySelectorAll('.job')];
  let queued = false;
  function update() {
    queued = false;
    let a = 0;
    jobs.forEach((j, k) => { if (j.getBoundingClientRect().top <= window.innerHeight * 0.4) a = k; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) a = jobs.length - 1;
    dot.style.transform = 'translateY(' + (jobs[a].offsetTop + 8) + 'px)';
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  window.addEventListener('hashchange', queue);
  update();
})();
