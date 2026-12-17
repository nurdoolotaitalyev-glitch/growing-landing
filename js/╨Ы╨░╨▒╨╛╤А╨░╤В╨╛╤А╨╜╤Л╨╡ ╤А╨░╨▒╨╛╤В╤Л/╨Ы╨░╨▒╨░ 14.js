// Учебная копия кода лаб. 14 (выдержки из js/script.js; не подключается к сайту)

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

// Лаб. 14, задание 1: массив -> JSON-строка -> массив
const jsonProjects = JSON.stringify(projects);
const restoredProjects = JSON.parse(jsonProjects);
console.log("typeof projects:", typeof projects, "| length:", projects.length);
console.log("typeof jsonProjects:", typeof jsonProjects, "| символов:", jsonProjects.length);
console.log("typeof restored:", typeof restoredProjects, "| length:", restoredProjects.length);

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
