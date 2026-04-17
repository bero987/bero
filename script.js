/* ================================================================
   MAISON DU PILATES — JavaScript
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── NAV: Scrolled state ──────────────────────────────────────── */
  const nav = document.getElementById('nav');

  const updateNav = () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  };

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  /* ── NAV: Mobile toggle ───────────────────────────────────────── */
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');
  const spans     = navToggle.querySelectorAll('span');

  const closeMenu = () => {
    navLinks.classList.remove('open');
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
    document.body.style.overflow = '';
  };

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    if (isOpen) {
      spans[0].style.transform = 'translateY(6.5px) rotate(45deg)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'translateY(-6.5px) rotate(-45deg)';
      document.body.style.overflow = 'hidden';
    } else {
      closeMenu();
    }
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  /* ── SCROLL REVEAL ────────────────────────────────────────────── */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger siblings within the same parent grid
          const siblings = entry.target.parentElement.querySelectorAll('.reveal');
          let delay = 0;
          siblings.forEach((el, idx) => {
            if (el === entry.target) delay = idx * 80;
          });
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ── SMOOTH SCROLL for anchor links ──────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navH = nav.offsetHeight;
      const top  = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ── CONTACT FORM ─────────────────────────────────────────────── */
  const form    = document.getElementById('contactForm');
  const wrapper = form?.parentElement;

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();

      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = 'Wird gesendet …';
      btn.disabled    = true;

      // Simulate async submission (replace with real endpoint)
      setTimeout(() => {
        wrapper.innerHTML = `
          <div class="form-success">
            <h3>Merci beaucoup.</h3>
            <p>Ihre Nachricht ist bei uns eingegangen.<br />
               Wir melden uns innerhalb von 24 Stunden bei Ihnen.</p>
          </div>`;
      }, 1200);
    });
  }

  /* ── PARALLAX: Hero ───────────────────────────────────────────── */
  const hero = document.querySelector('.hero');

  if (hero) {
    window.addEventListener('scroll', () => {
      const offset = window.scrollY;
      if (offset < window.innerHeight) {
        hero.style.backgroundPositionY = `${50 + offset * 0.2}%`;
      }
    }, { passive: true });
  }

  /* ── ACTIVE NAV LINK on scroll ────────────────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav__links a[href^="#"]');

  const activateNav = () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navAnchors.forEach(a => {
      a.style.color = '';
      if (a.getAttribute('href') === `#${current}`) {
        a.style.color = 'var(--gold)';
      }
    });
  };

  window.addEventListener('scroll', activateNav, { passive: true });

});
