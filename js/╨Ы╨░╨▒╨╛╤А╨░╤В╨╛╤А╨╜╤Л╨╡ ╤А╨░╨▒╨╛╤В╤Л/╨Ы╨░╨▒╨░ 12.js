// Лаба 12: динамическое портфолио
// Учебная копия фрагмента из ../script.js. Основной объединённый файл остаётся без изменений.
// Некоторые лабораторные используют данные из предыдущих разделов. 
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
const state = {category: "all", technology: "all", sortBy: "default", limit: 4};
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
    const byCategory = filterProjects(projects, state.category);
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
    showMoreButton.addEventListener("click", showMore);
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