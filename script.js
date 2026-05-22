// ===== DOM ELEMENTS =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navOverlay = document.getElementById('navOverlay');
const themeToggle = document.getElementById('themeToggle');
const scrollTopBtn = document.getElementById('scrollTop');
const contactForm = document.getElementById('contactForm');
const navAnchors = document.querySelectorAll('.nav-links a:not(.theme-toggle)');
const revealElements = document.querySelectorAll('.reveal');

// ===== THEME MANAGEMENT =====
function getPreferredTheme() {
  const saved = localStorage.getItem('theme');
  if (saved) return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('theme', theme);
}

// Initialize theme
applyTheme(getPreferredTheme());

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

// ===== NAVBAR SCROLL EFFECT =====
let lastScrollY = 0;

window.addEventListener('scroll', () => {
  const currentScrollY = window.scrollY;

  // Add shadow on scroll
  if (currentScrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Scroll-to-top button visibility
  if (currentScrollY > 400) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }

  lastScrollY = currentScrollY;
}, { passive: true });

// ===== ACTIVE NAV LINK HIGHLIGHTING =====
const sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
  const scrollPos = window.scrollY + 120;

  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollPos >= top && scrollPos < top + height) {
      navAnchors.forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href') === `#${id}`) {
          a.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });

// ===== MOBILE NAVIGATION =====
function openMobileNav() {
  hamburger.classList.add('active');
  navLinks.classList.add('open');
  navOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeMobileNav() {
  hamburger.classList.remove('active');
  navLinks.classList.remove('open');
  navOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  if (navLinks.classList.contains('open')) {
    closeMobileNav();
  } else {
    openMobileNav();
  }
});

navOverlay.addEventListener('click', closeMobileNav);

// Close mobile nav on link click
navAnchors.forEach(anchor => {
  anchor.addEventListener('click', () => {
    closeMobileNav();
  });
});

// Close on escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeMobileNav();
  }
});

// ===== SCROLL TO TOP =====
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== SCROLL REVEAL ANIMATION =====
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

revealElements.forEach(el => revealObserver.observe(el));

// ===== CONTACT FORM =====
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    showFormFeedback('Please fill in all fields.', 'error');
    return;
  }

  // Simulate form submission
  const submitBtn = contactForm.querySelector('.btn-submit');
  const originalContent = submitBtn.innerHTML;
  submitBtn.innerHTML = '✓ Message Sent!';
  submitBtn.style.background = 'linear-gradient(135deg, #00b894 0%, #00cec9 100%)';
  submitBtn.disabled = true;

  setTimeout(() => {
    submitBtn.innerHTML = originalContent;
    submitBtn.style.background = '';
    submitBtn.disabled = false;
    contactForm.reset();
  }, 3000);
});

// ===== SMOOTH SCROLL FOR ALL ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;

    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ===== STAGGERED REVEAL FOR GRID ITEMS =====
function addStaggerDelay() {
  const grids = document.querySelectorAll('.skills-grid, .projects-grid, .goals-grid, .strengths-grid');
  grids.forEach(grid => {
    const children = grid.querySelectorAll('.reveal');
    children.forEach((child, index) => {
      child.style.transitionDelay = `${index * 0.08}s`;
    });
  });
}

addStaggerDelay();

// ===== TYPING EFFECT ON HERO (subtle) =====
const heroTitleSub = document.querySelector('.hero-title-sub');
if (heroTitleSub) {
  const roles = [
    'B.Tech CSE AIML Student · Aspiring AI/ML Engineer · Future Software Engineer',
    'Passionate about Python, AI/ML & Automation',
    'Building Skills · Creating Projects · Growing Every Day'
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 40;

  function typeRole() {
    const currentRole = roles[roleIndex];

    if (!isDeleting) {
      heroTitleSub.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentRole.length) {
        isDeleting = true;
        typingSpeed = 3000; // Pause at end
      } else {
        typingSpeed = 40;
      }
    } else {
      heroTitleSub.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 300; // Pause before next role
      } else {
        typingSpeed = 25;
      }
    }

    setTimeout(typeRole, typingSpeed);
  }

  // Start typing after the initial animation completes
  setTimeout(typeRole, 2000);
}

// ===== PARALLAX EFFECT ON HERO =====
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero');
  if (hero) {
    const scrolled = window.scrollY;
    const heroHeight = hero.offsetHeight;
    if (scrolled < heroHeight) {
      hero.style.setProperty('--parallax', `${scrolled * 0.3}px`);
    }
  }
}, { passive: true });

// ===== CONSOLE GREETING =====
console.log(
  '%c🚀 Mahek Pitroda Portfolio',
  'color: #6c5ce7; font-size: 18px; font-weight: bold;'
);
console.log(
  '%cBuilt with passion, HTML, CSS & JavaScript.',
  'color: #a29bfe; font-size: 12px;'
);
