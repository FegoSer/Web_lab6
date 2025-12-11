let tabCount = 1;
const tabsContainer = document.getElementById('tabs-container');
const addTabBtn = document.getElementById('add-tab-btn');
const saveDataBtn = document.getElementById('save-data-btn');
const saveStatus = document.getElementById('save-status');

function addNewTab() {
    tabCount++;
    const tabItem = document.createElement('div');
    tabItem.classList.add('tab-item');
    tabItem.innerHTML = `
        <h4>Вкладка ${tabCount}</h4>
        <label for="title${tabCount}">Заголовок:</label>
        <input type="text" id="title${tabCount}" class="tab-title" required value="Вкладка ${tabCount} Title">
        <br>
        <label for="content${tabCount}">Контент:</label>
        <textarea id="content${tabCount}" class="tab-content" rows="3" required>Це контент вкладки ${tabCount}.</textarea>
        <button type="button" class="remove-tab-btn">❌ Видалити</button>
    `;
    tabsContainer.appendChild(tabItem);
}

addTabBtn.addEventListener('click', addNewTab);

tabsContainer.addEventListener('click', (event) => {
    if (event.target.classList.contains('remove-tab-btn')) {
        event.target.closest('.tab-item').remove();
    }
});

saveDataBtn.addEventListener('click', () => {
    const tabs = [];
    document.querySelectorAll('.tab-item').forEach((item) => {
        const title = item.querySelector('.tab-title').value;
        const content = item.querySelector('.tab-content').value;
        
        if (title.trim() !== "" || content.trim() !== "") {
             tabs.push({ title, content });
        }
    });

    if (tabs.length === 0) {
        saveStatus.textContent = 'Будь ласка, додайте хоча б одну вкладку.';
        saveStatus.style.color = 'red';
        return;
    }
    
    saveStatus.textContent = 'Збереження...';
    saveStatus.style.color = 'orange';

    fetch('save_data.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ tabs })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            saveStatus.textContent = '✅ Дані успішно збережено на сервері!';
            saveStatus.style.color = 'green';
        } else {
            saveStatus.textContent = `❌ Помилка збереження: ${data.message}`;
            saveStatus.style.color = 'red';
        }
    })
    .catch(error => {
        console.error('Помилка відправки:', error);
        saveStatus.textContent = '❌ Помилка мережі або сервера.';
        saveStatus.style.color = 'red';
    });
});