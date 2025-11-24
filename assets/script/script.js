// карусель
const swiperEl = document.querySelector('swiper-container');

if (swiperEl) {
  Object.assign(swiperEl, {
    slidesPerView: 3,
    centeredSlides: true,
    spaceBetween: 30,
    loop: true,
    pagination: { type: 'fraction' },
    navigation: true,
    virtual: {
      slides: [
        '<a href="pages/category-catalog.html"><img src="assets/img/kami.jpg" alt=""></a>',
        '<a href="pages/category-catalog.html"><img src="assets/img/yukai.jpg" alt=""></a>',
        '<a href="pages/category-catalog.html"><img src="assets/img/urey.jpg" alt=""></a>',
        '<a href="pages/category-catalog.html"><img src="assets/img/77.jpg" alt=""></a>',
        '<a href="pages/category-catalog.html"><img src="assets/img/7dodsoghappiness.jpg" alt=""></a>',
        '<a href="pages/category-catalog.html"><img src="assets/img/sacredbeings.jpg" alt=""></a>',
        '<a href="pages/category-catalog.html"><img src="assets/img/shamanism.jpg" alt=""></a>',
        '<a href="pages/category-catalog.html"><img src="assets/img/theothesword.jpg" alt=""></a>',
        '<a href="pages/category-catalog.html"><img src="assets/img/undefinedcreatures.jpg" alt=""></a>'
      ],
    },
  });
  swiperEl.initialize();
}

// видео (клик по самому видео)
const video = document.getElementById('myVideo');

if (video) {
  video.addEventListener('click', (e) => {
    e.stopPropagation();
    
    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  });
}

// поиск (всплывашка)
document.addEventListener('DOMContentLoaded', () => {
  
  const openSearchBtn = document.querySelector('.search-box'); 
  const overlay = document.getElementById('searchOverlay');
  const closeBtn = document.getElementById('closeModal');
  const resultsList = document.getElementById('resultsList'); 
  const modalInput = document.querySelector('.modal-search-input');

  // проверка на существование (чтоб не ломалось на других страницах)
  if (!openSearchBtn || !overlay) return;

  // открыть
  openSearchBtn.addEventListener('click', () => {
    overlay.classList.add('active');
    if(modalInput) modalInput.focus();
  });

  // закрыть крестиком
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      overlay.classList.remove('active');
    });
  }

  // закрыть фоном
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.remove('active');
    }
  });

  // генерация заглушек (серые блоки)
  if (resultsList) {
    for (let i = 0; i < 3; i++) { 
      const block = document.createElement('div');
      block.classList.add('content-block'); 
      resultsList.appendChild(block);
    }
  }
  
  // переключение табов
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });
});