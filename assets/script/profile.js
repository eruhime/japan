document.addEventListener('DOMContentLoaded', () => {

    // --- ПЕРЕМЕННЫЕ ---
    const tabs = document.querySelectorAll('.profile-tab-item');
    const contents = document.querySelectorAll('.tab-content');
    const sidebar = document.getElementById('content-sidebar-card');
    const sidebarBlocks = document.querySelectorAll('.sidebar-content');
    const indicator = document.getElementById('profile-tab-indicator');

    // --- ТАБЫ И САЙДБАР ---
    function switchTab(tabName) {
        // Переключение контента
        contents.forEach(c => {
            if (c.dataset.tab === tabName) c.classList.add('active');
            else c.classList.remove('active');
        });

        // Управление сайдбаром (скрываем для Отзывов и Истории)
        if (tabName === 'reviews' || tabName === 'history') {
            sidebar.style.display = 'none';
        } else {
            sidebar.style.display = 'block';
            sidebarBlocks.forEach(b => {
                if (b.dataset.tab === tabName) b.classList.add('active');
                else b.classList.remove('active');
            });
        }
    }

    // Клик по табам
    tabs.forEach(btn => {
        btn.addEventListener('click', () => {
            tabs.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Анимация полоски
            indicator.style.left = `${btn.offsetLeft}px`;
            indicator.style.width = `${btn.offsetWidth}px`;

            switchTab(btn.dataset.tab);
        });
    });

    // Инициализация полоски при загрузке
    const activeTab = document.querySelector('.profile-tab-item.active');
    if (activeTab) {
        setTimeout(() => {
            indicator.style.left = `${activeTab.offsetLeft}px`;
            indicator.style.width = `${activeTab.offsetWidth}px`;
        }, 50);
    }

    // --- ФИЛЬТР: ТАЙТЛЫ ---
    const titleBtns = document.querySelectorAll('#titles-filter-list .sidebar-filter-item');
    const titleCards = document.querySelectorAll('#titles-grid .title-card');
    const emptyTitles = document.getElementById('empty-msg-titles');

    // Обновление счетчиков
    function updateTitleCounts() {
        const counts = { all: 0, reading: 0, planned: 0, dropped: 0, read: 0, favorite: 0 };
        titleCards.forEach(c => {
            counts.all++;
            const cat = c.dataset.category;
            if (counts[cat] !== undefined) counts[cat]++;
        });

        Object.keys(counts).forEach(key => {
            const el = document.getElementById(`cnt-${key}`);
            if (el) el.innerText = counts[key];
        });
    }
    updateTitleCounts();

    // Логика фильтрации
    titleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            titleBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            let visible = 0;

            titleCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = 'block';
                    visible++;
                } else {
                    card.style.display = 'none';
                }
            });
            emptyTitles.style.display = (visible === 0) ? 'block' : 'none';
        });
    });

    // --- ФИЛЬТР: КОММЕНТАРИИ ---
    const commentRadios = document.querySelectorAll('input[name="comment-sort"]');
    const commentItems = document.querySelectorAll('.comment-item');
    const emptyComments = document.getElementById('empty-msg-comments');

    commentRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            const val = e.target.value;
            let visible = 0;

            commentItems.forEach(item => {
                if (val === 'all' || item.dataset.sort === val) {
                    item.style.display = 'block';
                    visible++;
                } else {
                    item.style.display = 'none';
                }
            });
            emptyComments.style.display = (visible === 0) ? 'block' : 'none';
        });
    });

    // --- ФИЛЬТР: КОЛЛЕКЦИИ ---
    const collectionRadios = document.querySelectorAll('input[name="collection-filter"]');
    const collectionItems = document.querySelectorAll('.collection-card');
    const emptyCollections = document.getElementById('empty-msg-collections');

    collectionRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            const val = e.target.value;
            let visible = 0;

            collectionItems.forEach(item => {
                if (val === item.dataset.type) {
                    item.style.display = 'block';
                    visible++;
                } else {
                    item.style.display = 'none';
                }
            });
            emptyCollections.style.display = (visible === 0) ? 'block' : 'none';
        });
    });

    // --- ФИЛЬТР: ОТЗЫВЫ ---
    const reviewBtns = document.querySelectorAll('.reviews-filter-btn');
    const reviewCards = document.querySelectorAll('.review-card');
    const emptyReviews = document.getElementById('empty-msg-reviews');

    reviewBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            reviewBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            let visible = 0;

            reviewCards.forEach(card => {
                if (filter === 'all' || card.dataset.type === filter) {
                    card.style.display = 'flex'; // Flex для отзывов
                    visible++;
                } else {
                    card.style.display = 'none';
                }
            });
            emptyReviews.style.display = (visible === 0) ? 'block' : 'none';
        });
    });

    // --- РЕДАКТИРОВАНИЕ (СЕЛЕКТОР) ---
    const editPanel = document.getElementById('edit-panel');
    const grid = document.getElementById('titles-grid');
    const selectedCountSpan = document.getElementById('selected-count');
    const btnSelectAll = document.getElementById('btn-select-all');
    let isEditMode = false;
    let selectedIds = new Set();

    // Открыть панель
    document.getElementById('edit-trigger-btn').addEventListener('click', () => {
        isEditMode = true;
        editPanel.classList.add('active');
        grid.classList.add('editing-mode');
    });

    // Закрыть панель
    document.getElementById('btn-edit-close').addEventListener('click', () => {
        isEditMode = false;
        editPanel.classList.remove('active');
        grid.classList.remove('editing-mode');
        selectedIds.clear();
        document.querySelectorAll('.title-card.selected').forEach(c => c.classList.remove('selected'));
        selectedCountSpan.innerText = '0';
    });

    // Выбор карточки кликом
    grid.addEventListener('click', (e) => {
        if (!isEditMode) return;
        const card = e.target.closest('.title-card');
        if (card) {
            if (e.target.tagName === 'A') e.preventDefault(); // Блокируем ссылки
            const id = card.dataset.id;

            if (selectedIds.has(id)) {
                selectedIds.delete(id);
                card.classList.remove('selected');
            } else {
                selectedIds.add(id);
                card.classList.add('selected');
            }
            selectedCountSpan.innerText = selectedIds.size;
        }
    });

    // Кнопка "Выбрать все" (только видимые)
    btnSelectAll.addEventListener('click', () => {
        const visibleCards = document.querySelectorAll('.title-card:not([style*="display: none"])');
        
        // Если все видимые уже выбраны -> снять выбор
        if (selectedIds.size === visibleCards.length && visibleCards.length > 0) {
            selectedIds.clear();
            visibleCards.forEach(c => c.classList.remove('selected'));
        } else {
            // Иначе -> выбрать все видимые
            visibleCards.forEach(c => {
                selectedIds.add(c.dataset.id);
                c.classList.add('selected');
            });
        }
        selectedCountSpan.innerText = selectedIds.size;
    });

    // --- МОДАЛЬНЫЕ ОКНА ---
    const modalMove = document.getElementById('modal-move');
    const modalDelete = document.getElementById('modal-delete');

    function openModal(modal) {
        if (selectedIds.size > 0) modal.classList.add('active');
    }
    function closeModal(modal) {
        modal.classList.remove('active');
    }

    document.getElementById('btn-move-open').addEventListener('click', () => openModal(modalMove));
    document.getElementById('btn-delete-open').addEventListener('click', () => openModal(modalDelete));

    // Закрытие по крестику и кнопке "Отмена"
    document.querySelectorAll('.modal-close, .modal-btn-cancel').forEach(btn => {
        btn.addEventListener('click', () => {
            closeModal(modalMove);
            closeModal(modalDelete);
        });
    });
});