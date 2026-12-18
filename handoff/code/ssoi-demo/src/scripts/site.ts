// The only JavaScript on the site (about 2 KB). Everything still works without it,
// apart from the banner autoplay and the counter animation.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Sticky header shadow once the page scrolls
const header = document.querySelector<HTMLElement>('[data-header]');
const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu
const burger = document.querySelector<HTMLButtonElement>('[data-burger]');
const nav = document.getElementById('site-nav');
const setMenu = (open: boolean) => {
  burger?.setAttribute('aria-expanded', String(open));
  nav?.classList.toggle('is-open', open);
};
burger?.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
nav?.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// Banner slider
const slider = document.querySelector<HTMLElement>('[data-slider]');
if (slider) {
  const slides = [...slider.querySelectorAll<HTMLElement>('[data-slide]')];
  const dots = [...slider.querySelectorAll<HTMLButtonElement>('[data-dot]')];
  const count = slider.querySelector('[data-count]');
  const seconds = Number(slider.dataset.interval) || 6;
  slider.style.setProperty('--interval', `${seconds}s`);
  let current = 0;
  let timer: number | undefined;

  const show = (index: number) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((s, i) => {
      const active = i === current;
      s.classList.toggle('is-active', active);
      s.toggleAttribute('aria-hidden', !active);
      s.querySelectorAll('a').forEach((a) => (active ? a.removeAttribute('tabindex') : a.setAttribute('tabindex', '-1')));
    });
    dots.forEach((d, i) => {
      d.classList.toggle('is-active', i === current);
      i === current ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current');
    });
    if (count) count.textContent = String(current + 1).padStart(2, '0');
  };
  const play = () => {
    if (reduceMotion || slides.length < 2) return;
    window.clearInterval(timer);
    timer = window.setInterval(() => show(current + 1), seconds * 1000);
    slider.classList.add('is-playing');
    slider.classList.remove('is-paused');
  };
  const pause = () => {
    window.clearInterval(timer);
    slider.classList.add('is-paused');
  };
  // Restart the progress bar animation after a manual change
  const restart = (index: number) => {
    slider.classList.remove('is-playing');
    show(index);
    void slider.offsetWidth;
    play();
  };

  dots.forEach((d) => d.addEventListener('click', () => restart(Number(d.dataset.dot))));
  slider.querySelector('[data-prev]')?.addEventListener('click', () => restart(current - 1));
  slider.querySelector('[data-next]')?.addEventListener('click', () => restart(current + 1));
  slider.addEventListener('mouseenter', pause);
  slider.addEventListener('mouseleave', play);
  slider.addEventListener('focusin', pause);
  slider.addEventListener('focusout', play);

  // Swipe on touch screens
  let startX = 0;
  slider.addEventListener('touchstart', (e) => (startX = e.touches[0].clientX), { passive: true });
  slider.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) restart(current + (dx < 0 ? 1 : -1));
  });
  play();
}

// Fade-in on scroll and counting numbers
const counters = document.querySelectorAll<HTMLElement>('[data-counter]');
const countUp = (el: HTMLElement) => {
  const target = Number(el.dataset.counter);
  if (reduceMotion || !target) return;
  const start = performance.now();
  const duration = 1600;
  const tick = (now: number) => {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased).toLocaleString('en-IN');
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        el.classList.add('in');
        if (el.dataset.counter) countUp(el);
        io.unobserve(el);
      });
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  counters.forEach((el) => io.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
}

// Enquiry form: sends with fetch so the visitor stays on the page
const form = document.querySelector<HTMLFormElement>('[data-form]');
form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const endpoint = form.dataset.endpoint;
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const say = (msg: string, ok: boolean) => {
    status.textContent = msg;
    status.className = `form__status ${ok ? 'is-ok' : 'is-error'}`;
  };

  if (!endpoint) {
    say('Thank you! (Demo: the form will be connected before launch.)', true);
    form.reset();
    return;
  }
  button.disabled = true;
  try {
    const res = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(String(res.status));
    say('Thank you! We will get back to you shortly.', true);
    form.reset();
  } catch {
    say('Sorry, that did not go through. Please call or WhatsApp us.', false);
  } finally {
    button.disabled = false;
  }
});
