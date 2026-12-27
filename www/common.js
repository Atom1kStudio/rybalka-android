// Время суток
function updateTimeOfDay() {
  const now = new Date();
  const h = now.getHours();
  let phase, label;
  if (h >= 5 && h < 11) { phase = 'dawn'; label = '🌅 Рассвет'; }
  else if (h >= 11 && h < 17) { phase = 'day'; label = '☀️ День'; }
  else if (h >= 17 && h < 22) { phase = 'dusk'; label = '🌇 Закат'; }
  else { phase = 'night'; label = '🌙 Ночь'; }
  document.body.className = 'time-' + phase;
  const tl = document.getElementById('timeLabel');
  if (tl) tl.textContent = label;
  const tn = document.getElementById('timeNow');
  if (tn) tn.textContent = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
}
updateTimeOfDay();
setInterval(updateTimeOfDay, 60000);

// Подсветка активной страницы в меню
document.querySelectorAll('.nav-links a').forEach(a => {
  if (a.href === location.href) a.classList.add('active');
});
