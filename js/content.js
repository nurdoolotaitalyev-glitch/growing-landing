// Лаб. 15, задания 04–07: загрузка projects.json, services.json, reviews.json,
// состояния Loading / Error / Empty / Success и кнопка «Повторить».
import { loadJSON } from "./api.js";
import { setProjects } from "./projects.js";
import { setServices } from "./services.js";
import { setReviews } from "./reviews.js";

// Для каждого раздела: статус, кнопка Retry и контейнер с карточками
const sections = [
    {key: "projects", title: "проекты", status: "#projects-status", retry: "#projects-retry", content: "#projects-content", apply: setProjects},
    {key: "services", title: "услуги", status: "#services-status", retry: "#services-retry", content: "#services-list", apply: setServices},
    {key: "reviews", title: "отзывы", status: "#reviews-status", retry: "#reviews-retry", content: "#reviews-content", apply: setReviews}
].map(section => ({
    ...section,
    statusEl: document.querySelector(section.status),
    retryEl: document.querySelector(section.retry),
    contentEl: document.querySelector(section.content)
})).filter(section => section.statusEl !== null && section.retryEl !== null && section.contentEl !== null);

let loading = false;

// Задание 04: три файла загружаются одновременно; результаты идут в порядке массива
async function loadContent() {
    return Promise.all([
        loadJSON("projects.json"),
        loadJSON("services.json"),
        loadJSON("reviews.json")
    ]);
}

// Задание 06: управляет hidden, textContent, классом статуса и кнопкой Retry
function showState(section, state, message = "") {
    const {statusEl, retryEl, contentEl} = section;
    statusEl.classList.remove("loading", "error", "empty", "success");
    statusEl.classList.add(state);
    statusEl.textContent = message;
    statusEl.hidden = state === "success";
    retryEl.hidden = state !== "error";
    contentEl.hidden = state !== "success";       // при загрузке, ошибке и пустом списке карточки скрыты
}

function showAll(state, message) {
    for (const section of sections) {
        showState(section, state, message === undefined ? "" : message(section));
    }
}

function renderContent(data) {
    sections.forEach((section, index) => {
        const items = data[index];
        if (!Array.isArray(items)) {
            throw new Error(section.key + ".json: ожидался массив");
        }
        section.apply(items);
        // Пустой массив — это не ошибка, а состояние Empty
        if (items.length === 0) {
            showState(section, "empty", "Пока здесь ничего нет.");
        } else {
            showState(section, "success");
        }
    });
}

// Задание 07: флаг loading защищает от повторного запроса
export async function reload() {
    if (sections.length === 0 || loading) return;
    loading = true;
    for (const section of sections) section.retryEl.disabled = true;
    try {
        showAll("loading", section => "Загружаем " + section.title + "…");
        const data = await loadContent();
        renderContent(data);
    } catch (error) {
        console.error("Ошибка загрузки данных:", error);
        showAll("error", section => "Не удалось загрузить " + section.title + " (" + error.message + ").");
    } finally {
        loading = false;
        for (const section of sections) section.retryEl.disabled = false;
    }
}

// Обработчики Retry навешиваются один раз
export function initContent() {
    for (const section of sections) {
        section.retryEl.addEventListener("click", reload);
    }
}
