document.documentElement.classList.add('js');

const header = document.querySelector('#site-header');
const progressBar = document.querySelector('.scroll-progress span');

function onScroll() {
  const doc = document.documentElement;
  const max = doc.scrollHeight - doc.clientHeight;
  const ratio = max > 0 ? doc.scrollTop / max : 0;
  if (progressBar) progressBar.style.transform = `scaleX(${ratio})`;
  if (header) header.classList.toggle('is-scrolled', doc.scrollTop > 8);
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const menuButton = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('#primary-nav');

if (menuButton && primaryNav) {
  function closeNavigation() {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    primaryNav.classList.remove('is-open');
  }

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
      closeNavigation();
      return;
    }

    menuButton.setAttribute('aria-expanded', 'true');
    menuButton.setAttribute('aria-label', 'Close navigation');
    primaryNav.classList.add('is-open');
  });

  primaryNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeNavigation);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeNavigation();
      menuButton.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (header && !header.contains(event.target) && menuButton.getAttribute('aria-expanded') === 'true') {
      closeNavigation();
    }
  });
}

function openDialog(id) {
  const dialog = document.getElementById(id);
  if (!dialog) return;
  if (typeof dialog.showModal === 'function') {
    if (!dialog.open) dialog.showModal();
  } else {
    dialog.setAttribute('open', '');
  }
}

document.querySelectorAll('[data-dialog]').forEach((trigger) => {
  trigger.addEventListener('click', (event) => {
    event.preventDefault();
    openDialog(trigger.getAttribute('data-dialog'));
  });
});

document.querySelectorAll('dialog').forEach((dialog) => {
  dialog.querySelectorAll('[data-close-dialog]').forEach((button) => {
    button.addEventListener('click', () => dialog.close());
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
});

const cookieDialog = document.querySelector('#cookie-dialog');
const cookieSettings = document.querySelector('#cookie-settings');
if (cookieDialog && cookieSettings) {
  cookieSettings.addEventListener('click', () => openDialog('cookie-dialog'));
  const savePreference = document.querySelector('#save-cookie-preference');
  if (savePreference) {
    savePreference.addEventListener('click', () => {
      try {
        window.localStorage.setItem('alpha-cookie-preference', 'essential-only');
      } catch {
        // The preference is optional when browser storage is unavailable.
      }
      cookieDialog.close();
    });
  }
}

const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const data = new FormData(contactForm);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const subject = String(data.get('subject') || 'Project inquiry').trim();
    const message = String(data.get('message') || '').trim();
    const mailSubject = encodeURIComponent(`${subject} — from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:collinsodiera8@gmail.com?subject=${mailSubject}&body=${body}`;
  });
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealElements = document.querySelectorAll('.reveal');
if (revealElements.length) {
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((element) => element.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealElements.forEach((element) => observer.observe(element));
  }
}

const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());
