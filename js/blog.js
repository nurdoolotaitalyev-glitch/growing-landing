// Лаб. 15, задания 09–10: раздел Blog. Данные приходят из внешнего REST API JSONPlaceholder.
import { requestJSON } from "./api.js";
import { debounce } from "./utils.js";

const base = "https://jsonplaceholder.typicode.com";
const STEP = 6;                                   // сколько публикаций показываем за раз

let posts = [];
let users = [];
let limit = STEP;
let loading = false;

const blogList = document.querySelector("#blog-list");
const searchInput = document.querySelector("#blog-search");
const authorSelect = document.querySelector("#blog-author");
const statusEl = document.querySelector("#blog-status");
const retryButton = document.querySelector("#blog-retry");
const moreButton = document.querySelector("#blog-more");
const contentEl = document.querySelector("#blog-content");
const countEl = document.querySelector("#blog-count");
const emptyEl = document.querySelector("#blog-empty");

// ---------- Комментарии ----------

const commentsCache = new Map();                  // postId -> уже загруженные комментарии
const pendingComments = new Set();                // postId, для которых запрос уже идёт

function loadComments(postId) {
    return requestJSON(base + "/posts/" + postId + "/comments");
}

function setCommentsStatus(ui, state, message = "") {
    ui.status.classList.remove("loading", "error", "empty");
    ui.status.classList.add(state);
    ui.status.textContent = message;
    ui.status.hidden = false;
    ui.retry.hidden = state !== "error";
    ui.list.hidden = true;
}

function renderComments(ui, comments) {
    ui.list.replaceChildren();
    if (comments.length === 0) {
        setCommentsStatus(ui, "empty", "Комментариев пока нет.");       // пустой массив — не ошибка
        return;
    }
    for (const comment of comments) {
        const item = document.createElement("li");
        const name = document.createElement("strong");
        const body = document.createElement("p");
        name.textContent = comment.name;
        body.textContent = comment.body;
        item.appendChild(name);
        item.appendChild(body);
        ui.list.appendChild(item);
    }
    ui.status.hidden = true;
    ui.retry.hidden = true;
    ui.list.hidden = false;
}

async function showComments(postId, ui) {
    if (commentsCache.has(postId)) {
        renderComments(ui, commentsCache.get(postId));
        return;
    }
    if (pendingComments.has(postId)) return;      // параллельный запрос для той же карточки не нужен
    pendingComments.add(postId);
    ui.retry.disabled = true;
    setCommentsStatus(ui, "loading", "Загружаем комментарии…");
    try {
        const comments = await loadComments(postId);
        commentsCache.set(postId, comments);
        renderComments(ui, comments);
    } catch (error) {
        // Ошибка комментариев касается только этой карточки, весь Blog остаётся на месте
        setCommentsStatus(ui, "error", "Не удалось загрузить комментарии (" + error.message + ").");
    } finally {
        pendingComments.delete(postId);
        ui.retry.disabled = false;
    }
}

// ---------- Карточки ----------

function createBlogCard(post, author) {
    const card = document.createElement("article");
    card.classList.add("blog-card");

    const title = document.createElement("h3");
    title.textContent = post.title;

    const body = document.createElement("p");
    body.classList.add("blog-body");
    body.textContent = post.body;

    const name = document.createElement("p");
    name.classList.add("blog-author");
    name.textContent = "✍ " + (author?.name ?? "Неизвестный автор");

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.classList.add("blog-toggle");
    toggle.textContent = "Читать подробнее";
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", "comments-" + post.id);

    const box = document.createElement("div");
    box.classList.add("blog-comments");
    box.id = "comments-" + post.id;
    box.hidden = true;

    const status = document.createElement("p");
    status.classList.add("content-status");
    status.setAttribute("role", "status");
    status.hidden = true;

    const retry = document.createElement("button");
    retry.type = "button";
    retry.classList.add("button", "button-outline", "retry-button");
    retry.textContent = "Повторить";
    retry.hidden = true;

    const list = document.createElement("ul");
    list.classList.add("comment-list");
    list.hidden = true;

    const ui = {status, retry, list};
    toggle.addEventListener("click", () => {
        const open = box.hidden;                  // сейчас закрыто -> открываем
        box.hidden = !open;
        toggle.setAttribute("aria-expanded", String(open));
        toggle.textContent = open ? "Скрыть комментарии" : "Читать подробнее";
        if (open) showComments(post.id, ui);
    });
    retry.addEventListener("click", () => showComments(post.id, ui));

    box.appendChild(status);
    box.appendChild(retry);
    box.appendChild(list);
    card.appendChild(title);
    card.appendChild(body);
    card.appendChild(name);
    card.appendChild(toggle);
    card.appendChild(box);
    return card;
}

// ---------- Фильтры и рендер ----------

// Поиск по заголовку и фильтр автора работают вместе
function filterPosts(items, query, authorId) {
    return items.filter(post =>
        post.title.toLowerCase().includes(query.trim().toLowerCase()) &&
        (authorId === "all" || post.userId === Number(authorId))
    );
}

function renderBlog() {
    const filtered = filterPosts(posts, searchInput.value, authorSelect.value);
    blogList.replaceChildren();
    for (const post of filtered.slice(0, limit)) {
        const author = users.find(user => user.id === post.userId);   // связь по userId = id
        blogList.appendChild(createBlogCard(post, author));
    }
    countEl.textContent = `Найдено ${filtered.length} из ${posts.length} · показано ${Math.min(filtered.length, limit)}`;
    emptyEl.hidden = filtered.length !== 0;
    moreButton.hidden = limit >= filtered.length;
}

function fillAuthors() {
    authorSelect.replaceChildren();
    const all = document.createElement("option");
    all.value = "all";
    all.textContent = "Все авторы";
    authorSelect.appendChild(all);
    for (const user of users) {
        const option = document.createElement("option");
        option.value = String(user.id);
        option.textContent = user.name;
        authorSelect.appendChild(option);
    }
}

// ---------- Состояния раздела ----------

function showState(state, message = "") {
    statusEl.classList.remove("loading", "error", "empty", "success");
    statusEl.classList.add(state);
    statusEl.textContent = message;
    statusEl.hidden = state === "success";
    retryButton.hidden = state !== "error";
    contentEl.hidden = state !== "success";
}

// Раздел сам показывает свои ошибки, поэтому его сбой не мешает локальным разделам
export async function loadBlog() {
    if (blogList === null || loading) return;
    loading = true;
    retryButton.disabled = true;
    try {
        showState("loading", "Загружаем публикации…");
        // Публикации и авторы запрашиваются одновременно
        [posts, users] = await Promise.all([
            requestJSON(base + "/posts"),
            requestJSON(base + "/users")
        ]);
        if (!Array.isArray(posts) || !Array.isArray(users)) {
            throw new Error("неверный формат данных");
        }
        limit = STEP;
        fillAuthors();
        if (posts.length === 0) {
            showState("empty", "Публикаций пока нет.");
        } else {
            renderBlog();
            showState("success");
        }
    } catch (error) {
        console.error("Ошибка загрузки Blog:", error);
        showState("error", "Не удалось загрузить Blog (" + error.message + ").");
    } finally {
        loading = false;
        retryButton.disabled = false;
    }
}

// Обработчики навешиваются один раз
export function initBlog() {
    if (blogList === null) return;
    const delayedRender = debounce(renderBlog, 300);
    searchInput.addEventListener("input", () => {
        limit = STEP;
        delayedRender();
    });
    authorSelect.addEventListener("change", () => {
        limit = STEP;
        renderBlog();
    });
    moreButton.addEventListener("click", () => {
        limit += STEP;
        renderBlog();
    });
    retryButton.addEventListener("click", loadBlog);
}
