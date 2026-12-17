
const partsList = document.getElementById('parts-list');
const addPartButton = document.getElementById('add-part');

// Добавление новой пары полей
addPartButton.addEventListener('click', function () {

    // Копируем первую группу полей
    const originalGroup = partsList.querySelector('.part-group');
    const newGroup = originalGroup.cloneNode(true);

    // Очищаем значения и сбрасываем состояние списков
    newGroup.querySelectorAll('.custom-select').forEach(select => {
        select.classList.remove('open');

        const input = select.querySelector('.custom-select__input');
        input.value = '';

        select.querySelectorAll('.custom-select__option').forEach(option => {
            option.style.display = '';
        });

        const emptyMessage = select.querySelector('.custom-select__empty');
        if (emptyMessage) emptyMessage.remove();
    });

    // Добавляем кнопку удаления
    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.className = 'remove-part';
    removeButton.textContent = 'Удалить запчасть';

    newGroup.appendChild(removeButton);

    // Добавляем новую группу
    partsList.appendChild(newGroup);
});


// Удаление дополнительной группы
partsList.addEventListener('click', function (event) {

    if (event.target.classList.contains('remove-part')) {
        event.target.closest('.part-group').remove();
    }

});


// Работа поисковых выпадающих списков
function closeAllSelects() {
    document.querySelectorAll('.custom-select.open').forEach(select => {
        select.classList.remove('open');
    });
}


// Открытие списка и выбор варианта
document.addEventListener('click', function (event) {

    const option = event.target.closest('.custom-select__option');

    // Выбор варианта
    if (option) {
        const select = option.closest('.custom-select');
        const input = select.querySelector('.custom-select__input');

        input.value = option.textContent.trim();
        select.classList.remove('open');

        return;
    }

    const currentSelect = event.target.closest('.custom-select');

    // Клик вне списка
    if (!currentSelect) {
        closeAllSelects();
        return;
    }

    // Клик по стрелке
    if (event.target.closest('.custom-select__arrow')) {
        const wasOpen = currentSelect.classList.contains('open');

        closeAllSelects();

        if (!wasOpen) {
            currentSelect.classList.add('open');
        }

        return;
    }

    // Клик по полю
    if (event.target.classList.contains('custom-select__input')) {
        closeAllSelects();
        currentSelect.classList.add('open');
    }

});


// Открытие при получении фокуса
document.addEventListener('focusin', function (event) {

    if (event.target.classList.contains('custom-select__input')) {
        const select = event.target.closest('.custom-select');

        closeAllSelects();
        select.classList.add('open');
    }

});


// Поиск вариантов
document.addEventListener('input', function (event) {

    if (!event.target.classList.contains('custom-select__input')) {
        return;
    }

    const select = event.target.closest('.custom-select');
    const searchValue = event.target.value.toLowerCase().trim();

    const options = select.querySelectorAll('.custom-select__option');

    let found = false;

    options.forEach(option => {
        const matches = option.textContent.toLowerCase().includes(searchValue);

        option.style.display = matches ? '' : 'none';

        if (matches) found = true;
    });

    // Сообщение, если ничего не найдено
    let emptyMessage = select.querySelector('.custom-select__empty');

    if (!found) {
        if (!emptyMessage) {
            emptyMessage = document.createElement('div');
            emptyMessage.className = 'custom-select__empty';
            emptyMessage.textContent = 'Ничего не найдено';

            select.querySelector('.custom-select__dropdown')
                .appendChild(emptyMessage);
        }
    } else if (emptyMessage) {
        emptyMessage.remove();
    }

});
