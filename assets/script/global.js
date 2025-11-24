/* Этот файл будет содержать ГЛОБАЛЬНЫЙ код,
  который нужен на КАЖДОЙ странице.
*/

// Ждем, пока весь HTML-документ загрузится
document.addEventListener('DOMContentLoaded', () => {
  
  // Находим наши кнопки и меню
  const menuTrigger = document.getElementById('user-menu-trigger');
  const dropdownMenu = document.getElementById('user-menu-dropdown');

  // Находим все кнопки, которые открывают подменю
  const submenuToggles = document.querySelectorAll('[data-toggle]');

  if (menuTrigger && dropdownMenu) {
    
    // 1. Открытие/Закрытие основного меню
    menuTrigger.addEventListener('click', (event) => {
      event.stopPropagation(); // (Останавливаем "всплытие" клика)
      dropdownMenu.classList.toggle('show');
    });

    // 2. Логика подменю (Профиль, Каталог, Другое)
    submenuToggles.forEach(toggle => {
      toggle.addEventListener('click', (event) => {
        event.preventDefault(); // (Не переходим по ссылке)
        
        const submenuId = toggle.dataset.toggle;
        const submenu = document.getElementById(submenuId);
        
        if (submenu) {
          submenu.classList.toggle('show');
          toggle.classList.toggle('active'); // (Поворачиваем стрелку)
        }
      });
    });

    // 3. Закрытие меню, если кликнуть "мимо"
    window.addEventListener('click', () => {
      if (dropdownMenu.classList.contains('show')) {
        dropdownMenu.classList.remove('show');
        
        // (Закрываем все подменю и "отворачиваем" стрелки)
        document.querySelectorAll('.dropdown-submenu.show').forEach(s => s.classList.remove('show'));
        document.querySelectorAll('.dropdown-link.active').forEach(l => l.classList.remove('active'));
      }
    });
    
    // 4. Не даем меню закрыться при клике ВНУТРИ него
    dropdownMenu.addEventListener('click', (event) => {
      event.stopPropagation();
    });
  }

  // --- Запускаем иконки Feather ---
  if (typeof feather !== 'undefined') {
    feather.replace();
  }
});