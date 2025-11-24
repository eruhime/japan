// ждем загрузку дом-дерева
document.addEventListener('DOMContentLoaded', () => {

  // основные блоки
  const mainBlock = document.getElementById('main-auth-block');
  const confirmBlock = document.getElementById('confirm-auth-block');

  // переключалка вкладок
  window.switchTab = function(tabName) {
    // сбрасываем активные классы везде
    document.querySelectorAll('.tab-item').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));

    // включаем нужный контент (ищем по id="tab-...")
    const activeContent = document.getElementById(`tab-${tabName}`);
    if (activeContent) activeContent.classList.add('active');

    // ищем нажатую кнопку по атрибуту и светим её
    const activeBtn = document.querySelector(`.tab-item[onclick*="${tabName}"]`);
    if (activeBtn) activeBtn.classList.add('active');
  };

  // имитация входа
  window.simulateLogin = function() {
    if (mainBlock && confirmBlock) {
      mainBlock.style.display = 'none';
      confirmBlock.style.display = 'block';
    }
  };

  // отмена / выход
  window.cancelLogin = function() {
    if (mainBlock && confirmBlock) {
      confirmBlock.style.display = 'none';
      mainBlock.style.display = 'block';
      // возвращаем на вкладку входа
      window.switchTab('login');
    }
  };

});