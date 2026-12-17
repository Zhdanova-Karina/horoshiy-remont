document.querySelectorAll('.custom-select').forEach(select => {
    const input = select.querySelector('.custom-select__input');
    const dropdown = select.querySelector('.custom-select__dropdown');
    const options = [...dropdown.querySelectorAll('.custom-select__option')];

    // Открытие списка
    input.addEventListener('focus', () => {
        select.classList.add('open');
        filterOptions();
    });

    input.addEventListener('input', filterOptions);

    // Поиск категорий
    function filterOptions() {
        const value = input.value.toLowerCase();
        let found = false;

        options.forEach(option => {
            const match = option.textContent.toLowerCase().includes(value);

            option.style.display = match ? 'block' : 'none';

            if (match) found = true;
        });

        let empty = dropdown.querySelector('.custom-select__empty');

        if (!found) {
            if (!empty) {
                empty = document.createElement('div');
                empty.className = 'custom-select__empty';
                empty.textContent = 'Категории не найдены';
                dropdown.appendChild(empty);
            }
        } else if (empty) {
            empty.remove();
        }
    }

    // Выбор категории
    options.forEach(option => {
        option.addEventListener('click', () => {
            input.value = option.textContent;
            select.classList.remove('open');
        });
    });

    // Закрытие при клике вне поля
    document.addEventListener('click', event => {
        if (!select.contains(event.target)) {
            select.classList.remove('open');
        }
    });
});