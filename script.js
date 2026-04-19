/* ================================================================
   T&O Projektbau GmbH — JavaScript
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── LOADER ──────────────────────────────────────────────────────
  const loader = document.getElementById('loader');
  const loaderProgress = document.querySelector('.loader__progress');

  loaderProgress.style.width = '100%';
  setTimeout(() => {
    loader.classList.add('hidden');
    triggerHeroLines();
    document.body.style.overflow = '';
  }, 1400);

  document.body.style.overflow = 'hidden';


  // ── HERO LINE REVEAL ────────────────────────────────────────────
  function triggerHeroLines() {
    const lines = document.querySelectorAll('.hero__line');
    lines.forEach(line => {
      const delay = parseInt(line.dataset.delay || 0);
      setTimeout(() => line.classList.add('revealed'), delay + 200);
    });
    document.querySelectorAll('.hero .reveal-up').forEach(el => {
      const delay = parseInt((el.style.getPropertyValue('--delay') || '0ms'));
      setTimeout(() => el.classList.add('in-view'), delay + 800);
    });
  }


  // ── CUSTOM CURSOR ───────────────────────────────────────────────
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    follower.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
    follower.style.opacity = '1';
  });


  // ── NAV SCROLL ──────────────────────────────────────────────────
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });


  // ── FULLSCREEN MENU ─────────────────────────────────────────────
  const menuBtn = document.getElementById('menuBtn');
  const fullMenu = document.getElementById('fullMenu');
  let menuOpen = false;

  menuBtn.addEventListener('click', () => {
    menuOpen = !menuOpen;
    document.body.classList.toggle('menu-open', menuOpen);
    fullMenu.classList.toggle('open', menuOpen);
  });

  fullMenu.querySelectorAll('.fullmenu__link').forEach(link => {
    link.addEventListener('click', () => {
      menuOpen = false;
      document.body.classList.remove('menu-open');
      fullMenu.classList.remove('open');
    });
  });

  document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      menuOpen = false;
      document.body.classList.remove('menu-open');
      fullMenu.classList.remove('open');
    });
  });


  // ── SMOOTH SCROLL ───────────────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navH = nav.offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });


  // ── SCROLL REVEAL ───────────────────────────────────────────────
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal-up, .reveal-scale, .reveal-card').forEach(el => {
    if (!el.classList.contains('in-view')) {
      revealObserver.observe(el);
    }
  });


  // ── COUNT-UP NUMBERS ────────────────────────────────────────────
  const countEls = document.querySelectorAll('[data-count]');
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count);
      const duration = 1800;
      const start = performance.now();
      const suffix = el.nextElementSibling?.textContent.includes('%') ? '' : '';

      function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target);
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target;
      }
      requestAnimationFrame(update);
      countObserver.unobserve(el);
    });
  }, { threshold: 0.5 });

  countEls.forEach(el => countObserver.observe(el));


  // ── HERO PARALLAX ───────────────────────────────────────────────
  const heroImgs = document.querySelectorAll('.hero__img');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      heroImgs[0]?.style.setProperty('transform', `translateY(${scrollY * 0.12}px) rotate(-1deg)`);
      heroImgs[1]?.style.setProperty('transform', `translateY(${scrollY * 0.07}px) rotate(2deg)`);
    }
  }, { passive: true });


  // ── DRAGGABLE SERVICES TRACK ────────────────────────────────────
  const track = document.getElementById('servicesTrack');
  if (track) {
    let isDragging = false;
    let startX, scrollLeft;

    track.addEventListener('mousedown', e => {
      isDragging = true;
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
      track.style.cursor = 'grabbing';
    });
    document.addEventListener('mouseup', () => {
      isDragging = false;
      track.style.cursor = '';
    });
    track.addEventListener('mousemove', e => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      const walk = (x - startX) * 1.5;
      track.scrollLeft = scrollLeft - walk;
    });
    track.addEventListener('mouseleave', () => {
      isDragging = false;
      track.style.cursor = '';
    });

    let touchStartX, touchScrollLeft;
    track.addEventListener('touchstart', e => {
      touchStartX = e.touches[0].pageX;
      touchScrollLeft = track.scrollLeft;
    }, { passive: true });
    track.addEventListener('touchmove', e => {
      const x = e.touches[0].pageX;
      track.scrollLeft = touchScrollLeft - (x - touchStartX);
    }, { passive: true });
  }


  // ── CONTACT FORM ─────────────────────────────────────────────────
  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();

      const name = contactForm.querySelector('#name').value.trim();
      const email = contactForm.querySelector('#email').value.trim();
      const message = contactForm.querySelector('#message').value.trim();

      if (!name || !email || !message) return;

      submitBtn.classList.add('loading');
      submitBtn.disabled = true;

      setTimeout(() => {
        contactForm.style.display = 'none';
        formSuccess.classList.add('visible');
      }, 1400);
    });
  }

});
