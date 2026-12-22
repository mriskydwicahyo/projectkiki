const themeButton = document.querySelector('#theme');
themeButton.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('portfolio-theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});
if (localStorage.getItem('portfolio-theme') === 'dark') document.body.classList.add('dark');
