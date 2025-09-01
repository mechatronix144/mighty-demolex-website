/* Mobile menu toggle */
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('show');
  });
}

/* Close dropdown menu on outside click (mobile) */
document.addEventListener('click', (e) => {
  if (!e.target.closest('.navbar')) {
    nav && nav.classList.remove('show');
    toggle && toggle.setAttribute('aria-expanded', 'false');
  }
});
