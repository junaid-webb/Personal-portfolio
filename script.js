const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelector('.nav-links');
const stackButton = document.querySelector('#stackToggle');
const stackList = document.querySelector('#stackList');

menuButton?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? 'Close' : 'Menu';
});

document.querySelectorAll('.nav-links a').forEach((link) => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  if (menuButton) menuButton.textContent = 'Menu';
}));

stackButton?.addEventListener('click', () => {
  const open = stackList.classList.toggle('open');
  stackButton.setAttribute('aria-expanded', String(open));
  stackButton.innerHTML = `View technologies <span>${open ? '−' : '+'}</span>`;
});

document.addEventListener('pointermove', (event) => {
  const glow = document.querySelector('.cursor-glow');
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
});

document.querySelector('#year').textContent = new Date().getFullYear();
