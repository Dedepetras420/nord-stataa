const menuToggle = document.getElementById('menuToggle');
const menu = document.getElementById('menu');
const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    menu.classList.toggle('open');
  });
}

if (menu) {
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => menu.classList.remove('open'));
  });
}

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    formMessage.textContent = 'Užklausa paruošta. Šią formą vėliau galima prijungti prie el. pašto arba Formspree.';
    form.reset();
  });
}
