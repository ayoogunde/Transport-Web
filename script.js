const menuBtn = document.getElementById('menu-btn');
const navbar = document.querySelector('.navbar');

menuBtn.addEventListener('click', () => {
  navbar.classList.toggle('open');
});

navbar.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navbar.classList.remove('open'));
});