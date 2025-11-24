document.addEventListener('DOMContentLoaded', () => {

    // сайдбар
    const tocBtn = document.getElementById('tocBtn');
    const drawer = document.getElementById('sidebarDrawer');
    const overlay = document.getElementById('sidebarOverlay');
    const sortBtn = document.getElementById('sortBtn');
    const chapterList = document.getElementById('chapterList');

    // открытие
    tocBtn.addEventListener('click', () => {
        drawer.classList.add('open');
        overlay.classList.remove('hidden');
    });

    // закрытие
    overlay.addEventListener('click', () => {
        drawer.classList.remove('open');
        overlay.classList.add('hidden');
    });

    // сортировка
    sortBtn.addEventListener('click', () => {
        const chapters = Array.from(chapterList.children);
        chapterList.innerHTML = '';
        chapters.reverse().forEach(ch => chapterList.appendChild(ch));
    });

    // комментарии
    const cmtContainer = document.getElementById('commentContainer');
    const cmtInput = document.getElementById('commentInput');
    const cmtActions = document.getElementById('commentActions');
    const cancelBtn = document.getElementById('cancelComment');

    // фокус
    cmtInput.addEventListener('focus', () => {
        cmtContainer.classList.add('focused');
        cmtActions.classList.remove('hidden');
    });

    // отмена
    cancelBtn.addEventListener('click', () => {
        cmtContainer.classList.remove('focused');
        cmtActions.classList.add('hidden');
        cmtInput.value = '';
    });

});