// Лаба 10: функции
// Учебная копия фрагмента из ../script.js. Основной объединённый файл остаётся без изменений.
// Некоторые лабораторные используют данные из предыдущих разделов. 
// ЧАСТЬ 3. Функции (лаб. 10)
// =========================================================

// 01. Function Declaration без параметров
function sayHello() {
    console.log("Привет, Growing Landing!");
}
sayHello();
sayHello();

// 02. Параметр name; "Айбек" и "Алина" — аргументы
function greet(name) {
    console.log("Привет, " + name);
}
greet("Айбек");
greet("Алина");

// 03. Два параметра и return
function calculateTotal(price, quantity) {
    return price * quantity;
}
console.log("Итого:", calculateTotal(500, 3));                   // 1500

// 04. return для дальнейших вычислений
function calculateDiscount(price, percent) {
    return price - (price * percent) / 100;
}
console.log("Цена со скидкой:", calculateDiscount(1000, 15));    // 850

// 05. console.log() против return
function printNumber() {
    console.log(10);
}
function returnNumber() {
    return 10;
}
const printed = printNumber();
const returned = returnNumber();
console.log("printNumber вернула:", printed);                    // undefined
console.log("returnNumber вернула:", returned);                  // 10

// 06. Область видимости: developer — внешний, info — локальная
function getDeveloperInfo() {
    const info = "Разработчик: " + developer.name;
    return info;
}
console.log(getDeveloperInfo());
// console.log(info); // ReferenceError: info is not defined

// 07. Function Expression
const getProjectCount = function () {
    return developer.projectCount;
};
console.log("Проектов:", getProjectCount());

// 08. Arrow Function (неявный return)
const getExperience = () => developer.monthsLearning;
console.log("Месяцев обучения:", getExperience());

// 09. Три способа объявления
function first() {
    return "JavaScript";
}
const second = function () {
    return "JavaScript";
};
const third = () => "JavaScript";
console.log(first(), second(), third());
// Function Declaration «поднимается» (hoisting): JS создаёт её до выполнения кода,
// поэтому её можно вызвать выше объявления. Функции в const доступны только после своей строки.

// 10. Массив как аргумент
function showSkills(skills) {
    console.log("Навыки разработчика:");
    for (let i = 0; i < skills.length; i++) {
        console.log("- " + skills[i]);
    }
}
showSkills(developer.skills);

// 11. Создаёт и возвращает один бейдж навыка
function createSkillTag(skill) {
    const tag = document.createElement("span");
    tag.classList.add("skill-badge");
    tag.textContent = skill;
    return tag;
}

// 12. Выводит все навыки на страницу
function renderSkills(skills) {
    const container = document.querySelector("#skills-list");
    if (container === null) return;
    container.replaceChildren();
    for (let i = 0; i < skills.length; i++) {
        container.appendChild(createSkillTag(skills[i]));
    }
}

// 13. Создаёт и возвращает карточку услуги из пяти элементов
function createServiceCard(service, index) {
    const card = document.createElement("article");
    card.classList.add("service-card");

    const icon = document.createElement("span");
    icon.classList.add("service-icon");
    icon.textContent = service.icon;

    const number = document.createElement("span");
    number.classList.add("card-number");
    number.textContent = String(index + 1).padStart(2, "0");

    const title = document.createElement("h3");
    title.textContent = service.title;

    const description = document.createElement("p");
    description.textContent = service.description;

    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
    arrow.textContent = "↗";

    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(arrow);
    return card;
}

// 14. Выводит все карточки услуг на страницу
function renderServices(services) {
    const container = document.querySelector("#services-list");
    if (container === null) return;
    container.replaceChildren();
    for (let i = 0; i < services.length; i++) {
        container.appendChild(createServiceCard(services[i], i));
    }
}

// 15. Вывод на страницу и проверка повторного вывода (дублей нет)
renderSkills(developer.skills);
renderServices(developer.services);

developer.services[0].title = "Лендинги под ключ";
renderServices(developer.services);                              // карточки обновились, дублей нет

// =========================================================