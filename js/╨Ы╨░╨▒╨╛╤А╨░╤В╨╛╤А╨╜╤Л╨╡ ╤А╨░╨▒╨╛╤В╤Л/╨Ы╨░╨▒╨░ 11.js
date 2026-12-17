// Лаба 11: тема, FAQ и слайдер отзывов
// Учебная копия фрагмента из ../script.js. Основной объединённый файл остаётся без изменений.
// Некоторые лабораторные используют данные из предыдущих разделов. 
// ЧАСТЬ 4. Тёмная тема (лаб. 11) — обе страницы
// =========================================================

const themeBtn = document.querySelector(".theme-toggle");
console.log("Кнопка темы:", themeBtn);

function updateThemeButton() {
    const isDark = document.body.classList.contains("dark");
    themeBtn.textContent = isDark ? "☀" : "☾";
    themeBtn.setAttribute(
        "aria-label",
        isDark ? "Переключить на светлую тему" : "Переключить на тёмную тему"
    );
    themeBtn.setAttribute("aria-pressed", String(isDark));
}

if (themeBtn !== null) {
    // Запоминаем выбор, чтобы тема не сбрасывалась при переходе между страницами
    try {
        if (localStorage.getItem("theme") === "dark") {
            document.body.classList.add("dark");
        }
    } catch (error) {
        console.log("localStorage недоступен:", error);
    }
    updateThemeButton();

    themeBtn.addEventListener("click", (event) => {
        console.log("Событие:", event.type, event.target);
        document.body.classList.toggle("dark");
        updateThemeButton();
        try {
            localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
        } catch (error) {
            console.log("localStorage недоступен:", error);
        }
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

// =========================================================