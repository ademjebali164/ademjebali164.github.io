const burger = document.querySelector('.navbar-burger');
const menu = document.querySelector('.navbar-menu');

burger.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('is-active');
  burger.classList.toggle('is-active', isOpen);
  burger.setAttribute('aria-expanded', isOpen);
});
