// ─── Navbar scroll state ────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ─── Mobile nav toggle ──────────────────────────────────────
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ─── Hero image slideshow ───────────────────────────────────
const heroImgs = document.querySelectorAll('.hero-img');
let current = 0;

function nextHeroImage() {
  heroImgs[current].classList.remove('active');
  current = (current + 1) % heroImgs.length;
  heroImgs[current].classList.add('active');
}

setInterval(nextHeroImage, 6000);

// ─── Menu tabs ──────────────────────────────────────────────
const tabs    = document.querySelectorAll('.tab');
const contents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    contents.forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('tab-' + tab.dataset.tab).classList.add('active');
  });
});

// ─── Scroll reveal ──────────────────────────────────────────
const revealEls = document.querySelectorAll(
  '#about .about-grid, #about .about-text, #menu .menu-item, ' +
  '#menu .juice-card, #music .music-content, #contact .contact-info, ' +
  '#contact .contact-form-wrap, .gallery-item, .category-label'
);

revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // stagger siblings
      const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
      const idx = siblings.indexOf(entry.target);
      entry.target.style.transitionDelay = (idx * 0.07) + 's';
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

// ─── Contact form ───────────────────────────────────────────
const form = document.getElementById('contactForm');
const note = document.getElementById('formNote');

form.addEventListener('submit', e => {
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = 'Sending…';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'Sent!';
    note.style.display = 'block';
    form.reset();
    setTimeout(() => {
      btn.textContent = 'Send message';
      btn.disabled = false;
      note.style.display = 'none';
    }, 4000);
  }, 900);
});

// ─── Smooth active nav link highlight ───────────────────────
const sections = document.querySelectorAll('section[id], div[id="juices"]');
const navAnchors = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => {
        a.style.color = '';
        if (a.getAttribute('href') === '#' + entry.target.id) {
          a.style.color = 'var(--gold)';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));
