// Navigation toggle
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open');
  });
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Disclaimer modal logic (BCI compliance)
const disclaimer = document.getElementById('disclaimer');
const proceedBtn = document.getElementById('proceedBtn');
const leaveBtn = document.getElementById('leaveBtn');

function showDisclaimer() {
  if (!disclaimer) return;
  disclaimer.classList.add('show');
  disclaimer.setAttribute('aria-hidden', 'false');
  // Lock scroll
  document.documentElement.style.overflow = 'hidden';
}

function hideDisclaimer() {
  if (!disclaimer) return;
  disclaimer.classList.remove('show');
  disclaimer.setAttribute('aria-hidden', 'true');
  document.documentElement.style.overflow = '';
}

// Always show disclaimer on each page load and first visit
showDisclaimer();

proceedBtn?.addEventListener('click', () => {
  hideDisclaimer();
});

leaveBtn?.addEventListener('click', () => {
  // Redirect to a neutral page
  window.location.href = 'https://www.google.com';
});

// Accessible close on Escape if visible
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && disclaimer?.classList.contains('show')) {
    hideDisclaimer();
  }
});

// Intersection reveal animations
const revealTargets = Array.from(document.querySelectorAll('.section, .card, .timeline .event, .hero-copy, .hero-media'));
revealTargets.forEach((el) => el.classList.add('reveal'));

const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach((el, i) => {
  el.style.transitionDelay = `${Math.min(i * 60, 360)}ms`;
  io.observe(el);
});

// Optional client-side success message for formsubmit redirect
const params = new URLSearchParams(window.location.search);
if (params.get('success') === '1') {
  const status = document.getElementById('formStatus');
  if (status) {
    status.style.display = 'block';
    status.textContent = 'Thank you. Your message has been sent.';
  }
}

// AJAX submit for contact form to avoid redirect
const contactForm = document.querySelector('form.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const statusEl = document.getElementById('formStatus');
    const submitBtn = contactForm.querySelector('button[type="submit"]');

    if (statusEl) {
      statusEl.style.display = 'block';
      statusEl.textContent = 'Sending…';
    }
    if (submitBtn) submitBtn.disabled = true;

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) {
        // Try to read error message from server
        let message = 'Something went wrong. Please try again later.';
        try {
          const data = await response.json();
          if (data && data.message) message = data.message;
        } catch (_) {
          // ignore JSON parse errors
        }
        throw new Error(message);
      }

      // Success
      contactForm.reset();
      if (statusEl) {
        statusEl.style.display = 'block';
        statusEl.textContent = 'Form submitted successfully. We will get back to you shortly.';
      }
    } catch (error) {
      if (statusEl) {
        statusEl.style.display = 'block';
        statusEl.textContent = error instanceof Error ? error.message : 'Submission failed.';
      }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

