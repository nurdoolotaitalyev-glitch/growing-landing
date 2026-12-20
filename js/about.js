// Лаб. 6–8: страница about.html — профиль, статистика, строки, типы и условия.
// На главной нет элемента #profile-name, поэтому функция сразу завершается.
export function initAbout() {
    if (document.querySelector("#profile-name") === null) return;

    // =====================================================
    // ЗАДАНИЕ 1. Динамическая страница «Обо мне»
    // =====================================================

    // Данные о себе. ЗАМЕНИ значения на свои!
    const fullName = "nur";                 // string — имя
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
