const header = document.querySelector('.header');
let lastScrollY = window.scrollY;
let scrollTimeout;

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    clearTimeout(scrollTimeout);

    // В самом верху страницы (до 50px) меню всегда открыто
    if (currentScrollY <= 50) {
        header.classList.remove('header--menu-hidden');
        lastScrollY = currentScrollY;
        return;
    }

    if (currentScrollY > lastScrollY) {
        // Крутим ВНИЗ — скрываем меню
        header.classList.add('header--menu-hidden');
    } else if (currentScrollY < lastScrollY) {
        // Крутим ВВЕРХ — показываем меню
        header.classList.remove('header--menu-hidden');
    }

    lastScrollY = currentScrollY;

    // При остановке скролла (через 250 мс) — показываем меню
    scrollTimeout = setTimeout(() => {
        header.classList.remove('header--menu-hidden');
    }, 250);
});
