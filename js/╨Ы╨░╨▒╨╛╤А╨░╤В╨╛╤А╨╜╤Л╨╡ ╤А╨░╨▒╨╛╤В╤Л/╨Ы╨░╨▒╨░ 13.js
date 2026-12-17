// Лаба 13: формы, RegExp, валидация, поиск
// Учебная копия фрагментов из ../script.js (часть 6 — поиск, часть 7 — форма).
// Основной объединённый файл остаётся рабочим; здесь собран только код лабораторной №13.
// Данные projects, функции renderProjects/filterProjects/... берутся из лабораторной №12.

// ---------- Часть 6: поиск и updateProjects() ----------
const searchInput = document.querySelector("#project-search");
const searchClear = document.querySelector("#search-clear");
const state = {query: "", category: "all", technology: "all", sortBy: "default", limit: 4};
let limit = 4;

function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const image = document.createElement("img");
    image.src = project.image;
    image.alt = "Иллюстрация проекта «" + project.title + "»";
    image.loading = "lazy";

    const body = document.createElement("div");
    body.classList.add("project-card-body");

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const tags = document.createElement("div");
    tags.classList.add("project-tags");
    project.technologies.forEach(technology => {
        const tag = document.createElement("span");
        tag.textContent = technology;
        tags.appendChild(tag);
    });

    const details = document.createElement("div");
    details.classList.add("project-details");
    const rating = document.createElement("span");
    rating.textContent = "★".repeat(project.rating) + "☆".repeat(5 - project.rating);
    rating.setAttribute("aria-label", "Рейтинг: " + project.rating + " из 5");
    const year = document.createElement("span");
    year.textContent = String(project.year);
    details.appendChild(rating);
    details.appendChild(year);

    body.appendChild(title);
    body.appendChild(description);
    body.appendChild(tags);
    body.appendChild(details);
    card.appendChild(image);
    card.appendChild(body);
    return card;
}

function renderProjects(items, displayLimit = 4) {
    projectsList.textContent = "";
    items.slice(0, displayLimit).forEach(project => projectsList.appendChild(createProjectCard(project)));
}

// Лаб. 13, задания 3–4: поиск по title, description и technologies (без учёта регистра).
// filter() возвращает новый массив, исходный projects не меняется.
function searchProjects(items, query = "") {
    const text = query.trim().toLowerCase();
    return items.filter(project =>
        project.title.toLowerCase().includes(text) ||
        project.description.toLowerCase().includes(text) ||
        project.technologies.some(tech => tech.toLowerCase().includes(text))
    );
}

function filterProjects(items, category = "all") {
    return category === "all" ? [...items] : items.filter(project => project.category === category);
}

function filterByTechnology(items, technology = "all") {
    return technology === "all" ? [...items] : items.filter(project => project.technologies.includes(technology));
}

function sortProjects(items, sortBy = "default") {
    const result = [...items];
    if (sortBy === "title-asc") result.sort((a, b) => a.title.localeCompare(b.title));
    if (sortBy === "title-desc") result.sort((a, b) => b.title.localeCompare(a.title));
    if (sortBy === "rating") result.sort((a, b) => b.rating - a.rating);
    if (sortBy === "year") result.sort((a, b) => b.year - a.year);
    return result;
}

function updateCounter(count) {
    countOutput.textContent = `Найдено ${count} из ${projects.length} · показано ${Math.min(count, limit)}`;
}

function updateEmptyState(items) {
    emptyState.classList.toggle("hidden", items.length !== 0);
    showMoreButton.classList.toggle("hidden", limit >= items.length);
}

function updateProjects() {
    state.limit = limit;
    const bySearch = searchProjects(projects, state.query);
    const byCategory = filterProjects(bySearch, state.category);
    const byTechnology = filterByTechnology(byCategory, state.technology);
    const sorted = sortProjects(byTechnology, state.sortBy);
    renderProjects(sorted, limit);
    updateCounter(sorted.length);
    updateEmptyState(sorted);
}

function showMore() {
    limit += 4;
    updateProjects();
}

if (projectsList !== null) {
    categoryButtons.forEach(button => button.addEventListener("click", () => {
        state.category = button.dataset.category;
        categoryButtons.forEach(item => item.classList.toggle("active", item === button));
        limit = 4;
        updateProjects();
    }));
    techSelect.addEventListener("change", () => {
        state.technology = techSelect.value;
        limit = 4;
        updateProjects();
    });
    sortSelect.addEventListener("change", () => {
        state.sortBy = sortSelect.value;
        limit = 4;
        updateProjects();
    });
    // Лаб. 13, задания 2 и 5: поле поиска и кнопка очистки
    searchInput.addEventListener("input", () => {
        state.query = searchInput.value;
        limit = 4;
        updateProjects();
    });
    searchClear.addEventListener("click", () => {
        searchInput.value = "";
        state.query = "";
        limit = 4;
        updateProjects();
        searchInput.focus();
    });
    showMoreButton.addEventListener("click", showMore);
    updateProjects();
}


/ =========================================================
// ЧАСТЬ 7. Форма обратной связи (лаб. 13) — index.html
// =========================================================

const contactForm = document.querySelector("#contact-form");

if (contactForm !== null) {
    const nameInput = document.querySelector("#contact-name");
    const emailInput = document.querySelector("#contact-email");
    const phoneInput = document.querySelector("#contact-phone");
    const serviceSelect = document.querySelector("#contact-service");
    const messageInput = document.querySelector("#contact-message");
    const agreementInput = document.querySelector("#contact-agreement");

    const nameError = document.querySelector("#name-error");
    const emailError = document.querySelector("#email-error");
    const phoneError = document.querySelector("#phone-error");
    const serviceError = document.querySelector("#service-error");
    const messageError = document.querySelector("#message-error");
    const agreementError = document.querySelector("#agreement-error");
    const messageCounter = document.querySelector("#message-counter");
    const feedback = document.querySelector("#form-feedback");

    // Регулярные выражения из теории
    const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;       // буквы Unicode, пробел или дефис между словами
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;        // учебный формат: что-то@что-то.что-то
    const phoneRe = /^\+996\d{9}$/;                      // +996 и ровно 9 цифр

    // Показ результата проверки: текст ошибки, классы invalid/valid и aria-invalid
    function showResult(input, error, message) {
        error.textContent = message;
        input.classList.toggle("invalid", message !== "");
        input.classList.toggle("valid", message === "");
        input.setAttribute("aria-invalid", String(message !== ""));
        return message === "";
    }

    // Задание 8
    function validateName() {
        const value = nameInput.value.trim();
        let message = "";
        if (value === "") message = "Введите имя";
        else if (value.length < 2 || value.length > 50) message = "Имя должно содержать от 2 до 50 символов";
        else if (!nameRe.test(value)) message = "Имя может содержать только буквы, пробел и дефис";
        return showResult(nameInput, nameError, message);
    }

    // Задание 9
    function validateEmail() {
        const value = emailInput.value.trim();
        let message = "";
        if (value === "") message = "Введите email";
        else if (!emailRe.test(value)) message = "Введите корректный email, например student@example.com";
        return showResult(emailInput, emailError, message);
    }

    // Задание 10: убираем пробелы, скобки и дефисы, затем проверяем +996 и 9 цифр
    function validatePhone() {
        const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
        let message = "";
        if (phone === "") message = "Введите номер телефона";
        else if (!phoneRe.test(phone)) message = "Формат: +996 (700) 123-456 — код +996 и 9 цифр";
        return showResult(phoneInput, phoneError, message);
    }

    // Задание 12
    function validateService() {
        const message = serviceSelect.value === "" ? "Выберите услугу" : "";
        return showResult(serviceSelect, serviceError, message);
    }

    function validateMessage() {
        const length = messageInput.value.trim().length;
        let message = "";
        if (length < 10) message = "Сообщение должно содержать минимум 10 символов";
        else if (length > 500) message = "Сообщение должно быть не длиннее 500 символов";
        return showResult(messageInput, messageError, message);
    }

    function validateAgreement() {
        const message = agreementInput.checked ? "" : "Необходимо согласие на обработку данных";
        return showResult(agreementInput, agreementError, message);
    }

    function updateMessageCounter() {
        messageCounter.textContent = messageInput.value.length;
    }

    // Задание 11: маска телефона +996 (XXX) XXX-XXX
    let previousDigits = "";
    function formatPhone(event) {
        const raw = phoneInput.value;
        let digits = raw.replace(/\D/g, "");
        // Код страны отделяем, если он уже есть (наша маска или вставка +996... / 996...)
        if (digits.startsWith("996") && (raw.trim().startsWith("+") || digits.length > 9)) {
            digits = digits.slice(3);
        }
        // Локальная запись 0700123456 -> 700123456
        if (digits.length === 10 && digits.startsWith("0")) {
            digits = digits.slice(1);
        }
        digits = digits.slice(0, 9);
        // Backspace на разделителе: цифры не изменились — удаляем последнюю цифру
        if (event.inputType === "deleteContentBackward" && digits === previousDigits) {
            digits = digits.slice(0, -1);
        }
        previousDigits = digits;

        let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
        if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
        if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
        phoneInput.value = result;
    }

    // Задание 14: «Заказать» в карточке услуги -> выбираем услугу, скроллим к форме, фокус на имя
    const servicesList = document.querySelector("#services-list");
    if (servicesList !== null) {
        servicesList.addEventListener("click", event => {
            const button = event.target.closest(".service-order");
            if (button === null) return;
            serviceSelect.value = button.dataset.service;   // совпадает с option.value
            validateService();
            contactForm.scrollIntoView({behavior: "smooth", block: "start"});
            nameInput.focus({preventScroll: true});
        });
    }

    // Очистка стилей и ошибок после успешной отправки
    function clearValidation() {
        const pairs = [[nameInput, nameError], [emailInput, emailError], [phoneInput, phoneError],
            [serviceSelect, serviceError], [messageInput, messageError], [agreementInput, agreementError]];
        for (const [input, error] of pairs) {
            error.textContent = "";
            input.classList.remove("invalid", "valid");
            input.removeAttribute("aria-invalid");
        }
        previousDigits = "";
        updateMessageCounter();
    }

    phoneInput.addEventListener("input", formatPhone);
    messageInput.addEventListener("input", updateMessageCounter);

    // Проверка при уходе с поля (blur); после первой ошибки перепроверяем на каждый ввод
    const liveChecks = [
        [nameInput, validateName], [emailInput, validateEmail], [phoneInput, validatePhone],
        [messageInput, validateMessage]
    ];
    for (const [input, validate] of liveChecks) {
        input.addEventListener("blur", validate);
        input.addEventListener("input", () => {
            if (input.classList.contains("invalid")) validate();
        });
    }
    serviceSelect.addEventListener("change", validateService);
    agreementInput.addEventListener("change", validateAgreement);

    // Задания 7 и 13: ОДИН обработчик submit
    contactForm.addEventListener("submit", event => {
        event.preventDefault();

        // Все шесть проверок вызываются отдельно, чтобы все ошибки были видны сразу
        const a = validateName(), b = validateEmail();
        const c = validatePhone(), e = validateService();
        const f = validateMessage(), g = validateAgreement();
        if (!(a && b && c && e && f && g)) {
            feedback.className = "form-feedback error";
            feedback.textContent = "Исправьте ошибки в форме — данные не отправлены.";
            const firstInvalid = contactForm.querySelector(".invalid");
            if (firstInvalid !== null) firstInvalid.focus();
            return;                                   // форму не очищаем
        }

        const data = Object.fromEntries(new FormData(contactForm));
        console.log("Данные формы:", data);
        feedback.className = "form-feedback success";
        feedback.textContent = `Спасибо, ${data.name}! Заявка принята локально (без отправки на сервер).`;
        contactForm.reset();
        clearValidation();
    });
}
