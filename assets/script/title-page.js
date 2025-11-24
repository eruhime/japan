document.addEventListener('DOMContentLoaded', () => {

    // статус
    const addStatusBtn = document.getElementById('addStatusBtn');
    const removeStatusBtn = document.getElementById('removeStatusBtn');
    const statusDropdown = document.getElementById('statusDropdown');
    const statusMenuItems = statusDropdown.querySelectorAll('.menu-item');
    let currentStatus = null;

    const statusMap = {
        'read': { label: 'Читаю', className: 'status-read' },
        'plan': { label: 'В планах', className: 'status-plan' },
        'dropped': { label: 'Брошено', className: 'status-dropped' },
        'finished': { label: 'Прочитано', className: 'status-finished' },
        'favorite': { label: 'Любимые', className: 'status-favorite' }
    };

    // обновление ui
    function updateStatusUI(status) {
        currentStatus = status;
        addStatusBtn.className = 'btn btn-add-status';

        if (status && statusMap[status]) {
            const info = statusMap[status];
            addStatusBtn.textContent = info.label;
            addStatusBtn.classList.add(info.className);
            removeStatusBtn.removeAttribute('disabled');
        } else {
            addStatusBtn.textContent = 'Добавить в...';
            removeStatusBtn.setAttribute('disabled', 'disabled');
        }

        statusDropdown.classList.add('hidden');
    }

    // клики
    addStatusBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        statusDropdown.classList.toggle('hidden');
    });

    statusMenuItems.forEach(item => {
        item.addEventListener('click', () => {
            updateStatusUI(item.dataset.status);
        });
    });

    removeStatusBtn.addEventListener('click', () => {
        if (currentStatus) updateStatusUI(null);
    });

    document.addEventListener('click', (e) => {
        if (!statusDropdown.contains(e.target) && e.target !== addStatusBtn) {
            statusDropdown.classList.add('hidden');
        }
    });

    // табы
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(t => {
        t.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));

            t.classList.add('active');
            document.getElementById(t.dataset.tab).classList.add('active');
        });
    });

    // главы
    const list = document.getElementById('chaptersList');
    document.getElementById('sortChapters').addEventListener('click', () => {
        const arr = Array.from(list.children);
        list.innerHTML = '';
        arr.reverse().forEach(el => list.appendChild(el));
    });

    // комментарии
    const cmtWrapper = document.getElementById('commentWrapper');
    const cmtInp = document.getElementById('commentInput');
    const cmtCancel = document.getElementById('commentCancel');

    cmtInp.addEventListener('focus', () => cmtWrapper.classList.add('focused'));
    cmtCancel.addEventListener('click', () => {
        cmtWrapper.classList.remove('focused');
        cmtInp.value = '';
    });

    // отзывы
    const reviewTabs = document.querySelectorAll('.r-tab-item');
    reviewTabs.forEach(rt => {
        rt.addEventListener('click', () => {
            reviewTabs.forEach(b => b.classList.remove('active'));
            rt.classList.add('active');
        });
    });

    // форма отзыва
    const placeholder = document.getElementById('reviewPlaceholderText');
    const expanded = document.getElementById('reviewExpanded');
    const btnParams = document.getElementById('btnParams');
    const paramsMenu = document.getElementById('paramsMenu');

    placeholder.addEventListener('click', () => {
        placeholder.classList.add('hidden');
        expanded.classList.remove('hidden');
    });

    btnParams.addEventListener('click', (e) => {
        e.stopPropagation();
        paramsMenu.classList.toggle('hidden');
    });

    paramsMenu.querySelectorAll('.p-item').forEach(item => {
        item.addEventListener('click', () => {
            btnParams.textContent = item.textContent;
            paramsMenu.classList.add('hidden');
        });
    });

    // логика звезд
    function setupStarRating(stars) {
        stars.forEach((star, index) => {
            star.addEventListener('click', () => {
                stars.forEach((s, i) => {
                    if (i <= index) s.classList.add('active');
                    else s.classList.remove('active');
                });
            });
        });
    }

    setupStarRating(document.querySelectorAll('.r-star'));

    // попап оценки
    const overlay = document.getElementById('ratingOverlay');
    const colorBlock = document.getElementById('popupColorBlock');
    const circleNum = document.getElementById('circleNumber');
    const pStars = document.querySelectorAll('.p-star');

    document.getElementById('openRatePopup').addEventListener('click', () => overlay.classList.remove('hidden'));
    document.getElementById('closePopup').addEventListener('click', () => overlay.classList.add('hidden'));
    document.getElementById('cancelPopup').addEventListener('click', () => overlay.classList.add('hidden'));

    setupStarRating(pStars);

    // цвета рейтинга
    const ratingColors = [
        '#f21313', '#f49d5a', '#eccb77', '#faee6b', '#f9f966',
        '#a6f69c', '#78f967', '#51ef45', '#4cdb45', '#2ca728'
    ];

    pStars.forEach((star, index) => {
        star.addEventListener('click', () => {
            const val = index + 1;
            circleNum.classList.remove('hidden');
            circleNum.textContent = val;

            // берем цвет из массива по индексу
            if (ratingColors[index]) {
                colorBlock.style.backgroundColor = ratingColors[index];
            }
        });
    });

});