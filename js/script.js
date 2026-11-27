// ============================================================
// Portfolio - Penetration Tester / Security Researcher
// Scripts: menu mobile, tema claro/escuro, máquina de escrever,
// filtro de casos, animação de scroll e envio simulado do formulário.
// ============================================================

(function () {
  'use strict';

  /* ---------- Elementos ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('nav');
  const themeToggle = document.querySelector('.theme-toggle');
  const html = document.documentElement;
  const typewriter = document.getElementById('typewriter');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const caseCards = document.querySelectorAll('.case-card');
  const contactForm = document.querySelector('.contact-form');
  const formMsg = contactForm ? contactForm.querySelector('.form-msg') : null;

  /* ---------- Tema ---------- */
  const savedTheme = localStorage.getItem('theme') || 'dark';
  html.setAttribute('data-theme', savedTheme);
  themeToggle.textContent = savedTheme === 'light' ? '☀️' : '🌙';

  themeToggle.addEventListener('click', () => {
    const isLight = html.getAttribute('data-theme') === 'light';
    html.setAttribute('data-theme', isLight ? 'dark' : 'light');
    localStorage.setItem('theme', isLight ? 'dark' : 'light');
    themeToggle.textContent = isLight ? '🌙' : '☀️';
  });

  /* ---------- Menu mobile ---------- */
  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open);
  });

  /* Fecha o menu ao clicar em um link */
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Máquina de escrever ---------- */
  const roles = [
    'Penetration Tester',
    'Security Researcher',
    'Red Teamer',
    'Bug Hunter',
    'Pentester de Aplicações Web',
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 60;

  function typeLoop() {
    const current = roles[roleIndex];
    if (!typewriter) return;

    if (isDeleting) {
      typewriter.textContent = current.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 30;
    } else {
      typewriter.textContent = current.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 80;
    }

    if (!isDeleting && charIndex === current.length) {
      isDeleting = true;
      typeSpeed = 1500;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typeSpeed = 500;
    }

    setTimeout(typeLoop, typeSpeed);
  }

  typeLoop();

  /* ---------- Filtro de casos ---------- */
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      caseCards.forEach((card) => {
        const show = filter === 'todos' || card.dataset.category === filter;
        card.style.display = show ? '' : 'none';
      });
    });
  });

  /* ---------- Animação ao rolar (IntersectionObserver) ---------- */
  const observerOptions = { threshold: 0.15 };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.skill-card, .case-card, .cert-card, .writeup-card').forEach((el) => {
    el.classList.add('reveal-target');
    observer.observe(el);
  });

  /* ---------- Formulário de contato (simulado) ---------- */
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(contactForm);

      formMsg.textContent = 'Enviando mensagem...';
      formMsg.style.color = 'var(--text-muted)';

      // Simula envio (substitua por Formspree, Netlify Forms ou seu próprio backend)
      setTimeout(() => {
        formMsg.textContent = 'Mensagem enviada com sucesso! Entrarei em contato em breve.';
        formMsg.style.color = 'var(--accent)';
        contactForm.reset();
      }, 1200);
    });
  }

  /* ---------- Ano no rodapé ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

/* Utilitário de revelação via classe (opcional no CSS) */