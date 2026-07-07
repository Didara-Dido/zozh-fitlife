// Бургер-меню
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

burger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('is-open');
  burger.classList.toggle('is-open', isOpen);
  burger.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('is-open');
    burger.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

// Sticky CTA на мобильных при скролле
const stickyCta = document.getElementById('stickyCta');
const hero = document.querySelector('.hero');

const stickyObserver = new IntersectionObserver(
  ([entry]) => {
    stickyCta.classList.toggle('is-visible', !entry.isIntersecting);
  },
  { rootMargin: '-10% 0px 0px 0px' }
);
stickyObserver.observe(hero);

// Анимированные счётчики цифр доверия
const counters = document.querySelectorAll('.stat__num');
const animateCounter = (el) => {
  const target = parseInt(el.dataset.count, 10);
  const decimalDivisor = el.dataset.decimal ? parseInt(el.dataset.decimal, 10) : null;
  const duration = 1400;
  const start = performance.now();

  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = target * eased;
    el.textContent = decimalDivisor
      ? (value / decimalDivisor).toFixed(1)
      : Math.round(value).toLocaleString('ru-RU');
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

const countersObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

counters.forEach(el => countersObserver.observe(el));

// Все CTA-кнопки ведут к блоку программ (единый сценарий для MVP)
document.querySelectorAll('[data-cta]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.getElementById('programs').scrollIntoView({ behavior: 'smooth' });
  });
});

// Форма подписки (без бэкенда — просто подтверждение)
const subscribeForm = document.getElementById('subscribeForm');
const subscribeMsg = document.getElementById('subscribeMsg');

subscribeForm.addEventListener('submit', (e) => {
  e.preventDefault();
  subscribeMsg.textContent = 'Спасибо! Проверь почту для подтверждения.';
  subscribeForm.reset();
});
