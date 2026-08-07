// ==========================================================================
// Ganjalwa Global Investment Ltd — Site Scripts
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initNavToggle();
  initReveal();
  initBackToTop();
  initFaq();
  initContactForm();
  setActiveNav();
});

// ---------- Sticky header on scroll ----------
function initHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// ---------- Mobile nav toggle ----------
function initNavToggle() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
}

// ---------- Highlight current page in nav ----------
function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a[href]').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// ---------- Scroll reveal ----------
function initReveal() {
  const items = document.querySelectorAll('[data-reveal]');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('in-view'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  items.forEach((el) => observer.observe(el));
}

// ---------- Back to top ----------
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;
  window.addEventListener(
    'scroll',
    () => btn.classList.toggle('show', window.scrollY > 480),
    { passive: true }
  );
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ---------- FAQ accordion ----------
function initFaq() {
  document.querySelectorAll('.faq-item').forEach((item) => {
    const q = item.querySelector('.faq-q');
    if (!q) return;
    q.addEventListener('click', () => {
      const willOpen = !item.classList.contains('open');
      item.parentElement.querySelectorAll('.faq-item').forEach((i) => i.classList.remove('open'));
      if (willOpen) item.classList.add('open');
    });
  });
}

// ---------- Contact form validation ----------
function initContactForm() {
  const form = document.querySelector('#contact-form');
  if (!form) return;

  const successBox = document.querySelector('.form-success');

  const validators = {
    name: (v) => v.trim().length >= 2 || 'Please enter your full name.',
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email address.',
    phone: (v) => v.trim() === '' || /^[0-9+\s()-]{7,}$/.test(v) || 'Enter a valid phone number.',
    subject: (v) => v.trim().length >= 2 || 'Please add a subject.',
    message: (v) => v.trim().length >= 10 || 'Message should be at least 10 characters.',
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    Object.keys(validators).forEach((name) => {
      const input = form.elements[name];
      if (!input) return;
      const field = input.closest('.field');
      const result = validators[name](input.value);
      if (result !== true) {
        field.classList.add('invalid');
        const msg = field.querySelector('.error-msg');
        if (msg) msg.textContent = result;
        valid = false;
      } else {
        field.classList.remove('invalid');
      }
    });

    if (!valid) return;

    if (successBox) {
      successBox.classList.add('show');
      successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    form.reset();
  });

  form.querySelectorAll('input, textarea').forEach((input) => {
    input.addEventListener('input', () => input.closest('.field')?.classList.remove('invalid'));
  });
}
