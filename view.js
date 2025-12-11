const tabsComponentContainer = document.getElementById('tabs-component-container');

async function loadAndRenderTabs() {
    try {
        const response = await fetch('get_data.php?t=' + new Date().getTime()); 
        const tabsData = await response.json();

        if (!tabsData || tabsData.length === 0) {
            tabsComponentContainer.innerHTML = '<p>Немає збережених даних для відображення. Створіть їх на "Main Page".</p>';
            return;
        }

        let tabsHtml = '<div class="custom-tabs">';
        let tabHeaders = '<ul class="tab-headers" role="tablist">';
        let tabContent = '<div class="tab-content-area">';

        tabsData.forEach((tab, index) => {
            const isActive = index === 0 ? 'active' : '';
            const isSelected = index === 0 ? 'true' : 'false';

            tabHeaders += `<li class="tab-header ${isActive}" role="tab" aria-selected="${isSelected}" data-tab-index="${index}" id="tab-header-${index}">${tab.title}</li>`;

            tabContent += `<div class="tab-pane ${isActive}" role="tabpanel" data-tab-index="${index}" aria-labelledby="tab-header-${index}">${tab.content}</div>`;
        });

        tabHeaders += '</ul>';
        tabContent += '</div>';
        tabsHtml += tabHeaders + tabContent + '</div>';

        tabsComponentContainer.innerHTML = tabsHtml;

        const headers = tabsComponentContainer.querySelectorAll('.tab-header');
        const panes = tabsComponentContainer.querySelectorAll('.tab-pane');

        headers.forEach(header => {
            header.addEventListener('click', function() {
                const index = this.getAttribute('data-tab-index');

                headers.forEach(h => {
                    h.classList.remove('active');
                    h.setAttribute('aria-selected', 'false');
                });
                panes.forEach(p => p.classList.remove('active'));

                this.classList.add('active');
                this.setAttribute('aria-selected', 'true');

                document.querySelector(`.tab-pane[data-tab-index="${index}"]`).classList.add('active');
            });
        });

    } catch (error) {
        console.error('Помилка завантаження або відображення вкладок:', error);
        tabsComponentContainer.innerHTML = '<p>❌ Помилка завантаження даних із сервера.</p>';
    }
}

loadAndRenderTabs(); 

setInterval(loadAndRenderTabs, 5000);