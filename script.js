// Dynamic copyright year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Mobile navigation toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Show All / Show Less toggle for 17 projects
const projectsColumn = document.getElementById('projectsColumn');
const toggleBtn = document.getElementById('toggleProjectsBtn');

if (projectsColumn && toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    const isExpanded = projectsColumn.classList.toggle('expanded');
    toggleBtn.setAttribute('aria-expanded', String(isExpanded));
    toggleBtn.textContent = isExpanded
      ? 'Show Less'
      : 'Show All 17 Projects (11 More)';

    if (isExpanded) {
      projectsColumn.querySelectorAll('.extra-project').forEach((el) => {
        el.classList.add('visible');
      });
    }
  });
}

// Scroll reveal observer
const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -25px 0px' }
  );

  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add('visible'));
}
