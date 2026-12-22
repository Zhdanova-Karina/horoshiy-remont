
document.addEventListener('DOMContentLoaded', () => {

    // Фильтры
    const categoryDropdown = document.querySelector('[data-filter="category"]');
    const typeDropdown = document.querySelector('[data-filter="type"]');

    const categoryButton = categoryDropdown.querySelector('.filter-button');
    const typeButton = typeDropdown.querySelector('.filter-button');

    const categoryLabel = categoryDropdown.querySelector('.filter-label');
    const typeLabel = typeDropdown.querySelector('.filter-label');

    const categoryOptions = categoryDropdown.querySelector('.filter-options');
    const typeOptions = typeDropdown.querySelector('.filter-options');

    // Типы запчастей для каждой категории
    const partTypes = {

        washing: [
            { value: 'bearing', label: 'Подшипники' },
            { value: 'hatch', label: 'Люки' },
            { value: 'module', label: 'Модули' }
        ],

        fridge: [
            { value: 'compressor', label: 'Компрессоры' },
            { value: 'thermostat', label: 'Термостаты' },
            { value: 'seal', label: 'Уплотнители' }
        ],

        oven: [
            { value: 'heating', label: 'Нагревательные элементы' },
            { value: 'thermostat', label: 'Термостаты' },
            { value: 'switch', label: 'Переключатели' }
        ]

    };

    // Выбранные значения
    let selectedCategory = 'washing';
    let selectedType = 'all';


    // Создание списка типов запчастей
    function updateTypeOptions() {

        typeOptions.innerHTML = '';

        // Кнопка "Все"
        const allOption = document.createElement('button');
        allOption.type = 'button';
        allOption.dataset.value = 'all';
        allOption.textContent = 'Все';

        typeOptions.appendChild(allOption);

        // Типы выбранной категории
        partTypes[selectedCategory].forEach(type => {

            const option = document.createElement('button');

            option.type = 'button';
            option.dataset.value = type.value;
            option.textContent = type.label;

            typeOptions.appendChild(option);

        });

        updateSelectedOption(typeOptions, selectedType);

    }


    // Подсветка выбранного пункта
    function updateSelectedOption(container, value) {

        container.querySelectorAll('button').forEach(option => {

            option.classList.toggle(
                'selected',
                option.dataset.value === value
            );

        });

    }


    // Открытие фильтров
    categoryButton.addEventListener('click', () => {

        categoryDropdown.classList.toggle('active');
        typeDropdown.classList.remove('active');

    });

    typeButton.addEventListener('click', () => {

        typeDropdown.classList.toggle('active');
        categoryDropdown.classList.remove('active');

    });


    // Выбор категории
    categoryOptions.addEventListener('click', event => {

        const option = event.target.closest('button');

        if (!option) return;

        selectedCategory = option.dataset.value;
        selectedType = 'all';

        categoryLabel.textContent = option.textContent;
        typeLabel.textContent = 'Все';

        updateSelectedOption(categoryOptions, selectedCategory);

        // Обновляем список типов
        updateTypeOptions();

        categoryDropdown.classList.remove('active');

    });


    // Выбор типа запчасти
    typeOptions.addEventListener('click', event => {

        const option = event.target.closest('button');

        if (!option) return;

        selectedType = option.dataset.value;

        typeLabel.textContent = option.textContent;

        updateSelectedOption(typeOptions, selectedType);

        typeDropdown.classList.remove('active');

    });


    // Закрытие фильтров при клике вне них
    document.addEventListener('click', event => {

        if (!categoryDropdown.contains(event.target)) {
            categoryDropdown.classList.remove('active');
        }

        if (!typeDropdown.contains(event.target)) {
            typeDropdown.classList.remove('active');
        }

    });


    // Начальная настройка
    updateSelectedOption(categoryOptions, selectedCategory);
    updateTypeOptions();

});
