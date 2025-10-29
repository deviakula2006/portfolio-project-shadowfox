// Lovable-style interactivity: header nav, smooth offset scroll, active link, theme toggle, mobile menu, section entrance.
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('nav');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href')));
  const themeToggle = document.getElementById('theme-toggle');
  const hamburger = document.getElementById('hamburger');
  const yearSpan = document.getElementById('year');

  // footer year
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // mobile menu toggle
  hamburger.addEventListener('click', () => {
    if (nav.style.display === 'flex') {
      nav.style.display = '';
    } else {
      nav.style.display = 'flex';
      nav.style.flexDirection = 'column';
      nav.style.gap = '.6rem';
      nav.style.padding = '.9rem';
      nav.style.marginTop = '.5rem';
      nav.style.background = 'linear-gradient(180deg, rgba(7,17,38,0.9), rgba(7,17,38,0.85))';
      nav.style.borderRadius = '10px';
    }
  });

  // smooth scroll with header offset
  function scrollToSection(targetId) {
    const target = document.querySelector(targetId);
    if (!target) return;
    const headerOffset = document.querySelector('.site-header').offsetHeight + 12;
    const elementPosition = target.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - headerOffset;
    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
  }
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const href = link.getAttribute('href');
      scrollToSection(href);
      // close mobile menu
      if (window.innerWidth <= 720) nav.style.display = '';
    });
  });

  // intersection observer to set active nav item
  const observerOptions = { root: null, rootMargin: '0px 0px -55% 0px', threshold: 0 };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(n => n.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, observerOptions);
  sections.forEach(s => { if (s) observer.observe(s); });

  // theme toggle using class on :root
  const root = document.documentElement;
  const saved = localStorage.getItem('theme');
  if (saved === 'light') {
    root.classList.remove('dark-mode');
  } else if (saved === 'dark') {
    root.classList.add('dark-mode');
    applyDarkStyles();
  } else {
    // default: dark (lovable look)
    root.classList.add('dark-mode');
    applyDarkStyles();
  }

  function applyDarkStyles() {
    // toggles some CSS vars for a darker mode (keeps gradient)
    document.documentElement.style.setProperty('--bg-soft', 'linear-gradient(180deg,#071126 0%, #081631 60%, #071126 100%)');
  }

  themeToggle.addEventListener('click', () => {
    const isDark = root.classList.toggle('dark-mode');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });

  // section entrance animations
  const animObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('animate');
        obs.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.section').forEach(s => animObserver.observe(s));

  // contact form basic feedback
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      // Allow mail client to open; give a gentle message afterwards
      setTimeout(() => {
        alert('Your email client should open. If it does not, email me at akuladevignagabhavani@gmail.com');
      }, 250);
    });
  }

  // small accessibility: close mobile nav on resize to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 720) nav.style.display = '';
  });
});
