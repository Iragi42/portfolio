(() => {

  const themeToggle = document.querySelector('.theme-toggle');
  const themeMeta = document.getElementById('theme-color-meta');
  const root = document.documentElement;
  const applyTheme = theme => {
    root.dataset.theme = theme;
    const light = theme === 'light';
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
      themeToggle.setAttribute('title', light ? 'Switch to dark theme' : 'Switch to light theme');
      const icon = themeToggle.querySelector('.theme-icon');
      const label = themeToggle.querySelector('.theme-label');
      if (icon) icon.textContent = light ? '☾' : '☼';
      if (label) label.textContent = light ? 'DARK' : 'LIGHT';
    }
    if (themeMeta) themeMeta.setAttribute('content', light ? '#f5f7f8' : '#0b1320');
  };
  let savedTheme = 'dark';
  try { savedTheme = localStorage.getItem('joseph-portfolio-theme') || 'dark'; } catch {}
  applyTheme(savedTheme);
  if (themeToggle) themeToggle.addEventListener('click', () => {
    const nextTheme = root.dataset.theme === 'light' ? 'dark' : 'light';
    applyTheme(nextTheme);
    try { localStorage.setItem('joseph-portfolio-theme', nextTheme); } catch {}
  });

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
      nav.classList.toggle('open', !isOpen);
    });
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation');
      });
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const toast = document.querySelector('.toast');
  let toastTimer;
  document.querySelectorAll('[data-copy]').forEach(button => {
    button.addEventListener('click', async () => {
      const value = button.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(value);
        if (toast) {
          toast.textContent = 'Email address copied to clipboard';
          toast.classList.add('show');
          clearTimeout(toastTimer);
          toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
        }
      } catch {
        window.location.href = `mailto:${value}`;
      }
    });
  });

  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav a[href^="#"]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
          });
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(section => observer.observe(section));

    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.section-heading, .about-lead, .about-facts, .project-card, .skills-intro, .skill-group, .timeline-item, .languages-inner > *, .contact-main > *').forEach(el => {
      el.classList.add('reveal');
      revealObserver.observe(el);
    });
  }
})();
