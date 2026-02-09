const toggleBtn = document.querySelector('.nav-toggle');
const nav = document.querySelector('header nav');

toggleBtn.addEventListener('click', () => {
  nav.classList.toggle('active');
  toggleBtn.classList.toggle('active');
});
