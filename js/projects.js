import { setText } from "./dom.js";
import { readJSON } from "./storage.js";
import { debounce } from "./utils.js";

// Единственный массив проектов: заполняется из data/projects.json через setProjects()
let projects = [];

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

// Обработчики навешиваются один раз; фильтры восстанавливаются ДО первого рендера
export function initProjects() {
    if (projectsList === null) return;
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
}

// Учебные выводы лаб. 12 и 14 (JSON, map / find / some) — один раз после загрузки данных
let demoLogged = false;
function logProjectsDemo(projects) {
    const jsonProjects = JSON.stringify(projects);
    const restoredProjects = JSON.parse(jsonProjects);
    console.log("typeof projects:", typeof projects, "| length:", projects.length);
    console.log("typeof jsonProjects:", typeof jsonProjects, "| символов:", jsonProjects.length);
    console.log("typeof restored:", typeof restoredProjects, "| length:", restoredProjects.length);

    console.log("Названия проектов:", projects.map(project => project.title));
    console.log("Проект с ID 5:", projects.find(project => project.id === 5));
    console.log("Несуществующий ID:", projects.find(project => project.id === 99));
    console.log("Есть React:", projects.some(project => project.technologies.includes("React")));
    console.log("Есть Vue:", projects.some(project => project.technologies.includes("Vue")));
}

// Лаб. 15, задание 05: ТЕ ЖЕ данные из projects.json используют поиск, фильтры и избранное
export function setProjects(items) {
    projects = items;
    limit = 4;
    setText("#projects-total", projects.length);
    if (!demoLogged) {
        logProjectsDemo(projects);
        demoLogged = true;
    }
    if (projectsList !== null) updateProjects();
}
