/**
 * HackSam Digital Solutions — script.js
 * Fonctionnalités : Navbar scroll, Mobile nav, Scroll reveal,
 * Active nav link (aria-current), Project filters, Smooth scroll,
 * Back to top, Contact form (Web3Forms)
 */
(function () {
  'use strict';

  /* ═══════════════ 1. NAVBAR SCROLL EFFECT ═══════════════ */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 30);
    }, { passive: true });
  }

  /* ═══════════════ 2. MOBILE NAV TOGGLE ═══════════════ */
  const navToggle = document.getElementById('navToggle');
  const mobileNav = document.getElementById('mobileNav');

  function closeMobile(restoreFocus = false) {
    if (!navToggle || !mobileNav) return;
    navToggle.classList.remove('open');
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
    navToggle.setAttribute('aria-expanded', 'false');
    mobileNav.setAttribute('aria-hidden', 'true');
    if (restoreFocus) navToggle.focus();
  }

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
      navToggle.setAttribute('aria-expanded', String(isOpen));
      mobileNav.setAttribute('aria-hidden', String(!isOpen));
    });

    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => closeMobile(false));
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        closeMobile(true);
      }
    });
  }
  window.closeMobile = closeMobile;

  /* ═══════════════ 3. SCROLL REVEAL ═══════════════ */
  const revealElements = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('visible'));
  }

  /* ═══════════════ 4. PROJECT CATEGORY FILTERS ═══════════════ */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card[data-category]');

  if (filterButtons.length && projectCards.length) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        filterButtons.forEach(b => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        projectCards.forEach(card => {
          const category = card.getAttribute('data-category');
          const show = filter === 'all' || category === filter;
          card.classList.toggle('is-hidden', !show);
          if (show) card.classList.add('visible');
        });
      });
    });
  }

  /* ═══════════════ 5. ACTIVE NAV LINK ON SCROLL ═══════════════ */
  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  function updateActiveNav() {
    let currentId = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 160) {
        currentId = sec.id;
      }
    });
    navAnchors.forEach(a => {
      const isActive = a.getAttribute('href') === '#' + currentId;
      a.classList.toggle('active', isActive);
      if (isActive) {
        a.setAttribute('aria-current', 'true');
      } else {
        a.removeAttribute('aria-current');
      }
    });
  }

  if (sections.length && navAnchors.length) {
    window.addEventListener('scroll', debounce(updateActiveNav, 15), { passive: true });
    updateActiveNav();
  }

  /* ═══════════════ 6. SMOOTH SCROLLING ═══════════════ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
        closeMobile(false);
      }
    });
  });

  /* ═══════════════ 7. BACK TO TOP ═══════════════ */
  let backToTopBtn = document.querySelector('.back-to-top');
  if (!backToTopBtn) {
    backToTopBtn = document.createElement('button');
    backToTopBtn.type = 'button';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.innerHTML = '↑';
    backToTopBtn.setAttribute('aria-label', 'Retour en haut de la page');
    document.body.appendChild(backToTopBtn);
  }
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
  window.addEventListener('scroll', debounce(() => {
    backToTopBtn.classList.toggle('visible', window.scrollY > 500);
  }, 10), { passive: true });

  /* ═══════════════ 8. CONTACT FORM (Web3Forms) ═══════════════ */
  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.querySelector('.form-submit');
  const formWrap = document.getElementById('contact-form-wrap');
  const formSuccess = document.getElementById('form-success');

  function setFieldError(field, message) {
    if (!field) return;
    const group = field.closest('.form-group');
    if (!group) return;
    field.classList.add('input-error');
    field.setAttribute('aria-invalid', 'true');

    const errorId = `${field.id}-error`;
    let errorEl = document.getElementById(errorId);
    if (!errorEl) {
      errorEl = document.createElement('span');
      errorEl.id = errorId;
      errorEl.className = 'field-error';
      group.appendChild(errorEl);
    }
    errorEl.textContent = message;
    field.setAttribute('aria-describedby', errorId);
  }

  function clearFieldError(field) {
    if (!field) return;
    field.classList.remove('input-error');
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
    const group = field.closest('.form-group');
    if (group) {
      const errorEl = group.querySelector('.field-error');
      if (errorEl) errorEl.remove();
    }
  }

  function validateField(field, validator) {
    if (!field) return true;
    clearFieldError(field);
    const message = validator(field.value.trim());
    if (message) {
      setFieldError(field, message);
      return false;
    }
    return true;
  }

  async function handleSubmit(event) {
    if (event) event.preventDefault();
    if (!formWrap || !formSuccess || !submitBtn || !contactForm) return;

    const fname = document.getElementById('fname');
    const lname = document.getElementById('lname');
    const email = document.getElementById('email');
    const service = document.getElementById('service');
    const message = document.getElementById('message');

    if (!fname || !email || !message) return;

    let isValid = true;
    isValid = validateField(fname, v => {
      if (!v) return 'Veuillez saisir votre prénom.';
      if (v.length < 2) return 'Le prénom doit contenir au moins 2 caractères.';
      return '';
    }) && isValid;

    if (lname) {
      isValid = validateField(lname, v => {
        if (v && v.length < 2) return 'Le nom doit contenir au moins 2 caractères.';
        return '';
      }) && isValid;
    }

    isValid = validateField(email, v => {
      if (!v) return 'Veuillez saisir votre adresse email.';
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailRegex.test(v)) return 'Veuillez entrer une adresse email valide.';
      return '';
    }) && isValid;

    isValid = validateField(message, v => {
      if (!v) return 'Veuillez décrire votre projet.';
      if (v.length < 10) return 'Votre message doit contenir au moins 10 caractères.';
      return '';
    }) && isValid;

    [fname, lname, email, message].forEach(field => {
      if (field) {
        field.addEventListener('input', () => clearFieldError(field), { once: true });
      }
    });

    if (!isValid) {
      const firstError = formWrap.querySelector('.input-error');
      if (firstError) {
        firstError.focus();
        firstError.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
      }
      return;
    }

    const fnameVal = fname.value.trim();
    const lnameVal = lname ? lname.value.trim() : '';
    const emailVal = email.value.trim();
    const serviceVal = service ? service.value : '';
    const messageVal = message.value.trim();

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span style="display:inline-block;width:16px;height:16px;border:2px solid rgba(255,255,255,0.3);border-top-color:#fff;border-radius:50%;animation:spin 0.6s linear infinite;" aria-hidden="true"></span> Envoi en cours...';

    const accessKey = 'ef1d518a-732f-43cc-b7b3-8a5c2b207ad2';
    const subject = serviceVal
      ? `Nouveau projet HackSam : ${serviceVal}`
      : 'Nouveau message depuis le site HackSam';

    const formData = {
      access_key: accessKey,
      name: `${fnameVal} ${lnameVal}`.trim(),
      email: emailVal,
      service: serviceVal,
      message: messageVal,
      subject: subject
    };

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        contactForm.style.display = 'none';
        formSuccess.style.display = 'block';
        contactForm.reset();
      } else {
        throw new Error('Erreur serveur');
      }
    } catch (error) {
      const formAlert = formWrap.querySelector('.form-alert');
      if (formAlert) {
        formAlert.style.display = 'block';
        setTimeout(() => { formAlert.style.display = 'none'; }, 5000);
      }
      console.error('Form error:', error);
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Envoyer le message <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>';
    }
  }

  if (contactForm) {
    contactForm.addEventListener('submit', handleSubmit);
  }

  /* ═══════════════ UTILITY: DEBOUNCE ═══════════════ */
  function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

})();
