document.addEventListener('DOMContentLoaded', () => {
    
  // элементы
  const openBtn = document.getElementById('open-modal-btn');
  const overlay = document.getElementById('modal-overlay');

  // проверка на существование
  if (!openBtn || !overlay) return;

  // открыть
  openBtn.addEventListener('click', () => {
    overlay.style.display = 'flex';
  });

  // закрыть (клик вне окна)
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.style.display = 'none';
    }
  });

});