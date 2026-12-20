import { setText } from "./dom.js";

// =========================================================
// ЧАСТЬ 2. Объект developer, массивы и циклы (лаб. 8–9)
// Работает на обеих страницах: setText() пропускает отсутствующие элементы.
// =========================================================

export const developer = {
    name: "nur",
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

// Вывод данных профиля на главную страницу (лаб. 8–10)
export function initProfile() {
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

    renderSkills(developer.skills);
}
