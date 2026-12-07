const tableBody = document.getElementById('switches-body');
const status = document.getElementById('switches-status');

async function loadSwitches() {
    status.textContent = 'Загрузка...';
    try {
        const response = await fetch('http://localhost:8000/switches', { cache: 'no-store' });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const result = await response.json();
        if (!Array.isArray(result.data) || !result.data.every(item =>
            item && typeof item.name === 'string' &&
            typeof item.type === 'string' && typeof item.force === 'number')) {
            throw new Error('Неверный формат данных');
        }

        tableBody.textContent = '';
        for (const item of result.data) {
            const row = tableBody.insertRow();
            const values = [item.name, item.type, item.force];
            const alignments = ['left', 'center', 'right'];
            for (let i = 0; i < values.length; i++) {
                const cell = row.insertCell();
                cell.textContent = values[i];
                cell.className = 'table__cell table__cell--' + alignments[i];
            }
        }
        status.textContent = 'Обновлено: ' + new Date().toLocaleTimeString() + '. Обновление каждые 30 секунд.';
    } catch (error) {
        status.textContent = 'Не удалось загрузить данные. Проверьте, запущен ли сервер. Повтор через 30 секунд.';
        console.error(error);
    }
}

loadSwitches();
setInterval(loadSwitches, 30 * 1000);
