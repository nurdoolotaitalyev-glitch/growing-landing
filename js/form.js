// Лаб. 13 и 14: форма обратной связи, RegExp-валидация, маска телефона, Promise и состояния

// Задание 12: имитация отправки формы (не HTTP-запрос)
export function sendForm(success = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (success) resolve("Заявка принята!");
            else reject(new Error("Ошибка отправки"));
        }, 2000);
    });
}

function testSendForm(success) {
    sendForm(success)
        .then(result => console.log("then:", result))
        .catch(error => console.log("catch:", error.message))
        .finally(() => console.log("finally: Завершено"));
}

// Проверка из консоли: testSendForm(true) или testSendForm(false)
window.testSendForm = testSendForm;

export function initForm() {
    const contactForm = document.querySelector("#contact-form");
    if (contactForm === null) return;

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
    // Лаб. 14, задание 14: элементы блока статуса
    const formStatus = document.querySelector("#form-status");
    const spinner = formStatus.querySelector(".spinner");
    const statusText = document.querySelector("#status-text");
    const sendBtn = document.querySelector("#send-btn");

    function setState(type, message = "") {
        formStatus.classList.remove("loading", "success", "error");
        formStatus.classList.add(type);
        formStatus.hidden = false;
        spinner.hidden = type !== "loading";
        statusText.textContent = message;
        sendBtn.disabled = type === "loading";
    }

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

    // Лаб. 14, задание 5: черновик сообщения
    messageInput.value = localStorage.getItem("draft") ?? "";
    updateMessageCounter();
    messageInput.addEventListener("input", () => {
        localStorage.setItem("draft", messageInput.value);
    });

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

    // Лаб. 14, задание 13: ОДИН асинхронный обработчик submit
    let sending = false;

    function lockFields(locked) {
        for (const field of contactForm.elements) {
            field.disabled = locked;
        }
    }

    contactForm.addEventListener("submit", async event => {
        event.preventDefault();
        if (sending) return;                          // защита от повторной отправки

        // Шесть проверок лаб. 13 вызываются все, чтобы ошибки были видны сразу
        const checks = [validateName(), validateEmail(), validatePhone(),
            validateService(), validateMessage(), validateAgreement()];
        if (!checks.every(Boolean)) {
            setState("error", "Исправьте ошибки в форме — данные не отправлены.");
            const firstInvalid = contactForm.querySelector(".invalid");
            if (firstInvalid !== null) firstInvalid.focus();
            return;
        }

        // FormData собираем ДО блокировки: отключённые поля в неё не попадают
        const data = Object.fromEntries(new FormData(contactForm));
        console.log("Данные формы:", data);

        sending = true;
        setState("loading", "Отправляем...");
        lockFields(true);

        try {
            const result = await sendForm(Math.random() > 0.3);   // ~70% успех
            contactForm.reset();
            clearValidation();                        // чистит ошибки и счётчик
            localStorage.removeItem("draft");
            setState("success", `Спасибо, ${data.name}! ${result}`);
        } catch (error) {
            setState("error", error.message + ". Данные сохранены — попробуйте ещё раз.");
        } finally {
            sending = false;
            lockFields(false);
        }
    });
}
