// Лаба 8: условия, ветвления и объект developer
// Учебная копия фрагмента из ../script.js. Основной объединённый файл остаётся без изменений.
// Некоторые лабораторные используют данные из предыдущих разделов. 
if (document.querySelector("#profile-name") !== null) {
    // ЛАБ. 8. Условия и ветвления (if / switch / && || !)
    // =====================================================

    const projectsInput = document.querySelector("#projectsInput");
    const ageInput = document.querySelector("#ageInput");
    const projectTypeSelect = document.querySelector("#projectType");
    const userRoleSelect = document.querySelector("#userRole");
    const basePriceInput = document.querySelector("#basePrice");

    // Вся логика в одной функции: вызываем при загрузке и при любом изменении полей
    function updateConditions() {
        // --- Статус разработчика: if / else if / else ---
        const doneProjects = Number(projectsInput.value);
        let developerStatus;
        if (doneProjects === 0) {
            developerStatus = "Новичок";
        } else if (doneProjects < 5) {
            developerStatus = "Начинающий разработчик";
        } else {
            developerStatus = "Опытный разработчик";
        }

        // --- Проверка возраста: if / else ---
        const userAge = Number(ageInput.value);
        let ageStatus;
        if (userAge >= 18) {
            ageStatus = "Совершеннолетний";
        } else {
            ageStatus = "Несовершеннолетний";
        }

        // --- Доступ и стоимость: && || ! ---
        const userRole = userRoleSelect.value;
        const accessIsStudent = userRole === "student" || userRole === "blocked";
        const accessIsTeacher = userRole === "teacher";
        const isBlocked = userRole === "blocked";
        const basePrice = Number(basePriceInput.value);

        const hasAccess = userAge >= 18 && (accessIsStudent || accessIsTeacher) && !isBlocked;
        let finalPrice = basePrice;
        if (hasAccess && accessIsStudent) {
            finalPrice = basePrice - basePrice * 20 / 100;      // скидка 20% студентам
        }
        if (finalPrice < 0) {
            finalPrice = 0;
        }
        const accessText = hasAccess ? "Доступ разрешён" : "Доступ запрещён";    // тернарный оператор
        const discountText = hasAccess && accessIsStudent ? "Скидка 20%" : "Без скидки";

        // --- Категория проекта: switch ---
        let categoryTitle;
        let category;
        switch (projectTypeSelect.value) {
            case "web":
                categoryTitle = "Веб-сайт";
                category = "Проект для браузера";
                break;
            case "mobile":
                categoryTitle = "Мобильное приложение";
                category = "Приложение для телефона";
                break;
            case "game":
                categoryTitle = "Игра";
                category = "Игровой проект";
                break;
            case "other":
                categoryTitle = "Другая категория";
                category = "Другой тип проекта";
                break;
            default:
                categoryTitle = "Неизвестно";
                category = "Неизвестная категория";
        }

        const isCompleted = false;
        const projectState = isCompleted ? "Завершён" : "В разработке";

        console.log("Условия:", developerStatus, "|", ageStatus, "|", accessText, "|", finalPrice, "|", categoryTitle);

        // --- Вывод на страницу ---
        document.querySelector("#developerStatus").textContent = developerStatus;
        document.querySelector("#ageStatus").textContent = ageStatus;
        document.querySelector("#accessStatus").textContent = accessText;
        document.querySelector("#finalPrice").textContent = finalPrice + " сом";
        document.querySelector("#discountBadge").textContent = discountText;
        document.querySelector("#categoryTitle").textContent = categoryTitle;
        document.querySelector("#projectCategory").textContent = category;

        // Итоговая карточка
        document.querySelector("#cardName").textContent = fullName;
        document.querySelector("#cardStatus").textContent = developerStatus;
        document.querySelector("#cardAge").textContent = ageStatus;
        document.querySelector("#cardCategory").textContent = categoryTitle;
        document.querySelector("#cardPrice").textContent = finalPrice + " сом";
        document.querySelector("#cardAccess").textContent = accessText;
        document.querySelector("#cardProject").textContent = projectState;
        document.querySelector("#quoteText").textContent = description + " " + sentenceConcat;
    }

    for (const field of [projectsInput, ageInput, projectTypeSelect, userRoleSelect, basePriceInput]) {
        field.addEventListener("input", updateConditions);
        field.addEventListener("change", updateConditions);
    }
    updateConditions();
}

// ЧАСТЬ 2. Объект developer, массивы и циклы (лаб. 8–9)
// Работает на обеих страницах: setText() пропускает отсутствующие элементы.
// =========================================================

const developer = {
    name: "Nur4ik",
    position: "Веб-разработчик",
    age: 18,
    projectCount: 2,
    monthsLearning: 4,
    isAvailable: true
};
console.log("Имя:", developer.name);
console.log("Профессия:", developer.position);

// typeof для каждого типа значения
console.log("typeof name:", typeof developer.name);
console.log("typeof age:", typeof developer.age);
console.log("typeof projectCount:", typeof developer.projectCount);
console.log("typeof isAvailable:", typeof developer.isAvailable);

// Вложенный объект contacts
developer.contacts = {
    email: "student@example.com",
    phone: "+996 555 000 000",
    city: "Бишкек"
};
console.log("Email:", developer.contacts.email);
console.log("Телефон:", developer.contacts.phone);
console.log("Город:", developer.contacts.city);

// Доступ через квадратные скобки
console.log(developer["name"]);
console.log(developer["contacts"]["city"]);

// Изменение значений
console.log("Прежняя профессия:", developer["position"]);
developer["position"] = "JavaScript Developer";
developer["projectCount"] = developer["projectCount"] + 1;
developer["monthsLearning"] = developer["monthsLearning"] + 2;
console.log("Новые значения:", developer["position"], developer["projectCount"], developer["monthsLearning"]);

// Добавление новых свойств
developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@student_demo";
console.log(developer.status, developer.contacts.telegram);

// Оператор in
console.log('"name" in developer:', "name" in developer);
console.log('"portfolioUrl" in developer:', "portfolioUrl" in developer);
console.log('"contacts" in developer:', "contacts" in developer);
console.log('"email" in developer.contacts:', "email" in developer.contacts);

// undefined и null
developer.middleName = undefined;
developer.contacts.telegram = null;
console.log("middleName есть:", "middleName" in developer, developer.middleName === undefined);
console.log("telegram есть:", "telegram" in developer.contacts, developer.contacts.telegram === null);

// delete
developer.tempNote = "временная заметка";
delete developer.tempNote;
console.log('"tempNote" in developer:', "tempNote" in developer);
console.log(developer.tempNote);
