document.addEventListener('DOMContentLoaded', () => {
    // Переключение строк архитектурных слоёв
    const layerButtons = document.querySelectorAll('[data-layer-toggle]');
    const layerRows = document.querySelectorAll('#layers-table tbody tr');
    const showAllLayersButton = document.querySelector('#show-all-layers');

    layerButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const layer = button.dataset.layerToggle;
            const isVisible = button.getAttribute('aria-pressed') === 'true';

            button.setAttribute('aria-pressed', String(!isVisible));

            layerRows.forEach((row) => {
                if (row.dataset.layer === layer) {
                    row.hidden = isVisible;
                }
            });
        });
    });

    showAllLayersButton?.addEventListener('click', () => {
        layerRows.forEach((row) => {
            row.hidden = false;
        });

        layerButtons.forEach((button) => {
            button.setAttribute('aria-pressed', 'true');
        });
    });

    // Поиск и фильтрация компонентов
    const searchInput = document.querySelector('#component-search');
    const typeFilter = document.querySelector('#component-type-filter');
    const componentRows = document.querySelectorAll('#components-table tbody tr');
    const componentsResult = document.querySelector('#components-result');
    const componentsCount = document.querySelector('#components-count');

    function filterComponents() {
        const searchText = searchInput.value.trim().toLowerCase();
        const selectedType = typeFilter.value;
        let visibleCount = 0;

        componentRows.forEach((row) => {
            const rowText = row.textContent.toLowerCase();
            const matchesSearch = rowText.includes(searchText);
            const matchesType =
                selectedType === 'all' || row.dataset.componentType === selectedType;
            const isVisible = matchesSearch && matchesType;

            row.hidden = !isVisible;

            if (isVisible) {
                visibleCount++;
            }
        });

        componentsResult.textContent = `Найдено компонентов: ${visibleCount}`;
        componentsCount.textContent = String(visibleCount);
    }

    searchInput?.addEventListener('input', filterComponents);
    typeFilter?.addEventListener('change', filterComponents);

    // Фильтрация связей по выбранному компоненту
    const interfaceSelect = document.querySelector('#interface-component');
    const interfaceRows = document.querySelectorAll('#interfaces-table tbody tr');
    const interfacesResult = document.querySelector('#interfaces-result');
    const showAllInterfacesButton = document.querySelector('#show-all-interfaces');

    function filterInterfaces() {
        const selectedComponent = interfaceSelect.value;
        let visibleCount = 0;

        interfaceRows.forEach((row) => {
            const isVisible =
                selectedComponent === '' ||
                row.dataset.source === selectedComponent ||
                row.dataset.target === selectedComponent;

            row.hidden = !isVisible;

            if (isVisible) {
                visibleCount++;
            }
        });

        interfacesResult.textContent = selectedComponent
            ? `Показано связей: ${visibleCount}`
            : 'Показаны все связи.';
    }

    interfaceSelect?.addEventListener('change', filterInterfaces);

    showAllInterfacesButton?.addEventListener('click', () => {
        interfaceSelect.value = '';
        filterInterfaces();
    });

    // Проверка и сохранение параметров формы в localStorage
    const configForm = document.querySelector('#component-config-form');
    const configMessage = document.querySelector('#config-message');

    configForm?.addEventListener('submit', (event) => {
        event.preventDefault();

        const nameInput = document.querySelector('#component-name');
        const typeInput = document.querySelector('#component-type');
        const intervalInput = document.querySelector('#poll-interval');
        const commentInput = document.querySelector('#component-comment');

        const nameError = document.querySelector('#component-name-error');
        const typeError = document.querySelector('#component-type-error');
        const intervalError = document.querySelector('#poll-interval-error');

        nameError.textContent = '';
        typeError.textContent = '';
        intervalError.textContent = '';
        configMessage.textContent = '';

        let isValid = true;
        const name = nameInput.value.trim();
        const interval = Number(intervalInput.value);

        if (name.length < 2) {
            nameError.textContent = 'Введите название длиной не менее 2 символов.';
            isValid = false;
        }

        if (!typeInput.value) {
            typeError.textContent = 'Выберите тип компонента.';
            isValid = false;
        }

        if (!Number.isFinite(interval) || interval < 100 || interval > 60000) {
            intervalError.textContent = 'Укажите период от 100 до 60000 мс.';
            isValid = false;
        }

        if (!isValid) {
            return;
        }

        const settings = {
            name,
            type: typeInput.value,
            pollInterval: interval,
            comment: commentInput.value.trim()
        };

        localStorage.setItem('sps-component-settings', JSON.stringify(settings));
        configMessage.textContent = 'Параметры сохранены в браузере.';
    });

    // Восстановление ранее сохранённых параметров формы
    const savedSettings = localStorage.getItem('sps-component-settings');

    if (savedSettings) {
        try {
            const settings = JSON.parse(savedSettings);

            document.querySelector('#component-name').value = settings.name ?? '';
            document.querySelector('#component-type').value = settings.type ?? '';
            document.querySelector('#poll-interval').value =
                settings.pollInterval ?? 1000;
            document.querySelector('#component-comment').value =
                settings.comment ?? '';
        } catch {
            localStorage.removeItem('sps-component-settings');
        }
    }



    // Кнопка приветствия на главной странице
    const greetButton = document.querySelector('#greet-button');

    if (greetButton) {
        greetButton.addEventListener('click', () => {
            alert('Добро пожаловать на сайт!');
        });
    }

    // Проверка формы подписки
    const subscribeForm = document.querySelector('#subscribe-form');

    if (subscribeForm) {
        subscribeForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const emailInput = document.querySelector('#subscriber-email');
            const emailError = document.querySelector('#email-error');
            const subscribeMessage = document.querySelector('#subscribe-message');
            const email = emailInput.value.trim();
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            emailError.textContent = '';
            subscribeMessage.textContent = '';

            if (!emailPattern.test(email)) {
                emailError.textContent = 'Введите корректный email.';
                emailInput.focus();
                return;
            }

            subscribeMessage.textContent = 'Email прошёл проверку.';
            subscribeForm.reset();
        });
    }





    const mainHobbyImage = document.querySelector("#main-hobby-image");
    const galleryButtons = document.querySelectorAll(".gallery-thumbnail");

    if (mainHobbyImage && galleryButtons.length > 0) {
        galleryButtons.forEach((button) => {
            button.addEventListener("click", () => {
                const imageSrc = button.dataset.image;
                const imageAlt = button.dataset.alt;

                if (!imageSrc) return;

                mainHobbyImage.src = imageSrc;
                mainHobbyImage.alt = imageAlt || "";

                galleryButtons.forEach((galleryButton) => {
                    galleryButton.setAttribute("aria-pressed", String(galleryButton === button));
                });
            });
        });
    }



    // Друзья и их добавление
    const friendForm = document.querySelector("#friend-form");
    const friendNameInput = document.querySelector("#friend-name");
    const friendsList = document.querySelector(".friends-cards");

    if (friendForm && friendNameInput && friendsList) {
    friendForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const friendName = friendNameInput.value.trim();

        if (!friendName) return;

        const listItem = document.createElement("li");
        const nameParagraph = document.createElement("p");

        nameParagraph.textContent = friendName;
        listItem.append(nameParagraph);
        friendsList.append(listItem);

        friendForm.reset();
        friendNameInput.focus();
    });
    }



    // Обо мне раскрытие подробностей
    const bioToggle = document.querySelector("#bio-toggle");
    const bioDetails = document.querySelector("#bio-details");

    if (bioToggle && bioDetails) {
    bioToggle.addEventListener("click", () => {
        const isExpanded = bioToggle.getAttribute("aria-expanded") === "true";

        bioDetails.hidden = isExpanded;
        bioToggle.setAttribute("aria-expanded", String(!isExpanded));
        bioToggle.textContent = isExpanded
        ? "Показать подробности"
        : "Скрыть подробности";
    });
    }



    // Скрытие расписания на странице группы
    const scheduleToggle = document.querySelector("#schedule-toggle");
    const scheduleTable = document.querySelector("#schedule-table");
    const scheduleSearch = document.querySelector("#schedule-search");

    if (scheduleToggle && scheduleTable) {
    scheduleToggle.addEventListener("click", () => {
        const isExpanded = scheduleToggle.getAttribute("aria-expanded") === "true";

        scheduleTable.hidden = isExpanded;
        scheduleToggle.setAttribute("aria-expanded", String(!isExpanded));
        scheduleToggle.textContent = isExpanded
        ? "Показать расписание"
        : "Скрыть расписание";
    });
    }

    if (scheduleSearch && scheduleTable) {
    scheduleSearch.addEventListener("input", () => {
        const query = scheduleSearch.value.trim().toLocaleLowerCase("ru");
        const rows = scheduleTable.querySelectorAll("tbody tr");

        rows.forEach((row) => {
        const matches = row.textContent.toLocaleLowerCase("ru").includes(query);
        row.hidden = !matches;
        });
    });
    }





    const registrationForm = document.querySelector("#registration form");
    const passwordInput = document.querySelector("#password");
    const passwordConfirmInput = document.querySelector("#password-confirm");

    if (registrationForm && passwordInput && passwordConfirmInput) {
    registrationForm.addEventListener("submit", (event) => {
        const passwordsMatch =
        passwordInput.value === passwordConfirmInput.value;

        passwordConfirmInput.setCustomValidity(
        passwordsMatch ? "" : "Пароли не совпадают."
        );

        if (!passwordsMatch) {
        event.preventDefault();
        passwordConfirmInput.reportValidity();
        }
    });

    passwordConfirmInput.addEventListener("input", () => {
        passwordConfirmInput.setCustomValidity("");
    });
    }







    
});




