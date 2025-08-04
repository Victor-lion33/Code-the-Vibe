const toggle = document.getElementById('toggleTheme');
const body = document.body;
const modeLabel = document.getElementById('modeLabel');

toggle.addEventListener('change', () => {
  body.classList.toggle('dark');
  const isDark = body.classList.contains('dark');
  modeLabel.textContent = isDark ? '🌚 Dark' : '🌞 Light';
});
