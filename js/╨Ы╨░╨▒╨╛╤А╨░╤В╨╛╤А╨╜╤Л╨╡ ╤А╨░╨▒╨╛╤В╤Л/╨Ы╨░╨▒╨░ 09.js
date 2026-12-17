// Лаба 9: массивы и циклы
// Учебная копия фрагмента из ../script.js. Основной объединённый файл остаётся без изменений.
// Некоторые лабораторные используют данные из предыдущих разделов. 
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
    {icon: "◈", title: "Лендинги", description: "Современные одностраничные сайты с понятной структурой."},
    {icon: "▦", title: "Адаптивная вёрстка", description: "Аккуратные интерфейсы для телефона, планшета и компьютера."},
    {icon: "⌘", title: "Интерактивность", description: "Кнопки, формы и динамические элементы — скоро на JavaScript."}
];
console.log("Первая услуга:", developer.services[0].title);
console.log("Услуг в массиве:", developer.services.length);

// Четвёртая услуга добавляется один раз, до вывода на страницу
developer.services.push({
    icon: "⚙",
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