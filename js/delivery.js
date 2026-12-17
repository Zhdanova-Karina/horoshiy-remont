
// Переключение между самовывозом и доставкой

const deliveryOptions = document.querySelectorAll(
    'input[name="delivery-method"]'
);

const deliveryFields = document.getElementById('delivery-fields');

// Поля, обязательные только при доставке
const deliveryInputs = deliveryFields.querySelectorAll(
    '#delivery-city, #delivery-address, .custom-select__input'
);

function updateDeliveryFields() {

    const selectedMethod = document.querySelector(
        'input[name="delivery-method"]:checked'
    );

    const isDelivery = selectedMethod &&
                       selectedMethod.value === 'delivery';

    // Показываем или скрываем поля
    deliveryFields.hidden = !isDelivery;

    // Делаем поля обязательными только при доставке
    deliveryInputs.forEach(input => {
        input.required = isDelivery;
    });
}

// Отслеживаем выбор пользователя
deliveryOptions.forEach(option => {
    option.addEventListener('change', updateDeliveryFields);
});

// Начальное состояние
updateDeliveryFields();
