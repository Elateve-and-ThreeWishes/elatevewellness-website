/* ELATEVE — page behaviour.
   Pages and languages are rendered by the server (see lib/render.js), so this file only adds interaction:
   contact pop-up, mobile menu, in-page jumps, floating "Book" button, scroll reveal, the video band and the newsletter form. */

// ==================== CONTACT MODAL ====================
function initContactModal() {
  const overlay = document.getElementById('contactOverlay');
  if (!overlay) return;

  let lastFocus = null;
  const open = (e) => {
    if (e) e.preventDefault();
    lastFocus = document.activeElement;
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
    document.getElementById('contactClose')?.focus();
  };
  const close = () => {
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };

  // Any element marked data-contact opens the modal (the mailto href is the no-JS fallback)
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-contact]');
    if (trigger) open(e);
  });
  document.getElementById('contactClose')?.addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) close();
  });
  overlay.querySelectorAll('.contact-opt').forEach((a) => a.addEventListener('click', () => setTimeout(close, 100)));
}

// ==================== NAVIGATION ====================
function initNavigation() {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', links.classList.contains('open') ? 'true' : 'false');
    });
  }

  // In-page jumps: [data-jump] / [data-scroll] scroll to an element id (machinery index, "pairs with" links, FAQ link)
  document.addEventListener('click', (e) => {
    const jump = e.target.closest('[data-jump],[data-scroll]');
    if (!jump) return;
    const el = document.getElementById(jump.dataset.jump || jump.dataset.scroll);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (history.replaceState) history.replaceState(null, '', '#' + el.id);
  });

  // Deep links such as /why-us#team: scroll once the page is laid out
  if (location.hash.length > 1) {
    const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 350);
  }
}

// ==================== SCROLL EFFECTS ====================
function initScrollEffects() {
  const nav = document.getElementById('nav');
  const floatBook = document.querySelector('.kx-float-book');
  let footerInView = false;
  const onScroll = () => {
    nav?.classList.toggle('scrolled', window.scrollY > 60);
    // Floating "Book 30 Minutes" appears once the hero is behind you, and steps aside at the footer
    floatBook?.classList.toggle('show', window.scrollY > 420 && !footerInView);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  const footer = document.querySelector('.footer');
  if (footer && 'IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      footerInView = entries[0].isIntersecting;
      onScroll();
    }, { threshold: 0.05 }).observe(footer);
  }
  onScroll();
}

// ==================== MANCHESTER UNITED VIDEO ====================
// Autoplays muted (browsers require it), plays only while on screen, with a button to turn the sound on.
function initVideo() {
  const video = document.getElementById('mufcVideo');
  if (!video) return;
  const btn = document.getElementById('mufcSound');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.removeAttribute('autoplay');
    video.pause();
    video.controls = true;
    btn?.remove();
    return;
  }
  const play = () => { const p = video.play(); if (p && p.catch) p.catch(() => {}); };
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => { if (entries[0].isIntersecting) play(); else video.pause(); }, { threshold: 0.25 }).observe(video);
  } else {
    play();
  }
  btn?.addEventListener('click', () => {
    video.muted = !video.muted;
    btn.setAttribute('aria-pressed', String(!video.muted));
    if (!video.muted) play();
  });
}

// ==================== FAQ ====================
// Opening one question closes the others, so the list stays easy to scan on a phone.
function initFaq() {
  const items = document.querySelectorAll('.faq details');
  items.forEach((d) => d.addEventListener('toggle', () => {
    if (d.open) items.forEach((o) => { if (o !== d) o.open = false; });
  }));
  // A link to #faq-... opens the matching question
  if (location.hash.startsWith('#faq-')) {
    const d = document.getElementById(location.hash.slice(1));
    if (d && d.tagName === 'DETAILS') d.open = true;
  }
}

// ==================== NEWSLETTER + TOAST ====================
const TOAST = {
  en: 'Welcome to the elevation. Check your inbox.',
  es: 'Gracias por suscribirse. Revise su bandeja de entrada.',
  fr: 'Merci de votre inscription. Vérifiez votre boîte de réception.'
};

function showToast(message) {
  document.querySelector('.toast')?.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = form.querySelector('input[type="email"]')?.value;
    if (email) {
      try {
        await fetch('/api/subscribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email })
        });
      } catch (err) { /* still show the confirmation */ }
    }
    showToast(TOAST[document.documentElement.lang] || TOAST.en);
    form.reset();
  });
}

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initScrollEffects();
  initVideo();
  initFaq();
  initContactModal();
  initNewsletter();
});
