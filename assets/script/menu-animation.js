document.addEventListener('DOMContentLoaded', () => {

  /* меню профиля */
  const menuTrigger = document.getElementById('menu-trigger');
  const menuPopup = document.getElementById('user-menu-popup');

  if (menuTrigger && menuPopup) {
    
    // клик по кнопке меню
    menuTrigger.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation(); 
      
      const isOpen = menuPopup.classList.toggle('show');
      menuTrigger.setAttribute('aria-expanded', isOpen);
    });

    // клик внутри не закрывает меню
    menuPopup.addEventListener('click', (event) => {
      event.stopPropagation();
    });

    // клик снаружи закрывает
    window.addEventListener('click', () => {
      if (menuPopup.classList.contains('show')) {
        menuPopup.classList.remove('show');
        menuTrigger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* другие дропдауны (на будущее) */
  const toggles = document.querySelectorAll('.menu-dropdown-toggle');

  toggles.forEach(toggle => {
    toggle.addEventListener('click', (event) => {
      const submenuId = toggle.dataset.toggle;
      const submenu = document.getElementById(submenuId);

      if (submenu) {
        submenu.classList.toggle('show');
        toggle.classList.toggle('active');
      }
    });
  });

});