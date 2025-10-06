// Simple scroll reveal with IntersectionObserver + small UI interactions

document.addEventListener('DOMContentLoaded', () => {
  // Update footer year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Smooth reveal for sections and elements with .reveal or .reveal-section
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        // optional: unobserve to avoid re-triggering
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  // Observe all revealable elements
  document.querySelectorAll('.reveal, .reveal-section').forEach(el => {
    revealObserver.observe(el);
  });

  // small nav functionality: make nav sticky on scroll
  const nav = document.querySelector('.nav');
  const hero = document.querySelector('.hero');
  const navPlaceholder = document.createElement('div');
  let navHeight = nav.getBoundingClientRect().height;

  window.addEventListener('resize', () => {
    navHeight = nav.getBoundingClientRect().height;
  });

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      nav.classList.add('nav-stuck');
    } else {
      nav.classList.remove('nav-stuck');
    }
  });

  // Accessibility: smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const targetId = a.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    });
  });
});
