const checkbox = document.querySelector('#navbar input[type="checkbox"]');
checkbox.addEventListener('change', () => {
  document.body.classList.toggle('dark', checkbox.checked);
  localStorage.setItem('theme', checkbox.checked ? 'dark' : 'light');
});
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
  checkbox.checked = true;
}
