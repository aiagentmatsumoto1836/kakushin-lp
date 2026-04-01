/* ============================================================
   KAKUSHIN – B2B LP Script
   ============================================================ */

(function () {
  'use strict';

  /* ---------- Header scroll effect ---------- */
  const header = document.getElementById('header');
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Hamburger menu ---------- */
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  hamburger.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    hamburger.setAttribute('aria-expanded', open);
  });
  nav.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('is-open'));
  });

  /* ---------- Intersection Observer – fade-in animations ---------- */
  const animateEls = document.querySelectorAll('[data-animate], .faq-item, .testimonial-card, .pain-card, .service-card, .case-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  animateEls.forEach(el => observer.observe(el));

  /* ---------- FAQ Accordion ---------- */
  document.querySelectorAll('.faq-item__q').forEach(btn => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      // Close all
      document.querySelectorAll('.faq-item__q').forEach(b => {
        b.setAttribute('aria-expanded', 'false');
        b.nextElementSibling.classList.remove('is-open');
      });
      // Open clicked
      if (!expanded) {
        btn.setAttribute('aria-expanded', 'true');
        btn.nextElementSibling.classList.add('is-open');
      }
    });
  });

  /* ---------- Smooth counter animation ---------- */
  function animateCounter(el, target, decimals, duration) {
    const start = performance.now();
    const isFloat = decimals > 0;
    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = eased * target;
      el.textContent = isFloat ? value.toFixed(decimals) : Math.round(value);
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  const kpiObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const card = entry.target;
        const raw = card.dataset.count;
        const target = parseFloat(raw);
        const decimals = raw.includes('.') ? raw.split('.')[1].length : 0;
        const counterEl = card.querySelector('.counter');
        if (counterEl) animateCounter(counterEl, target, decimals, 1800);
        kpiObserver.unobserve(card);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.kpi-card').forEach(el => kpiObserver.observe(el));

  /* ---------- Form submission ---------- */
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll('[required]').forEach(field => {
        if (!field.value.trim()) {
          valid = false;
          field.style.borderColor = '#e53e3e';
          field.addEventListener('input', () => { field.style.borderColor = ''; }, { once: true });
        }
      });
      if (!valid) return;

      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = '送信中...';
      btn.disabled = true;
      // Simulate async submission
      setTimeout(() => {
        btn.textContent = '送信完了！担当者より1営業日以内にご連絡します';
        btn.style.background = '#2d7d46';
        btn.style.color = '#fff';
        form.querySelectorAll('input, textarea').forEach(f => f.disabled = true);
      }, 1200);
    });
  }

  /* ---------- Active nav link on scroll ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');

  function updateActiveNav() {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }
  window.addEventListener('scroll', updateActiveNav, { passive: true });

})();
