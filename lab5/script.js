// Объект хранит данные одной сборки.
class Keyboard {
    constructor(name, switches, keycaps, plate, format, price) {
        this.name = name;
        this.switches = switches;
        this.keycaps = keycaps;
        this.plate = plate;
        this.format = format;
        this.price = price;
    }

    print() {
        console.log(`Клавиатура: ${this.name}
Переключатели: ${this.switches}
Кейкапы: ${this.keycaps}
Плейт: ${this.plate}
Формат: ${this.format}
Цена: ${this.price} руб.`);
    }
}

const form = document.getElementById('keyboard-form');
const fields = form.querySelectorAll('input, select');
const status = document.getElementById('form-status');
const button = form.querySelector('button');

// Одна проверка используется и при вводе, и при отправке.
function validateField(field) {
    let error = '';
    if (field.type === 'number' && field.validity.badInput) {
        error = 'Введите число.';
    } else if (field.value.trim() === '') {
        error = 'Заполните поле.';
    } else if (field.type === 'text' && field.value.trim().length < 2) {
        error = 'Введите хотя бы 2 символа.';
    } else if (field.type === 'number' && !field.validity.valid) {
        error = 'Введите целую цену от 0 рублей.';
    }
    document.getElementById(field.id + '-error').textContent = error;
    field.setAttribute('aria-invalid', error !== '');
    return error === '';
}

for (const field of fields) {
    field.addEventListener('input', function () {
        validateField(field);
        status.textContent = '';
    });
    field.addEventListener('change', function () {
        validateField(field);
    });
}

form.addEventListener('submit', async function (event) {
    event.preventDefault();
    if (button.disabled) return;

    let valid = true;
    for (const field of fields) {
        if (!validateField(field)) valid = false;
    }
    if (!valid) {
        status.textContent = 'Исправьте ошибки в форме.';
        return;
    }

    const values = form.elements;
    const keyboard = new Keyboard(
        values.keyboardName.value.trim(),
        values.switches.value.trim(),
        values.keycaps.value.trim(),
        values.plate.value,
        values.format.value.trim(),
        Number(values.price.value)
    );
    keyboard.print();
    button.disabled = true;
    status.textContent = 'Отправка...';

    try {
        const response = await fetch('http://localhost:8000/keyboards', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(keyboard)
        });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        status.textContent = 'Данные отправлены.';
    } catch (error) {
        status.textContent = 'Не удалось отправить данные. Проверьте, запущен ли сервер.';
        console.error(error);
    } finally {
        button.disabled = false;
    }
});
