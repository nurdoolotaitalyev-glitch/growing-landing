// Growing Landing — единый script.js (лабораторные работы №6–14).
// Подключён и к index.html, и к about.html: каждый блок сам проверяет,
// есть ли на текущей странице нужные ему элементы.
//
//   Часть 1. about.html: профиль, статистика, строки, типы (лаб. 6–7)
//            + условия: if / switch / логические операторы (лаб. 8)
//   Часть 2. Объект developer, массивы и циклы (лаб. 8–9)
//   Часть 3. Функции (лаб. 10)
//   Часть 4. Тёмная тема — обе страницы (лаб. 11)
//   Часть 5. FAQ-аккордеон и слайдер отзывов (лаб. 11)
//   Часть 6. Динамическое портфолио + поиск (лаб. 12–13)
//   Часть 7. Форма обратной связи, RegExp, валидация, маска (лаб. 13)
//   Лаб. 14: JSON, LocalStorage, SessionStorage, избранное, таймеры,
//            Debounce, Promise, async/await и состояния формы

// Безопасная запись текста: если элемента нет на странице, ничего не делаем.
function setText(selector, value) {
    const element = document.querySelector(selector);
    if (element !== null) {
        element.textContent = value;
    }
}

// ---------- Лаб. 14: общие функции ----------

// Читает JSON из LocalStorage; при отсутствии ключа или повреждённых данных вернёт fallback
function readJSON(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch (error) {
        console.warn("Повреждённые данные в ключе " + key + ":", error.message);
        return fallback;
    }
}

// Задание 11: Debounce — функция выполнится после паузы в delay миллисекунд
function debounce(fn, delay = 300) {
    let timerId;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
}

// Задание 12: имитация отправки формы (не HTTP-запрос)
function sendForm(success = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (success) resolve("Заявка принята!");
            else reject(new Error("Ошибка отправки"));
        }, 2000);
    });
}

// Проверка Задания 12 из консоли: testSendForm(true) или testSendForm(false)
function testSendForm(success) {
    sendForm(success)
        .then(result => console.log("then:", result))
        .catch(error => console.log("catch:", error.message))
        .finally(() => console.log("finally: Завершено"));
}

// Задание 6: счётчик загрузок страницы в текущей вкладке
const visits = Number(sessionStorage.getItem("visits") ?? 0) + 1;
sessionStorage.setItem("visits", String(visits));
setText("#visits-count", visits);
console.log("Загрузок в этой вкладке:", visits);

// ---------- Проверка подключения (Задание 1) ----------
console.log("Growing Landing: JavaScript подключён");

// Остальной код нужен только странице about.html.
// На главной нет элемента #profile-name, поэтому querySelector вернёт null и мы ничего не делаем.
if (document.querySelector("#profile-name") !== null) {

    // =====================================================
    // ЗАДАНИЕ 1. Динамическая страница «Обо мне»
    // =====================================================

    // Данные о себе. ЗАМЕНИ значения на свои!
    const fullName = "Nur";                 // string — имя
    const profession = "Веб-разработчик";     // string — профессия
    const city = "Бишкек";                    // string — город
    const description = "Изучаю HTML, CSS и JavaScript. Делаю адаптивные сайты и постепенно превращаю Growing Landing в живое портфолио.";
    const projectName = "Growing Landing";    // string — название проекта
    let age = 18;                             // number — let, потому что возраст со временем меняется
    const isStudent = true;                   // boolean — студент или нет

    // Выводим данные в консоль
    console.log("Имя: " + fullName);
    console.log("Профессия: " + profession);
    console.log("Город: " + city);
    console.log("Возраст: " + age);
    console.log("Студент: " + isStudent);

    // Находим элементы по id и подставляем текст
    document.querySelector("#profile-name").textContent = fullName;
    document.querySelector("#profile-profession").textContent = profession;
    document.querySelector("#profile-city").textContent = city;
    document.querySelector("#profile-description").textContent = description;
    document.querySelector("#profile-age").textContent = age;
    document.querySelector("#profile-status").textContent = isStudent;
    document.querySelector("#profile-project").textContent = projectName;

    // =====================================================
    // ЗАДАНИЕ 2. Статистика и вычисления
    // =====================================================

    // Число пришло как строка (например, из формы), поэтому сначала превращаем его в число
    const completedText = "6";                              // string
    const completedProjects = Number(completedText);        // Number(): строка "6" -> число 6
    const newProjects = 3;          // новые проекты
    const learningMonths = 4;       // месяцев обучения
    const hoursPerMonth = 20;       // часов практики в месяц
    const goalProjects = 12;        // цель по количеству проектов

    // Арифметические операторы — у каждого свой осмысленный расчёт
    const totalProjects = completedProjects + newProjects;     // +  всего проектов: 9
    const remainingProjects = goalProjects - totalProjects;    // -  сколько осталось до цели: 3
    const studyHours = learningMonths * hoursPerMonth;         // *  часов практики: 80
    const projectsPerMonth = totalProjects / learningMonths;   // /  проектов в месяц: 2.25
    const lastRowProjects = totalProjects % 2;                 // %  остаток: в сетке портфолио по 2 проекта в ряд, в последнем ряду будет 1

    console.log("Завершено проектов: " + completedProjects);
    console.log("Добавлено новых: " + newProjects);
    console.log("Всего проектов: " + totalProjects);
    console.log("До цели осталось: " + remainingProjects);
    console.log("Часов практики: " + studyHours);
    console.log("Среднее за " + learningMonths + " месяца: " + projectsPerMonth);
    console.log("Остаток от деления " + totalProjects + " на 2: " + lastRowProjects);

    // Операторы присваивания на одной изменяемой переменной
    let lecturesDone = 6;                                  // =   начальное значение: 6
    const stepAssign = lecturesDone;
    console.log("Начальное значение: " + lecturesDone);

    lecturesDone += 2;                                     // +=  стало 8
    const stepPlus = lecturesDone;
    console.log("После += 2: " + lecturesDone);

    lecturesDone -= 1;                                     // -=  стало 7
    const stepMinus = lecturesDone;
    console.log("После -= 1: " + lecturesDone);

    lecturesDone++;                                        // ++  стало 8
    const stepInc = lecturesDone;
    console.log("После ++: " + lecturesDone);

    lecturesDone--;                                        // --  стало 7
    const stepDec = lecturesDone;
    console.log("После --: " + lecturesDone);

    // Number() и String()
    const numberPlus = Number("6") + 3;                    // "6" -> 6, поэтому 6 + 3 = 9
    const monthsLabel = String(learningMonths) + " мес.";  // число 4 -> строка "4", потом склеиваем
    console.log("Number('6') + 3: " + numberPlus);
    console.log("String(learningMonths) + ' мес.': " + monthsLabel);
    console.log("typeof monthsLabel: " + typeof monthsLabel);

    // Выводим показатели на страницу
    document.querySelector("#stat-completed").textContent = completedProjects;
    document.querySelector("#stat-new").textContent = newProjects;
    document.querySelector("#stat-total").textContent = totalProjects;
    document.querySelector("#stat-hours").textContent = studyHours;
    document.querySelector("#stat-average").textContent = projectsPerMonth;
    document.querySelector("#stat-remaining").textContent = remainingProjects;

    document.querySelector("#step-assign").textContent = stepAssign;
    document.querySelector("#step-plus").textContent = stepPlus;
    document.querySelector("#step-minus").textContent = stepMinus;
    document.querySelector("#step-inc").textContent = stepInc;
    document.querySelector("#step-dec").textContent = stepDec;

    document.querySelector("#calc-remainder").textContent = lastRowProjects;
    document.querySelector("#calc-number").textContent = numberPlus;
    document.querySelector("#calc-string").textContent = monthsLabel;

    // =====================================================
    // ЗАДАНИЕ 3. Строки и описание профиля
    // =====================================================

    const nameLength = fullName.length;                    // .length — без скобок
    const projectUpper = projectName.toUpperCase();        // GROWING LANDING
    const professionLower = profession.toLowerCase();      // веб-разработчик

    console.log("Длина имени: " + nameLength);
    console.log("Название проекта: " + projectUpper);
    console.log("Профессия: " + professionLower);

    // Первое предложение — конкатенация через +
    const sentenceConcat = "Меня зовут " + fullName + ". Я " + professionLower + " из города " + city + ".";
    // Второе предложение — шаблонная строка с ${}
    const sentenceTemplate = `Мой проект — ${projectName}: за ${learningMonths} месяца обучения я сделал ${totalProjects} проектов.`;

    console.log("Конкатенация: " + sentenceConcat);
    console.log("Шаблонная строка: " + sentenceTemplate);

    // Сначала ЧИТАЕМ текущий текст элемента, потом МЕНЯЕМ
    const concatElement = document.querySelector("#text-concat");
    const textBefore = concatElement.textContent;
    console.log("Текст до изменения: " + textBefore);
    concatElement.textContent = sentenceConcat;

    document.querySelector("#text-template").textContent = sentenceTemplate;
    document.querySelector("#str-length").textContent = nameLength;
    document.querySelector("#str-project").textContent = projectUpper;
    document.querySelector("#str-profession").textContent = professionLower;

    // =====================================================
    // ЗАДАНИЕ 4. Проверка типов и диагностика
    // =====================================================

    // typeof возвращает строку с названием типа
    console.log("typeof имени: " + typeof fullName);        // string — имя записано в кавычках
    console.log("typeof возраста: " + typeof age);          // number — число без кавычек
    console.log("typeof статуса: " + typeof isStudent);     // boolean — true/false

    // Строка + число: оператор + склеивает, получается текст "52"
    const wrongSum = "5" + 2;
    // Сначала Number("5") даёт число 5, и только потом работает обычное сложение: 7
    const rightSum = Number("5") + 2;
    // Слово "Привет" нельзя превратить в число, поэтому результат — NaN (Not a Number, «не число»)
    const notANumber = Number("Привет");

    console.log("'5' + 2: " + wrongSum);
    console.log("Number('5') + 2: " + rightSum);
    console.log("Number('Привет'): " + notANumber);

    document.querySelector("#diag-type-name").textContent = typeof fullName;
    document.querySelector("#diag-type-age").textContent = typeof age;
    document.querySelector("#diag-type-status").textContent = typeof isStudent;
    document.querySelector("#diag-concat").textContent = wrongSum;
    document.querySelector("#diag-sum").textContent = rightSum;
    document.querySelector("#diag-nan").textContent = notANumber;

    // =====================================================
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

// =========================================================
// ЧАСТЬ 2. Объект developer, массивы и циклы (лаб. 8–9)
// Работает на обеих страницах: setText() пропускает отсутствующие элементы.
// =========================================================

const developer = {
    name: "Nur",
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

// ----- Массив навыков (лаб. 9) -----
developer.skills = ["HTML", "CSS", "JavaScript", "Git", "Figma"];
console.log("Все навыки:", developer.skills);
console.log("typeof []:", typeof []);                       // "object" — массив является объектом
console.log("Первый навык:", developer.skills[0]);
console.log("Третий навык:", developer.skills[2]);
console.log("Последний навык:", developer.skills[developer.skills.length - 1]);

const oldSkill = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log("Было:", oldSkill, "| Стало:", developer.skills[2]);
developer.skills[2] = "JavaScript";                         // возвращаем обратно

console.log("push() вернул новую длину:", developer.skills.push("React"));
console.log("pop() удалил:", developer.skills.pop());

// Три вида циклов
for (let i = 0; i < developer.skills.length; i++) {
    console.log("for:", i, developer.skills[i]);
}
let skillIndex = 0;
while (skillIndex < developer.skills.length) {
    console.log("while:", skillIndex, developer.skills[skillIndex]);
    skillIndex++;                                           // без этого цикл был бы бесконечным
}
for (const skill of developer.skills) {
    console.log("for...of:", skill);
}

// ----- Массив услуг (лаб. 9) -----
developer.services = [
    {icon: "◈", value: "landing", title: "Лендинги", description: "Современные одностраничные сайты с понятной структурой."},
    {icon: "▦", value: "responsive", title: "Адаптивная вёрстка", description: "Аккуратные интерфейсы для телефона, планшета и компьютера."},
    {icon: "⌘", value: "interactive", title: "Интерактивность", description: "Кнопки, формы и динамические элементы — скоро на JavaScript."}
];
console.log("Первая услуга:", developer.services[0].title);
console.log("Услуг в массиве:", developer.services.length);

// Четвёртая услуга добавляется один раз, до вывода на страницу
developer.services.push({
    icon: "⚙",
    value: "webapp",
    title: "Веб-приложения",
    description: "Разработка интерактивных веб-приложений."
});
console.log("Услуг после push():", developer.services.length);   // 4

// ----- Вывод данных на страницу (лаб. 8) -----
setText("#developer-name", developer.name + " 👋");
setText("#developer-position", developer.position);
setText("#developer-city", "Город: " + developer.contacts.city);
setText("#developer-email", "Email: " + developer.contacts.email);

developer.skillsCount = developer.skills.length;
setText("#skills-count", developer.skillsCount);
setText("#stat-projects", developer.projectCount);
setText("#stat-experience", developer.monthsLearning);
setText("#stat-skills", developer.skillsCount);

if (developer.isAvailable === true) {
    setText("#developer-availability", "Открыт к новым проектам");
} else {
    setText("#developer-availability", "Сейчас не принимаю проекты");
}

// =========================================================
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

    // Лаб. 13, задание 14: кнопка «Заказать»; значение услуги хранится в data-service
    const orderButton = document.createElement("button");
    orderButton.type = "button";
    orderButton.classList.add("service-order");
    orderButton.dataset.service = service.value;
    orderButton.textContent = "Заказать";

    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(orderButton);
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
// ЧАСТЬ 4. Тёмная тема (лаб. 11) — обе страницы
// =========================================================

const themeBtn = document.querySelector(".theme-toggle");

// Лаб. 14, задание 3: одна функция отвечает за класс, иконку и aria-атрибуты
function applyTheme(dark) {
    document.body.classList.toggle("dark", dark);
    themeBtn.textContent = dark ? "☀" : "☾";
    themeBtn.setAttribute("aria-label", dark ? "Переключить на светлую тему" : "Переключить на тёмную тему");
    themeBtn.setAttribute("aria-pressed", String(dark));
}

if (themeBtn !== null) {
    applyTheme(localStorage.getItem("theme") === "dark");

    themeBtn.addEventListener("click", () => {
        const dark = !document.body.classList.contains("dark");
        applyTheme(dark);
        localStorage.setItem("theme", dark ? "dark" : "light");
    });
}

// =========================================================
// ЧАСТЬ 5. FAQ-аккордеон и слайдер отзывов (лаб. 11) — index.html
// =========================================================

// ----- FAQ: открыть/закрыть, только один открыт, значки и aria -----
const questions = document.querySelectorAll(".faq-question");
console.log("Найдено вопросов FAQ:", questions.length);
for (const btn of questions) {
    console.log("Вопрос:", btn.firstChild.textContent.replace(/\s+/g, " ").trim());
}

function setFaqState(item, isOpen) {
    const button = item.querySelector(".faq-question");
    item.classList.toggle("active", isOpen);
    button.setAttribute("aria-expanded", String(isOpen));
    button.querySelector("span").textContent = isOpen ? "−" : "+";
}

for (const button of questions) {
    button.addEventListener("click", () => {
        const item = button.closest(".faq-item");
        const wasOpen = item.classList.contains("active");

        // Сначала закрываем все остальные вопросы
        for (const other of questions) {
            setFaqState(other.closest(".faq-item"), false);
        }
        // Открываем текущий, если он был закрыт (повторный клик закрывает)
        setFaqState(item, !wasOpen);
    });
}

// ----- Слайдер отзывов (учебные, вымышленные отзывы) -----
const reviews = [
    {
        text: "Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!",
        author: "Алина М.",
        rating: 5
    },
    {
        text: "Отличный ресурс для обучения веб-разработке. Всё понятно и по шагам!",
        author: "Азамат И.",
        rating: 5
    },
    {
        text: "Нравится практический подход. Сразу применяю знания на проекте Growing Landing.",
        author: "Айгерим Т.",
        rating: 4
    }
];
let currentIndex = 0;

const reviewText = document.querySelector("#review-text");
const authorName = document.querySelector("#review-author");
const authorAvatar = document.querySelector(".review-avatar");
const ratingEl = document.querySelector(".review-stars");
const counterEl = document.querySelector("#review-counter");
const btnPrev = document.querySelector("#prev-review");
const btnNext = document.querySelector("#next-review");

function renderSlide() {
    const review = reviews[currentIndex];

    reviewText.textContent = "«" + review.text + "»";
    authorName.textContent = review.author;
    // Инициалы для аватара: «Алина М.» → «АМ»
    authorAvatar.textContent = review.author
        .split(" ")
        .map((part) => part.charAt(0))
        .join("");

    // Звёзды через textContent + repeat() (без вставки HTML)
    ratingEl.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    ratingEl.setAttribute("aria-label", "Оценка: " + review.rating + " из 5");

    // Счётчик в формате 01 / 03
    counterEl.textContent =
        String(currentIndex + 1).padStart(2, "0") + " / " +
        String(reviews.length).padStart(2, "0");
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

if (reviewText !== null && btnPrev !== null && btnNext !== null) {
    btnPrev.addEventListener("click", prevSlide);
    btnNext.addEventListener("click", nextSlide);
    renderSlide();
}

// Лаб. 14, задания 9–10: автопрокрутка отзывов
const slider = document.querySelector(".reviews-slider");
let intervalId = null;

function startSlider() {
    if (intervalId !== null) return;          // второй интервал не создаётся
    intervalId = setInterval(nextSlide, 5000);
}

function stopSlider() {
    clearInterval(intervalId);
    intervalId = null;                        // clearInterval сам переменную не сбрасывает
}

if (slider !== null) {
    slider.addEventListener("mouseenter", stopSlider);
    slider.addEventListener("mouseleave", startSlider);
    startSlider();
}

// =========================================================
// ЧАСТЬ 6. Динамическое портфолио (лаб. 12) — index.html
// =========================================================

const projects = [
    {id: 1, title: "Aurora Studio", description: "Лендинг креативной студии с выразительной типографикой.", category: "landing", technologies: ["HTML", "CSS"], rating: 5, year: 2026, image: "images/projects/aurora.svg"},
    {id: 2, title: "Green Leaf", description: "Экологичный лендинг магазина растений.", category: "landing", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2025, image: "images/projects/green.svg"},
    {id: 3, title: "Travel Notes", description: "Страница вдохновения для путешествий.", category: "landing", technologies: ["HTML", "CSS"], rating: 5, year: 2024, image: "images/projects/travel.svg"},
    {id: 4, title: "Bright Course", description: "Лендинг онлайн-курса с программой обучения.", category: "landing", technologies: ["HTML", "JavaScript"], rating: 4, year: 2023, image: "images/projects/course.svg"},
    {id: 5, title: "Mellow Market", description: "Удобный каталог товаров для дома.", category: "shop", technologies: ["HTML", "CSS", "React"], rating: 5, year: 2026, image: "images/projects/market.svg"},
    {id: 6, title: "Daily Goods", description: "Магазин повседневных полезных вещей.", category: "shop", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2025, image: "images/projects/goods.svg"},
    {id: 7, title: "Bloom Shop", description: "Витрина авторских букетов.", category: "shop", technologies: ["HTML", "CSS"], rating: 5, year: 2024, image: "images/projects/bloom.svg"},
    {id: 8, title: "Coffee Corner", description: "Каталог кофейных зёрен и аксессуаров.", category: "shop", technologies: ["HTML", "JavaScript"], rating: 3, year: 2023, image: "images/projects/coffee.svg"},
    {id: 9, title: "Focus Timer", description: "Минималистичный таймер для продуктивной работы.", category: "app", technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 5, year: 2026, image: "images/projects/focus.svg"},
    {id: 10, title: "Book Tracker", description: "Приложение для списка прочитанных книг.", category: "app", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2025, image: "images/projects/books.svg"},
    {id: 11, title: "Habit Garden", description: "Трекер привычек с наглядным прогрессом.", category: "app", technologies: ["HTML", "CSS", "React"], rating: 5, year: 2024, image: "images/projects/habit.svg"},
    {id: 12, title: "Weather Card", description: "Компактный интерфейс погоды для города.", category: "app", technologies: ["HTML", "JavaScript"], rating: 4, year: 2023, image: "images/projects/weather.svg"}
];

// Лаб. 14, задание 1: массив -> JSON-строка -> массив
const jsonProjects = JSON.stringify(projects);
const restoredProjects = JSON.parse(jsonProjects);
console.log("typeof projects:", typeof projects, "| length:", projects.length);
console.log("typeof jsonProjects:", typeof jsonProjects, "| символов:", jsonProjects.length);
console.log("typeof restored:", typeof restoredProjects, "| length:", restoredProjects.length);

// map / find / some
const projectNames = projects.map(project => project.title);
console.log("Названия проектов:", projectNames);
console.log("Проект с ID 5:", projects.find(project => project.id === 5));
console.log("Несуществующий ID:", projects.find(project => project.id === 99));
console.log("Есть React:", projects.some(project => project.technologies.includes("React")));
console.log("Есть Vue:", projects.some(project => project.technologies.includes("Vue")));

const projectsList = document.querySelector("#projects-list");
const countOutput = document.querySelector("#count");
const emptyState = document.querySelector("#empty-state");
const showMoreButton = document.querySelector("#show-more");
const techSelect = document.querySelector("#tech");
const sortSelect = document.querySelector("#sort");
const categoryButtons = document.querySelectorAll(".category");
const searchInput = document.querySelector("#project-search");
const searchClear = document.querySelector("#search-clear");
const state = {query: "", category: "all", technology: "all", sortBy: "default", limit: 4};
let limit = 4;

// Лаб. 14, задания 7–8: избранное — храним только ID проектов
const storedFavorites = readJSON("favorites", []);
let favorites = Array.isArray(storedFavorites) ? storedFavorites : [];
let onlyFavorites = false;
const favoritesToggle = document.querySelector("#favorites-toggle");

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }
    localStorage.setItem("favorites", JSON.stringify(favorites));
    updateProjects();
    // Карточки созданы заново — возвращаем фокус на сердечко (удобно с клавиатуры)
    const heart = projectsList.querySelector(`[data-id="${id}"]`);
    (heart ?? favoritesToggle).focus({preventScroll: true});
}

function filterFavorites(items) {
    return onlyFavorites
        ? items.filter(project => favorites.includes(project.id))
        : items;
}

// Лаб. 14, задание 4: сохранение и восстановление фильтров
function saveFilters() {
    const {category, technology, sortBy} = state;
    localStorage.setItem("filters", JSON.stringify({category, technology, sortBy}));
}

function restoreFilters() {
    const saved = readJSON("filters", {});
    // Принимаем только значения, которые реально есть в интерфейсе
    const categories = [...categoryButtons].map(button => button.dataset.category);
    const technologies = [...techSelect.options].map(option => option.value);
    const sorts = [...sortSelect.options].map(option => option.value);

    if (categories.includes(saved.category)) state.category = saved.category;
    if (technologies.includes(saved.technology)) state.technology = saved.technology;
    if (sorts.includes(saved.sortBy)) state.sortBy = saved.sortBy;

    categoryButtons.forEach(button =>
        button.classList.toggle("active", button.dataset.category === state.category));
    techSelect.value = state.technology;
    sortSelect.value = state.sortBy;
}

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

    // Лаб. 14, задание 7: кнопка-сердечко
    const isFavorite = favorites.includes(project.id);
    const heart = document.createElement("button");
    heart.type = "button";
    heart.classList.add("favorite-button");
    heart.dataset.id = project.id;
    heart.textContent = isFavorite ? "♥" : "♡";
    heart.setAttribute("aria-pressed", String(isFavorite));
    heart.setAttribute("aria-label", "Избранное: " + project.title);
    heart.addEventListener("click", () => toggleFavorite(project.id));
    card.appendChild(heart);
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
    const byFavorites = filterFavorites(byTechnology);      // до подсчёта и рендера
    const sorted = sortProjects(byFavorites, state.sortBy);
    setText("#favorites-count", favorites.length);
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
        saveFilters();
        limit = 4;
        updateProjects();
    }));
    techSelect.addEventListener("change", () => {
        state.technology = techSelect.value;
        saveFilters();
        limit = 4;
        updateProjects();
    });
    sortSelect.addEventListener("change", () => {
        state.sortBy = sortSelect.value;
        saveFilters();
        limit = 4;
        updateProjects();
    });
    // Лаб. 13, задания 2 и 5: поле поиска и кнопка очистки
    // Лаб. 14, задание 11: query обновляем сразу, откладываем только рендер
    const delayedUpdate = debounce(() => {
        console.log("Рендер поиска:", state.query);
        updateProjects();
    }, 300);
    searchInput.addEventListener("input", () => {
        state.query = searchInput.value;
        limit = 4;
        delayedUpdate();
    });
    favoritesToggle.addEventListener("click", () => {
        onlyFavorites = !onlyFavorites;
        favoritesToggle.setAttribute("aria-pressed", String(onlyFavorites));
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
    restoreFilters();
    updateProjects();
}

// === Приветствие посетителя: функции и return, лекция №12 ===
const visitorNameInput = document.querySelector("#visitor-name");
const greetButton = document.querySelector("#greet-button");
const greetingMessage = document.querySelector("#greeting-message");

if (visitorNameInput !== null && greetButton !== null && greetingMessage !== null) {
    visitorNameInput.disabled = false;

    function createGreetingMessage(name) {
        const cleanName = name.trim().replace(/\s+/g, " ");
        if (cleanName === "") return "";
        return `Привет, ${cleanName}! Рад знакомству! 👋`;
    }

    function updateGreetButton() {
        greetButton.disabled = visitorNameInput.value.trim().length === 0;
    }

    function greetVisitor() {
        const message = createGreetingMessage(visitorNameInput.value);
        if (message === "") return;
        greetingMessage.textContent = message;
    }

    visitorNameInput.addEventListener("input", updateGreetButton);
    greetButton.addEventListener("click", greetVisitor);
    visitorNameInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter" && !greetButton.disabled) {
            event.preventDefault();
            greetVisitor();
        }
    });

    updateGreetButton();
}

// =========================================================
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
